import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Search, UserPlus, MoreHorizontal } from 'lucide-react'

const clients = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', orders: 24, totalSpent: '$2,495', joined: 'Jan 2024' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', orders: 12, totalSpent: '$1,280', joined: 'Feb 2024' },
  { id: 3, name: 'Carol Williams', email: 'carol@example.com', orders: 38, totalSpent: '$5,420', joined: 'Dec 2023' },
  { id: 4, name: 'David Brown', email: 'david@example.com', orders: 7, totalSpent: '$890', joined: 'Mar 2024' },
  { id: 5, name: 'Emma Davis', email: 'emma@example.com', orders: 45, totalSpent: '$7,230', joined: 'Nov 2023' },
  { id: 6, name: 'Frank Miller', email: 'frank@example.com', orders: 19, totalSpent: '$3,120', joined: 'Jan 2024' },
]

export function Clients() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-600">Manage your customer relationships</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Add Client
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Clients</CardTitle>
              <CardDescription>A list of all your customers</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
              <input
                placeholder="Search clients..."
                className="w-full rounded-md border border-gray-300 bg-white px-8 py-2 text-sm outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-medium text-gray-500">Name</th>
                  <th className="text-left p-4 font-medium text-gray-500">Email</th>
                  <th className="text-left p-4 font-medium text-gray-500">Orders</th>
                  <th className="text-left p-4 font-medium text-gray-500">Total Spent</th>
                  <th className="text-left p-4 font-medium text-gray-500">Joined</th>
                  <th className="text-left p-4 font-medium text-gray-500"></th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium">{client.name}</td>
                    <td className="p-4 text-gray-500">{client.email}</td>
                    <td className="p-4">{client.orders}</td>
                    <td className="p-4 font-medium">{client.totalSpent}</td>
                    <td className="p-4 text-gray-500">{client.joined}</td>
                    <td className="p-4">
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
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