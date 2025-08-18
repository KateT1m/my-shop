<template>
  <ul :class="'itemsList'">
    <ItemCard v-for="item in items" :key="item.id" :item="item" />
  </ul>
</template>

<script setup lang="ts">
import type { IItem } from '@/pages/ItemsListPage/types';
import ItemCard from '../ItemCard/ItemCard.vue';

defineProps({
    items: Array<IItem>
})
</script>

<style lang="scss" scoped>
.itemsList {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  justify-items: center;
  gap: 50px;
  grid-auto-rows: 1fr;
  padding: 40px 70px;
}
</style>