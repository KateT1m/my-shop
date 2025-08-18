import type { IItem } from '@/pages/ItemsListPage/types'
import axios from 'axios'
import { defineStore } from 'pinia'

interface OrderState {
  order: IItem[]
}

const useOrderStore = defineStore('order', {
  state: (): OrderState => ({
    order: [],
  }),
  actions: {
    async fetchOrder() {
      try {
        const response = await axios.get('https://c7f11d2cb7bab51e.mokky.dev/cart')
        this.order = response.data
      } catch (error) {
        console.error('Error fetching order:', error)
      }
    },
    async addToOrder(item: IItem) {
      try {
        item.isInCart = true
        await axios.post('https://c7f11d2cb7bab51e.mokky.dev/cart', item)
        this.order.push(item)
      } catch (error) {
        console.error('Error adding item to order:', error)
      }
    },
    async removeFromOrder(item: IItem) {
      try {
        item.isInCart = false
        await axios.delete(`https://c7f11d2cb7bab51e.mokky.dev/cart/${item.id}`)
        this.order = this.order.filter((i) => i.id !== item.id)
      } catch (error) {
        console.error('Error removing item from order:', error)
      }
    },
    async clearOrder() {
      try {
        await axios.delete('https://c7f11d2cb7bab51e.mokky.dev/cart')
        this.order = []
      } catch (error) {
        console.error('Error clearing order:', error)
      }
    }
  },
})

export default useOrderStore
