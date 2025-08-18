<template>
  <h1 :class="['title', className]">{{ titleText }}</h1>
</template>

<script setup>
defineProps({
  titleText: String,
  className: String
})

</script>

<style lang="scss" scoped>
.title {
  font-family: 'Inter';
  font-weight: 700;
  font-size: 32px;
  color: #000000;
}

.itemsListTitle {
  padding-left: 85px;
}

</style>