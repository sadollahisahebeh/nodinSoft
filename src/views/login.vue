<script setup lang="ts">
  import {
    ref,
    watch
  } from 'vue'
  import {
    useRouter
  } from 'vue-router'

  const userName = ref('')
  const message = ref('')
  const alertType = ref < 'error' | 'success' > ('error')
  const loading = ref(false)
  const router = useRouter()

  watch(userName, (val) => {
    if (val.trim()) {
      message.value = ''
    }
  })

  const submit = () => {
    if (!userName.value.trim()) {
      message.value = 'لطفاً نام را وارد کنید '
      alertType.value = 'error'
    } else {
      loading.value = true
      localStorage.setItem('userName', userName.value)
      message.value = ` ${userName.value} خوش آمدی!`
      alertType.value = 'success'

      setTimeout(() => {
        loading.value = false
        router.push('/')
      }, 1000)
    }
  }
</script>
<template>
  <div class="login">
    <div class="bg-blue-darken-2 pa-2 d-flex justify-center">
      <img src="../assets/img/logo.png" alt="logo" style="width: 300px; height: auto">
    </div>
    <div>
    <v-sheet class="mx-auto" max-width="300">
      <div class="d-flex justify-center">
        <span class="text-h6 font-weight-bold text-grey-darken-2">ورود کاربر</span>
      </div>
      <v-form validate-on="submit lazy" @submit.prevent="submit" class="mt-4">
        <v-text-field dir="rtl" v-model="userName" variant="solo" autofocus class="name text-right"
          label="نام نام خانوادگی">
        </v-text-field>

        <v-alert v-if="message" :type="alertType" dismissible class="mt-2 text-right" variant="text" :color="alertType === 'error' ? 'red' : 'green'">
          {{ message }}
        </v-alert>

        <v-btn :loading="loading" class="mt-2 pa-6 font-weight-semibold text-h6 text-white bg-blue-darken-2" text="ورود"
          type="submit" block>
        </v-btn>
      </v-form>
    </v-sheet>
    </div>
  </div>
</template>

<style>
  .login .mx-auto {
    margin-top: 20%;
  }

  .login .v-input__control {
    border: 2px solid #868686;
    border-radius: 10px
  }

  .login .v-field-label--floating {
    right: 0 !important;
  }

  .login .v-label {
    right: 0 !important
  }

 .login .v-alert {
    padding: 0 !important;
  }
  .login .v-alert__prepend{
    display:none !important;
  }
 .login  .v-text-field .v-input__details{
    display:none !important
  }
  .login .welcome-alert  .v-alert__content{
    background:#fff !important;
    color:red !important
  }
  .red{
    color:red !important
  }
  .green{
    color:green
  }
</style>