<template>
  <header :class="'headerContainer'">
    <RouterLink to="/" :class="'headerTitleContainer'">
      <img :class="'logo'" src="/logo.png" alt="logo" />
      <div>
        <h1 :class="'headerTitle'">Vue Sneakers</h1>
        <p :class="'headerSubTitle'">Магазин лучших кроссовок</p>
      </div>
    </RouterLink>
    <ul :class="'headerMenuContainer'">
      <li>
        <RouterLink :class="'headerMenuLink + totalPrice'" to="/cart">
          <img :class="'icon'" src="/cart.svg" alt="cart" />
          {{ cartCount }}
        </RouterLink>
      </li>
      <li>
        <RouterLink :class="'headerMenuLink'" to="/favorites">
          <img :class="'icon'" src="/heart.svg" alt="favourites" />
          Закладки
        </RouterLink>
      </li>
      <li>
        <RouterLink :class="'headerMenuLink'" to="/profile">
          <img :class="'icon'" src="/profile.svg" alt="orders" />
          Профиль
        </RouterLink>
      </li>
    </ul>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { ref } from 'vue'

const cartCount = ref(0)
</script>

<style lang="scss" scoped>
.headerContainer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 128px;
  border-bottom: 2px solid #eaeaea;

  .headerTitleContainer {
    padding: 45px;
    display: flex;
    align-items: center;
    gap: 16px;
    text-decoration: none;

    .headerTitle {
      font-family: 'Inter';
      font-weight: 700;
      font-size: 20px;
      color: #000000;
      margin: 0;
      text-transform: uppercase;
    }

    .headerSubTitle {
      font-family: 'Inter';
      font-weight: 400;
      font-size: 14px;
      color: #9d9d9d;
      margin: 0;
    }
  }

  .headerMenuContainer {
    padding: 45px;
    display: flex;
    gap: 32px;

    li {
      list-style-type: none;
    }

    .headerMenuLink {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      font-family: 'Inter';
      font-weight: 400;
      font-size: 14px;
      color: #5c5c5c;

      &:hover {
        color: #000000;
      }
    }

    .totalPrice {
      font-family: 'Inter';
      font-weight: 600;
      font-size: 14px;
      color: #5c5c5c;
    }

    .icon {
      width: 24px;
      height: 24px;
    }
  }

  .logo {
    width: 40px;
    height: 40px;
  }
}
</style>
