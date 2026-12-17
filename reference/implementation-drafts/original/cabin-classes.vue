<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="클래스별 안내" :tabs='[]'>

<div class="tour_class_main"> 
<ul> 
<li class="business_class"> <a href="/guide/cabin-classes" @click.prevent="go(&quot;/C/KR/KO/contents/class-information&quot;)"> <img alt="" :src="image(&quot;3d8214ce-4fde-42a0-bd67-e51dd4bf9813.png&quot;)"> <span class="title">비즈니스</span> </a> </li> 
<li class="economy_class"> <a href="/guide/cabin-classes" @click.prevent="go(&quot;/C/KR/KO/contents/class-information&quot;)"> <img alt="" :src="image(&quot;fa5734b7-9ac0-4f6a-a0e6-87061d324ced.png&quot;)"> <span class="title">이코노미</span> </a> </li> 
</ul> </div>
</AppOriginalGuide>
</template>
