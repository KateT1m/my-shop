<template>
  <div :class="['inputContainer', className]">
    <img :class="'icon'" src="/search.svg" alt="search" />
    <input :class="'input'" placeholder="Поиск..." />
  </div>
</template>

<script setup>
defineProps({
  className: String
})
</script>

<style lang="scss" scoped>
.inputContainer {
  position: relative;
  .input {
    border: 1px solid #f3f3f3;
    border-radius: 10px;
    background-color: transparent;
    font-family: 'Inter';
    font-weight: 400;
    font-size: 14px;
    color: #000000;
    width: 250px;
    padding: 14px 40px;
  }

  .icon {
    position: absolute;
    top: 15px;
    left: 15px;
  }
}

.itemsListInput {
  padding-right: 88px;
}
</style>
