import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Filter, Download, Eye } from 'lucide-react'

const orders = [
  { id: 'ORD-001', customer: 'Alice Johnson', date: '2024-03-15', items: 3, total: '$125.99', status: 'Delivered' },
  { id: 'ORD-002', customer: 'Bob Smith', date: '2024-03-14', items: 1, total: '$49.99', status: 'Shipped' },
  { id: 'ORD-003', customer: 'Carol Williams', date: '2024-03-14', items: 5, total: '$289.95', status: 'Processing' },
  { id: 'ORD-004', customer: 'David Brown', date: '2024-03-13', items: 2, total: '$79.98', status: 'Pending' },
  { id: 'ORD-005', customer: 'Emma Davis', date: '2024-03-13', items: 4, total: '$199.96', status: 'Delivered' },
  { id: 'ORD-006', customer: 'Frank Miller', date: '2024-03-12', items: 1, total: '$29.99', status: 'Cancelled' },
]

const statusColors = {
  Delivered: 'text-green-600 bg-green-50',
  Shipped: 'text-blue-600 bg-blue-50',
  Processing: 'text-yellow-600 bg-yellow-50',
  Pending: 'text-gray-600 bg-gray-50',
  Cancelled: 'text-red-600 bg-red-50',
}

export function Orders() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-600">Track and manage customer orders</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <CardDescription>A list of all customer orders</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-medium text-gray-500">Order ID</th>
                  <th className="text-left p-4 font-medium text-gray-500">Customer</th>
                  <th className="text-left p-4 font-medium text-gray-500">Date</th>
                  <th className="text-left p-4 font-medium text-gray-500">Items</th>
                  <th className="text-left p-4 font-medium text-gray-500">Total</th>
                  <th className="text-left p-4 font-medium text-gray-500">Status</th>
                  <th className="text-left p-4 font-medium text-gray-500">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium">{order.id}</td>
                    <td className="p-4">{order.customer}</td>
                    <td className="p-4 text-gray-500">{order.date}</td>
                    <td className="p-4">{order.items}</td>
                    <td className="p-4 font-medium">{order.total}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status as keyof typeof statusColors]}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}