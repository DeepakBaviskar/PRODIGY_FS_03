export interface Product {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  category: string | null
  sizes: string[]
  colors: string[]
  stock: number
  created_at: string
}

export interface CartItem {
  product: Product
  quantity: number
  size: string
  color: string
}

export interface Order {
  id: string
  user_id: string
  total: number
  status: string
  shipping_address: string
  created_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  size: string
  color: string
  price: number
  created_at: string
}
