<script setup lang="ts">
import groups from '~/data/preserved-airports.json'

const props = defineProps<{ open: boolean; selectedCode: string }>()
const emit = defineEmits<{ close: []; select: [airport: { code: string; name: string }] }>()
const region = ref(0)
watch(
  () => props.open,
  (value) => {
    if (value)
      region.value = Math.max(
        0,
        groups.findIndex((group) =>
          group.boxes.some((box) =>
            box.airports.some((airport) => airport.code === props.selectedCode),
          ),
        ),
      )
  },
)
</script>

<template>
  <div
    v-if="open"
    id="allAirport"
    class="layer_wrap"
    style="display: block"
    role="dialog"
    aria-modal="true"
    aria-label="공항 선택"
  >
    <div
      class="dim_layer"
      @click="emit('close')"
    ></div>
    <div class="layer_pop select_airport">
      <div class="pop_header"><h3 class="tit">공항 선택</h3></div>
      <div class="pop_cont">
        <div class="flights_list national">
          <div class="list_nation">
            <ul>
              <li
                v-for="(group, index) in groups"
                :key="group.code"
                :class="{ active: region === index }"
              >
                <a
                  href="#"
                  :title="region === index ? '선택됨' : undefined"
                  :aria-selected="region === index"
                  @click.prevent="region = index"
                  >{{ group.name }}</a
                >
              </li>
            </ul>
          </div>
          <div
            v-for="(group, index) in groups"
            :key="group.code"
            class="list_airport"
            :style="{ display: region === index ? 'block' : 'none' }"
          >
            <p
              v-if="!group.boxes.length"
              class="original-guide__unavailable"
            >
              이 지역의 공항 목록은 보존되지 않았습니다.
            </p>
            <div
              v-for="box in group.boxes"
              :key="box.title"
              class="national_listbox active"
            >
              <h6>{{ box.title }}</h6>
              <ul class="city_list">
                <li
                  v-for="airport in box.airports"
                  :key="airport.code"
                  :class="{ on: airport.code === selectedCode }"
                >
                  <a
                    href="#"
                    :title="airport.code === selectedCode ? '선택됨' : undefined"
                    @click.prevent="emit('select', airport)"
                    ><span class="cname">{{ airport.name }}</span
                    ><span class="abbr">{{ airport.code }}</span></a
                  >
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <a
        href="#"
        class="dim_close"
        aria-label="닫기"
        @click.prevent="emit('close')"
        ><span class="hidden">닫기</span></a
      >
    </div>
  </div>
</template>
