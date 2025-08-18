<template>
  <div :class="'itemsListHeader'">
    <Title titleText="Все кроссовки" className="itemsListTitle"/>
    <Input className="itemsListInput" @input="handleInputSearch"/>
  </div>
  <ItemsList :items="(itemsList.length ? itemsList : items)"/>
</template>

<script setup lang="ts">
import Title from '../../components/Title/Title.vue'
import Input from '../../components/Input/Input.vue'
import ItemsList from '@/components/ItemsList/ItemsList.vue';
import useItemsListStore from '@/store/itemsList';
import { computed, ref, type Ref } from 'vue';
import type { IItem } from './types';

const store = useItemsListStore();
const items = computed(() => store.items);

const itemsList = ref([]) as Ref<Array<IItem>>;

const handleInputSearch = (e: InputEvent) => {
  e.preventDefault();
  const target = e.target as HTMLInputElement;
  if (target.value === '') return 
  itemsList.value = items.value.filter(item => item.title.toLowerCase().includes(target.value.toLowerCase()));
}
</script>

<style lang="scss" scoped>
.itemsListHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 40px;
}
</style>
