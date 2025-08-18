<template>
  <MainPage>
    <Header />
    <RouterView />
  </MainPage>
</template>

<script setup>
import { ref } from 'vue'

import MainPage from '../../components/MainPage/MainPage.vue'
import Header from '../../components/Header/Header.vue'
import useItemsListStore from '@/store/itemsList'

const items = ref([])

const store = useItemsListStore()
store.fetchItems().then(() => {
  items.value = store.items
})
</script>

<style lang="scss">
body {
  background-color: #e7f6ff;
  display: flex;
  justify-content: center;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
</style>
