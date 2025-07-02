import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Search, Edit, Trash2 } from 'lucide-react'

const products = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: '$99.99', stock: 145, status: 'Active' },
  { id: 2, name: 'Smart Watch', category: 'Electronics', price: '$249.99', stock: 82, status: 'Active' },
  { id: 3, name: 'Yoga Mat', category: 'Sports', price: '$29.99', stock: 0, status: 'Out of Stock' },
  { id: 4, name: 'Coffee Maker', category: 'Home & Kitchen', price: '$79.99', stock: 56, status: 'Active' },
  { id: 5, name: 'Running Shoes', category: 'Sports', price: '$89.99', stock: 123, status: 'Active' },
  { id: 6, name: 'Desk Lamp', category: 'Home & Office', price: '$34.99', stock: 5, status: 'Low Stock' },
]

export function Products() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600">Manage your product inventory</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>

      <div className="grid gap-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>All Products</CardTitle>
                <CardDescription>A complete list of your inventory</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  placeholder="Search products..."
                  className="w-full rounded-md border border-gray-300 bg-white px-8 py-2 text-sm outline-none focus:ring-1 focus:ring-gray-400"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <div key={product.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                  <div className="mb-4">
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.category}</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-2xl font-bold">{product.price}</p>
                    <p className={`text-sm ${
                      product.status === 'Active' ? 'text-green-600' :
                      product.status === 'Low Stock' ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {product.status} {product.stock > 0 && `(${product.stock} units)`}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="mr-2 h-3 w-3" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}