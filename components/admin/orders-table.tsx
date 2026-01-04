"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Order {
  id: string
  user_id: string
  total: number
  status: string
  shipping_address: string
  created_at: string
  profile?: {
    full_name: string
    email: string
  }
}

interface OrdersTableProps {
  orders: Order[]
}

export function OrdersTable({ orders }: OrdersTableProps) {
  const router = useRouter()
  const [updating, setUpdating] = useState<string | null>(null)

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    setUpdating(orderId)
    const supabase = createClient()

    try {
      const { error } = await supabase.from("orders").update({ status: newStatus }).eq("id", orderId)

      if (error) throw error

      router.refresh()
    } catch (error) {
      console.error("[v0] Failed to update order status:", error)
    } finally {
      setUpdating(null)
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-2 font-semibold text-sm">Order ID</th>
            <th className="text-left py-3 px-2 font-semibold text-sm">Customer</th>
            <th className="text-left py-3 px-2 font-semibold text-sm">Date</th>
            <th className="text-left py-3 px-2 font-semibold text-sm">Total</th>
            <th className="text-left py-3 px-2 font-semibold text-sm">Status</th>
            <th className="text-left py-3 px-2 font-semibold text-sm">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b last:border-0">
              <td className="py-4 px-2">
                <Link href={`/orders/${order.id}`} className="text-sm font-mono hover:underline">
                  {order.id.slice(0, 8)}...
                </Link>
              </td>
              <td className="py-4 px-2">
                <div>
                  <p className="text-sm font-medium">{order.profile?.full_name || "Unknown"}</p>
                  <p className="text-xs text-muted-foreground">{order.profile?.email || "N/A"}</p>
                </div>
              </td>
              <td className="py-4 px-2 text-sm">{new Date(order.created_at).toLocaleDateString()}</td>
              <td className="py-4 px-2 text-sm font-semibold">${order.total.toFixed(2)}</td>
              <td className="py-4 px-2">
                <Select
                  value={order.status}
                  onValueChange={(value) => handleStatusUpdate(order.id, value)}
                  disabled={updating === order.id}
                >
                  <SelectTrigger className="w-[140px] h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
              </td>
              <td className="py-4 px-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/orders/${order.id}`}>View</Link>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
