<template>
    <div :class="'favoritesListHeader'">
      <Title titleText="Избранное" className="itemsListTitle" />
    </div>
    <ItemsList :items="filteredItems"/>
</template>

<script setup lang="ts">
import ItemsList from '@/components/ItemsList/ItemsList.vue';
import Title from '@/components/Title/Title.vue';
import { computed } from 'vue';
import useItemsListStore from '@/store/itemsList';

const store = useItemsListStore();
const filteredItems = computed(() => store.items.filter(item => item.isLiked));

</script>

<style lang="scss" scoped>
.favoritesListHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 40px;
}
</style>
