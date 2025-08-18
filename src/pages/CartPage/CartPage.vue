<template>
  <div @keydown="handleEscapeKey" :class="'cartPage'">
    <div :class="'cartListHeader'">
      <Title titleText="Корзина" className="itemsListTitle" />
      <button :class="'button'" @click="handleClearButton">Очисить корзину</button>
    </div>
    <ItemsList :items="orderItems" />
    <div :class="'cartListEdit'">
      <div :class="isEditMenuActive ? ' overlay' : ''" @click="handleOverlayClick"></div>
      <div :class="'editMenu' + (isEditMenuActive ? ' active' : '')">
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ItemsList from '@/components/ItemsList/ItemsList.vue'
import Title from '@/components/Title/Title.vue'
import { ref, type Ref } from 'vue'
import useOrderStore from '@/store/order'
import type { IItem } from '../ItemsListPage/types'

const orderItems = ref([]) as Ref<Array<IItem>>
const isEditMenuActive = ref(false)

const store = useOrderStore()
store.fetchOrder().then(() => {
  orderItems.value = store.order
})

const handleClearButton = () => {
  isEditMenuActive.value = true
}

const handleOverlayClick = () => {
  isEditMenuActive.value = false;
};

const handleEscapeKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    isEditMenuActive.value = false;
  }
};
</script>

<style lang="scss" scoped>
.cartPage {
  .cartListHeader {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 40px;
    padding-right: 88px;

    .button {
      border: 1px solid #eaeaea;
      border-radius: 40px;
      background-color: transparent;
      font-family: 'Inter';
      font-weight: 400;
      font-size: 14px;
      color: #000000;
      width: fit-content;
      padding: 14px 40px;
      cursor: pointer;
    }
  }

  .cartListEdit {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
    overflow: hidden;
    pointer-events: none;
  }

  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 2;
    pointer-events: auto;
  }

  .editMenu {
    width: 550px;
    height: 100%;
    background-color: #fff;
    position: absolute;
    top: 0;
    right: -550px;
    z-index: 3;
    pointer-events: auto;
    transition: right 0.5s ease-in-out;

    .closeButton {
      position: absolute;
      top: 20px;
      left: 20px;
      width: 30px;
      height: 30px;
      border: none;
      background-color: transparent;
      cursor: pointer;
      z-index: 4;
    }
  }

  .editMenu.active {
    right: 0;
  }
}
</style>
