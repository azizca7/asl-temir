"use client"

// Custom hooks for API calls
import { useState, useEffect } from "react"
import type { Product, Order, ApiResponse } from "@/types"

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("/api/products")
      const result: ApiResponse<Product[]> = await response.json()

      if (result.success && result.data && Array.isArray(result.data)) {
        setProducts(result.data)
      } else {
        setProducts([]) // Ensure it's always an array
        setError(result.error || "Failed to fetch products")
      }
    } catch (err) {
      setProducts([]) // Ensure it's always an array on error
      setError("Network error")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return { products, loading, error, refetch: fetchProducts }
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchOrders = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("/api/orders")
      const result: ApiResponse<Order[]> = await response.json()

      if (result.success && result.data && Array.isArray(result.data)) {
        setOrders(result.data)
      } else {
        setOrders([]) // Ensure it's always an array
        setError(result.error || "Failed to fetch orders")
      }
    } catch (err) {
      setOrders([]) // Ensure it's always an array on error
      setError("Network error")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  return { orders, loading, error, refetch: fetchOrders }
}
