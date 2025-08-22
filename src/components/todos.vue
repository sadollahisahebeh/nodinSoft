<script setup lang="ts">
  import {
    ref,
    watch,
    onMounted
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
  const STORAGE_KEY = 'my_items'

  const newItem = ref('')
 const deleteDialog = ref(false)
  const itemToDelete = ref < number | null > (null)
  const items = ref < {
    text: string,
    icon: string,
    icon2: string,
    editing: boolean
  } [] > ([{
      text: 'Real-Time',
      icon: 'mdi-pen',
      icon2: 'mdi-close-outline',
      editing: false
    },
    {
      text: 'Audience',
      icon: 'mdi-pen',
      icon2: 'mdi-close-outline',
      editing: false
    },
    {
      text: 'Conversions',
      icon: 'mdi-pen',
      icon2: 'mdi-close-outline',
      editing: false
    },
  ])

  onMounted(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      items.value = JSON.parse(saved)
    }
  })

  watch(items, (newVal) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal))
  }, {
    deep: true
  })

  const addItem = () => {
    if (!newItem.value.trim()) return
    items.value.push({
      text: newItem.value,
      icon: 'mdi-pen',
      icon2: 'mdi-close-outline',
      editing: false
    })
    newItem.value = ''
  }

 

  const confirmDelete = (index: number) => {
    itemToDelete.value = index
    deleteDialog.value = true
  }

  const deleteItem = () => {
    if (itemToDelete.value !== null) {
      items.value.splice(itemToDelete.value, 1)
      itemToDelete.value = null
    }
    deleteDialog.value = false
  }

  const cancelDelete = () => {
    itemToDelete.value = null
    deleteDialog.value = false
  }

  const enableEdit = (index: number) => {
    items.value[index].editing = true
  }

  const saveEdit = (index: number) => {
    items.value[index].editing = false
  }
</script>

<template>
  <v-card class="mx-auto mt-12 border" max-width="500">
    <v-list density="compact">
      <v-list-subheader class="text-center pa-3  bg-blue-darken-2 text-white d-flex justify-center align-center text-h6">
        {{ t('titleList.title') }}
      </v-list-subheader>
      <v-list-item v-for="(item, i) in items" :key="i" :value="item" color="primary" class="lists pa-2">
        <template v-slot:append>
          <div class="d-flex ga-4">
            <v-btn icon @click="item.editing ? saveEdit(i) : enableEdit(i)">
              <v-icon :icon="item.editing ? 'mdi-check' : item.icon" color="primary"></v-icon>
            </v-btn>
            <v-btn icon @click="confirmDelete(i)">
              <v-icon :icon="item.icon2" color="red"></v-icon>
            </v-btn>
          </div>
        </template>
        <v-text-field v-if="item.editing" v-model="item.text" dense variant="plain" hide-details autofocus>
        </v-text-field>
        <v-list-item-title v-else v-text="item.text"></v-list-item-title>
      </v-list-item>
    </v-list>
    <v-row class="pa-2">
      <v-col cols="12" xs="12" sm="8">
        <v-text-field v-model="newItem" autofocus variant="solo" :label="t('List.newlist')"  dense hide-details @keyup.enter="addItem">
        </v-text-field>
      </v-col>
      <v-col cols="12" xs="12" sm="4">
        <v-btn @click="addItem" class="add bg-blue-darken-2 text-white font-weight-bold w-100 h-100">{{ t('buttonsAdd.add') }}</v-btn>
      </v-col>
    </v-row>
  </v-card>

  <v-dialog v-model="deleteDialog" max-width="400">
    <v-card>
      <v-card-title class="warning-message">{{ t('warning.textWarning') }}</v-card-title>
      <v-card-actions>
        <v-btn color="grey" text @click="cancelDelete" class="font-weight-bold">{{t('btnDelete.cancel')}}</v-btn>
        <v-btn color="red" text @click="deleteItem" class="font-weight-bold">{{t('btnDelete.delete')}}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style>
  .v-list {
    padding: 0 !important;
  }

  .v-btn {
    border: none !important;
    background-color: none !important;
  }

  .warning-message {
    justify-content: center;
    text-align: center;
    align-items: center
  }

  @media (max-width:768px) {
    .add {
      padding: 10px !important
    }

    .warning-message {
      font-size: 14px
    }

    .v-card-action {
      justify-content: center;
    }

    .v-dialog {
      max-width: 350px;
    }

  }
</style>