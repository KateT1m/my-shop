<template>
    <div :class="'mainPage'">
        <slot></slot>
    </div>
</template>

<script>

</script>

<style lang="scss" scoped>
  .mainPage {
    background-color: #FFFFFF;
    width: 70vw;
    border-radius: 50px 50px 0 0;
    min-height: calc(100vh - 85px);
    margin: 85px 85px 0 85px;
    box-shadow: 0px 10px 20px 0px #0000000A;
  }
</style>