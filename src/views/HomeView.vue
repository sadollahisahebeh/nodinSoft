<script setup lang="ts">
  import {
    ref,
    computed,
    watch,
    defineAsyncComponent
  } from 'vue'
  import {
    useDisplay
  } from 'vuetify'
  import type {
    Component
  } from 'vue'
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
  const items = ref < string[] > (['Dashboard', 'Todos', 'Weather', 'Profile'])
  const tab = ref < string > (items.value[0])
  const drawer = ref < boolean > (false)

  const {
    lgAndDown
  } = useDisplay()

  watch(lgAndDown, (val: boolean) => {
    drawer.value = !val
  })

  const componentMap: Record < string, Component > = {
    Dashboard: defineAsyncComponent(() => import('../components/dashboard.vue')),
    Todos: defineAsyncComponent(() => import('../components/todos.vue')),
    Weather: defineAsyncComponent(() => import('../components/weather.vue')),
    Profile: defineAsyncComponent(() => import('../components/profile.vue')),
  }

  const currentComponent = computed < Component > (() => componentMap[tab.value])
</script>

<template>
  <div>
    <v-responsive class="border rounded">
      <v-app>
        <v-app-bar class="bg-blue-darken-2" elevate="0">
          <v-app-bar-nav-icon v-if="lgAndDown" @click="drawer = !drawer" class="hamburger-pulse"></v-app-bar-nav-icon>
          <div class="d-flex align-center justify-center" style="width: 100%">
            <img src="../assets/img/logo.png" style="width: 238px; height: auto" />
          </div>
        </v-app-bar>
        <v-navigation-drawer v-model="drawer" app :temporary="lgAndDown">
          <v-card color="" class="d-flex">
            <div class="pa-2 text-center" style="width: 100%">
              <v-list>
                <v-list-item v-for="item in items" :key="item" @click="tab = item; if (lgAndDown) drawer = false"
                  :class="{ 'active-tab2': tab === item }" dense>
                  <v-list-item-title :class="{'active-tab': tab === item }">
                    {{ $t('tabs.' + item ) }}
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </div>
          </v-card>
        </v-navigation-drawer>
        <v-main>
          <v-container>
            <component :is="currentComponent" />
          </v-container>
        </v-main>
      </v-app>
    </v-responsive>
  </div>
</template>
<style scoped>
  .bg-basil {
    background-color: #fffbe6 !important;
    color: #000 !important;
  }

  .text-basil {
    color: #356859 !important;
  }

  .active-tab {
    font-weight: 900;
    color: white;
    font-size: 20px;
  }

  .active-tab2 {
    background-color: #fa0035;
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

  @media (max-width:1200px) {
    .hamburger-pulse {
      animation: pulse 1s ease-out 0s 1;
    }

    @keyframes pulse {
      0% {
        transform: scale(1);
        opacity: 0;
      }

      50% {
        transform: scale(1.2);
        opacity: 1;
      }

      100% {
        transform: scale(1);
        opacity: 1;
      }
    }
  }
</style>
<style>
  @media (max-width:1200px) {
    .v-navigation-drawer {}
  }
</style>