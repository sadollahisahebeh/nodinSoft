import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const userName = ref(localStorage.getItem('userName') || '')

  function login(name: string) {
    userName.value = name
  }

  function logout() {
    userName.value = ''
  }

  watch(userName, (val) => {
    if (val) {
      localStorage.setItem('userName', val)
    } else {
      localStorage.removeItem('userName')
    }
  })

  return { userName, login, logout }
})