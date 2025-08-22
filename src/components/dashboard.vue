<script setup lang="ts">
  import {
    ref,
    onMounted,
    onUnmounted,
    computed
  } from 'vue'
  import {
    useI18n
  } from 'vue-i18n'

  const user = localStorage.getItem('userName')

  const {
    t,
    locale
  } = useI18n()

  const time = ref(new Date())
  let interval: number | undefined

  onMounted(() => {
    interval = window.setInterval(() => {
      time.value = new Date()
    }, 1000)
  })

  onUnmounted(() => {
    if (interval) clearInterval(interval)
  })

  const formattedTime = computed(() =>
    time.value.toLocaleTimeString(
      localStorage.getItem('lang') === 'en' ? 'en-US' : 'fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }
    )
  )

  const greeting = computed(() => {
    const hour = time.value.getHours()
    if (hour < 12) return t('greeting.morning')
    if (hour < 18) return t('greeting.afternoon')
    return t('greeting.night')
  })

  const changeLang = (lang: string) => {
    locale.value = lang
    localStorage.setItem('lang', lang)
  }
</script>

<template>
  <div class="dashboard d-flex align-center text-center justify-center flex-column">
    <h1>{{ formattedTime }}</h1>
    <div class="d-md-flex mt-8">
      <span class="text-h4 font-weight-bold">
        {{ greeting }}
      </span>
      <span class="text-h4 font-weight-bold ml-2">
        {{ user }}
      </span>
    </div>
    <div class="mt-8">
      <v-btn class="ma-2 font-weight-bold " @click="changeLang('fa')">فارسی</v-btn>
      <v-btn class="ma-2 font-weight-bold" @click="changeLang('en')">English</v-btn>
    </div>
  </div>
</template>

<style scoped>
  .dashboard {
    margin-top: 10%;
  }

  .v-btn {
    background-color: #fa0035;
    color: #fff;
    height: 50px
  }

  @media (max-width:768px) {
    .dashboard {
      margin-top: 30%
    }
  }
</style>