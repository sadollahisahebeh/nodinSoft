<script setup lang="ts">
    import {
        ref,
        watch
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
    const theme = useTheme()
    const snackbar = ref(false)
    const selectedTheme = ref(localStorage.getItem('theme') || 'light')
    const selectedLang = ref(localStorage.getItem('lang') || 'fa')
    const userName = ref(localStorage.getItem('userName'))
    watch(selectedTheme, (val) => {
        localStorage.setItem('theme', val)
        theme.global.name.value = val
    })

    watch(selectedLang, (val) => {
        locale.value = val
        localStorage.setItem('lang', val)
    })
</script>

<template>
    <div class="profile">
        <div class="user-name text-center pa-2 rounded bg-blue-darken-2 text-h6 text-white">
            <span>{{userName}}</span>
        </div>
        <div class="selected">
            <v-select v-model="selectedLang" :label="t('lang.label')" :items="[
        { title: t('lang.fa'), value: 'fa' },
        { title: t('lang.en'), value: 'en' }
      ]" variant="solo" />

            <v-select v-model="selectedTheme" :label="t('theme.label')" :items="[
        { title: t('theme.dark'), value: 'dark' },
        { title: t('theme.light'), value: 'light' }
      ]" variant="solo" />
      <div class="d-flex justify-center">
            <v-btn class="btn-save text-h6 bg-blue-darken-2 d-flex justify-center align-center" @click="snackbar = true">
                {{t('buttons.save')}}
            </v-btn>
        </div>
            <v-snackbar v-model="snackbar" color="green" class="text-center align-center" timeout="1000">{{ t('message.save') }}</v-snackbar>
        </div>
    </div>
</template>

<style scoped>
    .profile {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 10px;
        margin-top: 10%;
    }

    .user-name {
        width: 300px;
    }

    .selected {
        width: 300px;
    }

    .btn-save {
        width: 300px;
        border: 2px solid #868686;
        color: #fff;
        height: 50px !important
    }
  @media (max-width:1024px){
   .selected {
            width: 100% !important
        }

        .user-name {
            width: 100% !important
        }

        .btn-save {
            width: 100% !important
        }
  }

    @media (max-width:640px) {
        .profile {
            margin-top: 30%
        }

     

    }
</style>
<style>
 .profile .v-input__control{
        border:2px solid #868686 !important;
        border-radius:10px
    }
    .btn-save{
        border:none  !important
    }
</style>