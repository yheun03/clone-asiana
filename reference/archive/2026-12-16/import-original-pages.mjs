import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const require=createRequire(path.resolve('package.json'))
const {parseFragment,serialize}=require('parse5')
const snapshots=JSON.parse(fs.readFileSync('/private/tmp/asiana-original-snapshots.json','utf8')).pages
const navigation=JSON.parse(fs.readFileSync('app/data/navigation.json','utf8'))
const voids=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'])
const metadata=[]
const routes={}
for(const record of snapshots){const page=navigation[record.index];routes[record.entry.source]=page.path;routes[new URL(record.entry.source).pathname]=page.path;for(const [i,v] of record.variants.entries()){routes[v.url]=page.path+(i?'?tab='+i:'');routes[new URL(v.url).pathname]=page.path+(i?'?tab='+i:'');for(const [j,t]of v.tabs.entries())routes[new URL(t.url).pathname]=page.path+(j?'?tab='+j:'')}}
function elements(root){let out=[];for(const n of root.childNodes??[]){if(n.tagName)out.push(n);out.push(...elements(n))}return out}
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value??''
const classes=n=>attr(n,'class').split(/\s+/)
const has=(n,c)=>classes(n).includes(c)
function set(n,k,v){n.attrs??=[];const a=n.attrs.find(a=>a.name===k);if(a)a.value=v;else n.attrs.push({name:k,value:v})}
function remove(n){if(n.parentNode)n.parentNode.childNodes=n.parentNode.childNodes.filter(x=>x!==n)}
function removeClass(n,...names){set(n,'class',classes(n).filter(c=>c&&!names.includes(c)).join(' '))}
function direct(n,c){return (n.childNodes??[]).filter(x=>x.tagName&&has(x,c))}
const quote=v=>JSON.stringify(v).replaceAll('<','\\u003c')
function normalize(record){
 const page=navigation[record.index]
 let markup=[];let tabIndex=0;let faqIndex=0;let sliderIndex=0;let initial={};let flags={tabs:false,faq:false,popup:false,go:false,image:false,alert:false}
 const texts=[]
 for(const [variantIndex,variant]of record.variants.entries()){
  const tree=parseFragment(variant.html)
  let nodes=elements(tree)
  for(const n of [...nodes]){
   if(['script','style','iframe','object','embed','meta','link'].includes(n.tagName)||(n.tagName==='input'&&attr(n,'type')==='hidden')){remove(n);continue}
   if(n.tagName==='h3'&&n.parentNode===tree&&variant.title){remove(n);continue}
   n.attrs=n.attrs.filter(a=>!a.name.startsWith('on')&&!['action','formaction','method'].includes(a.name))
   if(n.tagName==='form')set(n,'@submit.prevent','showNotice()')
   if(n.tagName==='img'){
    const src=attr(n,'src');if(src){flags.image=true;set(n,':src',`image(${quote(path.basename(new URL(src,'https://flyasiana.com').pathname))})`);n.attrs=n.attrs.filter(a=>a.name!=='src')}
   }
   const cms=attr(n,'data-cms-url')
   if(cms){flags.go=true;set(n,'@click.prevent',`go(${quote(cms)})`);set(n,'href','#')}
   const href=attr(n,'href')
   if(href&&(!href.startsWith('javascript:'))){
    try{const url=new URL(href,variant.url);const mapped=routes[url.pathname]||routes[url.href];if(mapped){flags.go=true;set(n,'href',mapped);set(n,'@click.prevent',`go(${quote(url.pathname+url.search)})`)}else if(url.origin==='https://flyasiana.com'&&url.pathname.startsWith('/I/')){flags.go=true;set(n,'href','/login');set(n,'@click.prevent',`go('/login')`)}else if(href.startsWith('/'))set(n,'href',url.href)}catch{}
   }
   if(href.startsWith('javascript:')){set(n,'href','#');if(!attr(n,'@click.prevent'))set(n,'@click.prevent','')}
   if(attr(n,'style').includes('javascript:'))n.attrs=n.attrs.filter(a=>a.name!=='style')
  }
  // 원본 제어 코드는 실행하지 않고 화면 조작만 Vue로 연결합니다.
  const original=parseFragment(variant.html);const originalNodes=elements(original)
  nodes=elements(tree)
  for(const n of nodes){
   const originalNode=originalNodes.find(x=>attr(n,'id')&&attr(x,'id')===attr(n,'id'))
   const originalByText=originalNode??originalNodes.find(x=>x.tagName===n.tagName&&attr(x,'onclick')&&serialize(x)===serialize(n))
   const handler=attr(originalByText??{},'onclick')
   const pop=handler.match(/openLayerPopup\(['"]([^'"]+)/)
   const move=handler.match(/(?:linkConvert|window\.open|\$\.menu\.move)\(['"]([^'"]+)/)
   if(pop){flags.popup=true;set(n,'@click.prevent',`popup = ${quote(pop[1])}`)}
   else if(move){flags.go=true;set(n,'@click.prevent',`go(${quote(move[1])})`)}
  }
  for(const area of nodes.filter(n=>has(n,'tab_area'))){
   const head=direct(area,'tab_indicator')[0],container=direct(area,'tab_container')[0]
   if(!head||!container)continue
   const panels=direct(container,'tab_cate');const list=(head.childNodes??[]).find(n=>n.tagName==='ul');const buttons=(list?.childNodes??[]).filter(n=>n.tagName==='li')
   if(panels.length<2||buttons.length!==panels.length)continue
   const key='tab-'+tabIndex++;const selected=Math.max(0,panels.findIndex(n=>has(n,'on')));initial[key]=selected;flags.tabs=true
   panels.forEach((n,i)=>{removeClass(n,'on','blind');set(n,':class',`{ on: tabs[${quote(key)}] === ${i} }`);set(n,'v-show',`tabs[${quote(key)}] === ${i}`)})
   buttons.forEach((li,i)=>{removeClass(li,'on');set(li,':class',`{ on: tabs[${quote(key)}] === ${i} }`);const a=elements(li).find(x=>x.tagName==='a');if(a){set(a,'@click.prevent',`tabs[${quote(key)}] = ${i}`);set(a,':aria-selected',`tabs[${quote(key)}] === ${i}`)}})
  }
  for(const faq of nodes.filter(n=>has(n,'faq_wrap'))){
   const trigger=elements(faq).find(n=>n.tagName==='a'),content=elements(faq).find(n=>has(n,'acco_cont'));if(!trigger||!content)continue
   const key='faq-'+faqIndex++;flags.faq=true;set(trigger,'@click.prevent',`expanded[${quote(key)}] = !expanded[${quote(key)}]`);set(trigger,':aria-expanded',`Boolean(expanded[${quote(key)}])`);set(content,':style',`{ display: expanded[${quote(key)}] ? 'block' : 'none' }`)
  }
  for(const slider of nodes.filter(n=>has(n,'step_slide_wrap'))){
   const head=elements(slider).find(n=>has(n,'step_slide_menu'));if(!head)continue
   const buttons=elements(head).filter(n=>n.tagName==='a');if(buttons.length<2)continue
   const key='step-'+sliderIndex++;initial[key]=0;flags.tabs=true
   buttons.forEach((a,i)=>{removeClass(a,'on');set(a,':class',`{ on: tabs[${quote(key)}] === ${i} }`);set(a,'@click.prevent',`tabs[${quote(key)}] = ${i}`)})
   for(const holder of elements(slider).filter(n=>has(n,'left_inner')||has(n,'right_inner'))){direct(holder,'step_slide_cont').forEach((n,i)=>{removeClass(n,'blind');set(n,'v-show',`tabs[${quote(key)}] === ${i}`)})}
   for(const a of elements(slider).filter(n=>has(n,'btn_arr'))){set(a,'@click.prevent',`tabs[${quote(key)}] = (tabs[${quote(key)}]! + ${has(a,'before')?buttons.length-1:1}) % ${buttons.length}`)}
  }
  for(const wrap of nodes.filter(n=>has(n,'tab_page_wrap'))){const panels=direct(wrap,'page_cont');if(panels.length<2)continue;const key='tab-'+tabIndex++;initial[key]=0;flags.tabs=true;panels.forEach((n,i)=>{removeClass(n,'on');set(n,':class',`{ on: tabs[${quote(key)}] === ${i} }`);set(n,'v-show',`tabs[${quote(key)}] === ${i}`)});const paging=elements(wrap).find(n=>has(n,'paging'));if(paging){elements(paging).filter(n=>n.tagName==='a').forEach((n,i)=>{removeClass(n,'on');set(n,':class',`{ on: tabs[${quote(key)}] === ${i} }`);set(n,'@click.prevent',`tabs[${quote(key)}] = ${i}`)})}}
  for(const n of nodes.filter(n=>n.tagName==='input'&&['text','email','number','password'].includes(attr(n,'type'))))set(n,'autocomplete','off')
  let html=serialize(tree).replaceAll('\u00b7',',').replaceAll('<!--','<!-- ')
  markup.push(record.variants.length>1?`<div v-show="activeTab === ${variantIndex}" class="tab_cate on">${html}</div>`:html)
 }
 const topTabs=record.variants[0].tabs
 let source=`<script setup lang="ts">\nimport type { GuidePage } from '~/types/guide'\n`
 if(flags.image)source+=`import { image } from '~/constants/assets'\n`
 if(flags.go)source+=`import { sourceRoute } from '~/utils/source-route'\n`
 source+=`defineProps<{ page: GuidePage }>()\n`
 if(flags.tabs)source+=`const tabs = ref<Record<string, number>>(${JSON.stringify(initial)})\n`
 if(flags.faq)source+=`const expanded = ref<Record<string, boolean>>({})\n`
 if(flags.popup)source+=`const popup = ref('')\n`
 if(flags.go)source+=`function go(target: string) { navigateTo(sourceRoute(target)) }\n`
 if(markup.join('').includes('showNotice()'))source+=`function showNotice() { window.alert('현재 시스템 점검으로 항공권 예매 서비스가 중단되었습니다. 잠시 후 이용해 주시기 바랍니다.') }\n`
 source+=`</script>\n\n<template>\n<AppOriginalGuide :page="page" title="${(record.variants[0].title??'').replaceAll('"','&quot;')}" :tabs='${JSON.stringify(topTabs.map(t=>t.label))}'${[11,12,13,47,48,49,50,51,52,60].includes(record.index)?' wide':''}${record.variants.length>1?' v-slot="{ activeTab }"':''}>\n${markup.join('\n')}\n</AppOriginalGuide>\n</template>\n`
 fs.mkdirSync('app/components/pages/original',{recursive:true});fs.writeFileSync(`app/components/pages/original/${page.slug}.vue`,source)
 metadata.push({index:record.index,slug:page.slug,source:record.variants[0].url,variants:record.variants.map(v=>v.url),tabs:topTabs.map(t=>t.label), ready:topTabs.length <= record.variants.length})
}
for(const record of snapshots)normalize(record)
fs.writeFileSync('app/data/source-routes.json',JSON.stringify(routes,null,2)+'\n')
fs.writeFileSync('reference/original-page-index.json',JSON.stringify(metadata,null,2)+'\n')
console.log('Generated original Vue templates:',metadata.length)
