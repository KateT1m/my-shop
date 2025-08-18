import type { IItem } from '@/pages/ItemsListPage/types'
import axios from 'axios'
import { defineStore } from 'pinia'

interface ItemsState {
  items: IItem[]
}

const useItemsListStore = defineStore('itemsList', {
  state: (): ItemsState => ({
    items: [],
  }),
  actions: {
    async fetchItems() {
      try {
        const response = await axios.get('https://c7f11d2cb7bab51e.mokky.dev/items')
        this.items = response.data
      } catch (error) {
        console.error('Ошибка при загрузке товаров:', error)
      }
    },
    async toggleLike(id: number) {
      try {
        const item = this.items.find((item) => item.id === id)
        if (item) {
          const newItem = { ...item, isLiked: !item.isLiked }
          await axios.patch(`https://c7f11d2cb7bab51e.mokky.dev/items/${item.id}`, newItem)
          item.isLiked = newItem.isLiked
        }
      } catch (error) {
        console.error('Ошибка при переключении лайка:', error)
      }
    },
    async addToCart(id: number) {
      try {
        const item = this.items.find((item) => item.id === id)
        if (item) {
          const newItem = { ...item, isInCart: true }
          await axios.patch(`https://c7f11d2cb7bab51e.mokky.dev/items/${item.id}`, newItem)
          item.isInCart = newItem.isInCart
        }
      } catch (error) {
        console.error('Ошибка при добавлении в корзину:', error)
      }
    },
    async removeFromCart(id: number) {
      try {
        const item = this.items.find((item) => item.id === id)
        if (item) {
          const newItem = { ...item, isInCart: false }
          await axios.patch(`https://c7f11d2cb7bab51e.mokky.dev/items/${item.id}`, newItem)
          item.isInCart = newItem.isInCart
        }
      } catch (error) {
        console.error('Ошибка при удалении из корзины:', error)
      }
    },
  },
})

export default useItemsListStore
