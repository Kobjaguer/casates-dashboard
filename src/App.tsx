import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/layout'
import { Dashboard } from '@/pages/dashboard'
import { Sales } from '@/pages/sales'
import { Clients } from '@/pages/clients'
import { Products } from '@/pages/products'
import { Orders } from '@/pages/orders'
import { Configurations } from '@/pages/configurations'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="sales" element={<Sales />} />
          <Route path="clients" element={<Clients />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="configurations" element={<Configurations />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App