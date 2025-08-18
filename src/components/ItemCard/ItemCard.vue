<template>
  <li :class="'itemCard'">
    <button @click="toggleLike" :class="'likeButton'">
      <img v-if="isLiked" src="/like-2.svg" alt="лайк нажат" />
      <img v-else src="/like-1.svg" alt="лайк не нажат" />
    </button>
    <img :class="'itemCardImage'" :src="item.imageUrl" alt="картинка кроссовок" />
    <p :class="'itemCardName'">{{ item.title }}</p>
    <div :class="'itemCardPriceContainer'">
      <p :class="'itemCardPriceTitle'">Цена:</p>
      <p :class="'itemCardPrice'">{{ item.price }} ₽</p>
    </div>
    <button :class="'addToCartButton'" @click="toggleCart">
      <img v-if="isAddedToCart" src="/checked.svg" alt="в корзине" />
      <img v-else src="/plus.svg" alt="добавить в корзину" />
    </button>
  </li>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import type { IItem } from '../../pages/ItemsListPage/types'
import useItemsListStore from '@/store/itemsList'
import useOrderStore from '@/store/order';

const { item } = defineProps<{
  item: IItem
}>()
const isLiked = ref(item.isLiked)
const isAddedToCart = ref(item.isInCart)

function toggleLike() {
  const store = useItemsListStore()
  isLiked.value = !isLiked.value
  store.toggleLike(item.id)
}

function toggleCart() {
  const storeOrder = useOrderStore();
  const storeItems = useItemsListStore()
  storeItems.addToCart(item.id)
  storeOrder.addToOrder(item);
  isAddedToCart.value = !isAddedToCart.value
}
</script>

<style lang="scss" scoped>
button {
  border: none;
  background-color: transparent;
  cursor: pointer;
}
li {
  list-style-type: none;
}

.likeButton {
  position: absolute;
  top: 20px;
  left: 25px;
}

.itemCard {
  border: 1px solid #eaeaea;
  border-radius: 40px;
  height: 260px;
  position: relative;
  padding: 20px 35px;
  display: flex;
  gap: 14px;
  flex-direction: column;
  align-items: center;

  &:hover {
    background-color: #fff;
    border: 1px solid #f8f8f8;
    box-shadow: 0px 14px 30px 0px #0000000d;
  }

  .itemCardImage {
    width: 133px;
    height: 112px;
    object-fit: cover;
  }

  .itemCardName {
    font-family: 'Inter';
    font-weight: 400;
    font-size: 14px;
    color: #000000;
    width: 150px;
  }

  .itemCardPriceContainer {
    display: flex;
    flex-direction: column;
    width: 100%;

    .itemCardPriceTitle {
      font-family: 'Inter';
      font-weight: 500;
      font-size: 11px;
      color: #bdbdbd;
      text-transform: uppercase;
    }

    .itemCardPrice {
      font-family: 'Inter';
      font-weight: 700;
      font-size: 14px;
      color: #000000;
    }
  }

  .addToCartButton {
    position: absolute;
    bottom: 31px;
    right: 35px;
  }
}
</style>
