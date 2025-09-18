import { useEffect, useState } from 'react'

const KEY = 'mui-ecom-cart'

export default function useCart() {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  const add = (product, qty = 1) => {
    setItems(prev => {
      const idx = prev.findIndex(p => p.id === product.id)
      if (idx >= 0) {
        const copy = [...prev]
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty }
        return copy
      }
      return [...prev, { ...product, qty }]
    })
  }

  const remove = (id) =>
    setItems(prev => prev.filter(p => p.id !== id))

  const update = (id, qty) =>
    setItems(prev =>
      prev.map(p => (p.id === id ? { ...p, qty } : p))
    )

  const clear = () => {
    setItems([])
    localStorage.removeItem(KEY) // fully wipe storage
  }

  const total = items.reduce((sum, p) => sum + p.price * p.qty, 0)

  return { items, add, remove, update, clear, total }
}
