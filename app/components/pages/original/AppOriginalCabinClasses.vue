<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
function go(target: string) {
  const to = sourceRoute(target)
  navigateTo(to, { external: /^https?:/.test(to) })
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3>클래스별 안내</h3>
    <div class="tour_class_main">
      <ul>
        <li class="business_class">
          <a
            href="#"
            @click.prevent="
              go('/C/KR/KO/cms/contents/menu/CM202207060001668003?menuId=CM202207060001668003')
            "
          >
            <img
              alt=""
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20261123/3d8214ce-4fde-42a0-bd67-e51dd4bf9813.png',
                )
              "
            />
            <span class="title">비즈니스</span>
          </a>
        </li>
        <li class="economy_class">
          <a
            href="#"
            @click.prevent="
              go('/C/KR/KO/cms/contents/menu/CM201802220000728357?menuId=CM201802220000728357')
            "
          >
            <img
              alt=""
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20261123/fa5734b7-9ac0-4f6a-a0e6-87061d324ced.png',
                )
              "
            />
            <span class="title">이코노미</span>
          </a>
        </li>
      </ul>
    </div>
  </AppOriginalGuide>
</template>
