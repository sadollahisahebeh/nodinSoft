<script setup lang="ts">
  import {
    ref,
    computed,
    onMounted
  } from 'vue'
  import axios from 'axios'
  import {
    useI18n
  } from 'vue-i18n'
  import {
    useTheme
  } from 'vuetify'

  const {
    t,
    locale
  } = useI18n()
  const provinces = ref < {
    id: number,
    name: string
  } [] > ([])
  const cities = ref < {
    id: number,
    name: string,
    latitude: number,
    longitude: number
  } [] > ([])

  const selectedProvince = ref < number | null > (null)
  const selectedCity = ref < number | null > (null)

  const weather = ref('')
  const temperature = ref('')
  const weatherS = ref('')
  onMounted(async () => {
    const res = await axios.get('https://iranplacesapi.liara.run/api/provinces')
    provinces.value = res.data
  })

  const loadCities = async () => {
    if (!selectedProvince.value) return (cities.value = [])

    const res = await axios.get(
      `https://iranplacesapi.liara.run/api/provinces/id/${selectedProvince.value}/cities`
    )

    cities.value = res.data.map((c: any) => ({
      ...c,
      latitude: 35.7 + Math.random() * 0.5,
      longitude: 51.4 + Math.random() * 0.5,
    }))
    selectedCity.value = null
  }

  const selectedCityName = computed(() => {
    return cities.value.find(c => c.id === selectedCity.value) ?.name || ''
  })

  const loadWeather = async () => {
    const city = cities.value.find(c => c.id === selectedCity.value)
    if (!city) return

    try {
      const res = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.location.latitude}&longitude=${city.location.longitude}&current_weather=true&timezone=Asia/Tehran`
      )
      const current = res.data.current_weather
      const weatherCode = current.weathercode

      let weatherStatus = ''
      switch (weatherCode) {
        case 0:
          weatherStatus = 'آفتابی';
          break
        case 1:
        case 2:
        case 3:
          weatherStatus = 'نیمه ابری';
          break
        case 45:
        case 48:
          weatherStatus = 'مه';
          break
        case 51:
        case 53:
        case 55:
        case 56:
        case 57:
          weatherStatus = 'باران ریز';
          break
        case 61:
        case 63:
        case 65:
          weatherStatus = 'باران';
          break
        case 71:
        case 73:
        case 75:
        case 77:
          weatherStatus = 'برف';
          break
        case 80:
        case 81:
        case 82:
          weatherStatus = 'رگبار';
          break
        case 95:
        case 96:
        case 99:
          weatherStatus = 'رعد و برق';
          break
        default:
          weatherStatus = 'نامشخص'
      }

      weather.value = `${city.name}`
      temperature.value = `${current.temperature}`
      weatherS.value = ` ${weatherStatus}`
    } catch (e) {
      weather.value = 'خطا در دریافت آب‌وهوا'
    }
  }
</script>

<template>
  <div class="weather d-flex justify-center align-center flex-column">
    <div class="selected">
      <v-autocomplete v-model="selectedProvince" dir="rtl" :items="provinces" item-title="name" item-value="id"
        :label=" t('selectedProvince.province')  " @update:modelValue="loadCities" clearable variant="solo" />
      <v-autocomplete v-model="selectedCity" dir="rtl" :items="cities" item-title="name" item-value="id"
        :label="t('selectedCity.city')   " @update:modelValue="loadWeather" clearable variant="solo" />
    </div>
    <div class="d-flex justify-center align-center mt-4">
      <div class="temperature pa-8 text-center weather-stack " v-if="temperature" :class="{'hot': temperature > 30,'normal': temperature <= 30}">
        <div class="d-flex flex-column ga-12">
          <span class="text-h5 font-weight-semibold text-white d-flex justify-center anim anim1">
            {{weather}}
          </span>
          <span class="text-h5 font-weight-normal text-white d-flex justify-center anim anim2"
            :class="{'text-white': temperature !== null && temperature > 30 }">
            {{ temperature }} <span v-if="temperature">°C</span>
          </span>
          <span class="text-h5 font-weight-normal text-white d-flex justify-center anim anim3">
            {{weatherS}}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
  .weather {
    margin-top: 5%;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .selected {
    width: 300px;
  }

  .v-input__control {
    border: 2px solid #868686;
    border-radius: 10px !important;
  }

  .weather .temperature {
    width: 300px;
    height: 300px;
    border-radius: 10px
  }

  .hot {
    background-image: linear-gradient(to bottom, #F2E3C7, red);
    border: 2px solid red;
  }

  .normal {
    background-image: linear-gradient(to bottom, #7DE6E8, #E8BD79);
    border: 2px solid #7de6eb;
  }

  .slide-x-enter-active,
  .slide-x-leave-active {
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  .slide-x-enter-from {
    transform: translateX(-100%);
    opacity: 0;
  }

  .slide-x-leave-to {
    transform: translateX(-100%);
    opacity: 0;
  }

  span {
    animation: pulse 1s ease-out 0s 1;
  }

  @keyframes zoomIn {
    from {
      opacity: 0;
      transform: scale(0.5);
    }

    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .anim {
    opacity: 0;
    animation: zoomIn 0.8s forwards;
  }

  .anim-1 {
    animation-delay: 0s;
  }

  .anim-2 {
    animation-delay: 0.5s;
  }

  .anim-3 {
    animation-delay: 1s;
  }

  @media (max-width:768px) {
    .selected {
      width: 100% !important;
    }

    .weather {
      margin-top: 15%
    }
  }
</style>