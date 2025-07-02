import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  ShoppingCart, 
  Users, 
  Package, 
  FileText, 
  Settings,
  ChevronDown,
  Plus
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Sales', href: '/sales', icon: ShoppingCart },
  { name: 'Clients', href: '/clients', icon: Users },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Orders', href: '/orders', icon: FileText },
  { name: 'Configurations', href: '/configurations', icon: Settings },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <div className="flex h-full w-60 flex-col bg-[#FBFBFA] border-r border-[#E9E9E7]">
      <div className="p-3">
        <div className="flex items-center justify-between px-2 py-1.5">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 bg-gray-900 rounded flex items-center justify-center">
              <Package className="h-4 w-4 text-white" />
            </div>
            <span className="font-medium text-sm text-gray-900">E-Commerce Store</span>
          </div>
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto px-3">
        <nav className="space-y-0.5">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "flex items-center gap-2 rounded px-2 py-1 text-sm transition-colors",
                  "hover:bg-gray-100",
                  isActive ? "bg-gray-100 text-gray-900 font-medium" : "text-gray-600"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-[#E9E9E7] p-3">
        <button className="flex w-full items-center gap-2 rounded px-2 py-1 text-sm text-gray-500 hover:bg-gray-100 transition-colors">
          <Plus className="h-4 w-4" />
          New page
        </button>
      </div>
    </div>
  )
}