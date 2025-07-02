import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Store, CreditCard, Bell, Shield, Palette, Globe } from 'lucide-react'

const configSections = [
  {
    icon: Store,
    title: 'Store Information',
    description: 'Update your store details and branding',
    items: ['Store name', 'Logo', 'Contact information', 'Business hours']
  },
  {
    icon: CreditCard,
    title: 'Payment Methods',
    description: 'Configure payment gateways and options',
    items: ['Credit cards', 'PayPal', 'Stripe', 'Bank transfers']
  },
  {
    icon: Bell,
    title: 'Notifications',
    description: 'Manage email and push notifications',
    items: ['Order alerts', 'Customer emails', 'Admin notifications', 'SMS settings']
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Security and privacy settings',
    items: ['Two-factor authentication', 'Password policy', 'API keys', 'Data encryption']
  },
  {
    icon: Palette,
    title: 'Appearance',
    description: 'Customize the look of your store',
    items: ['Theme selection', 'Color scheme', 'Font settings', 'Layout options']
  },
  {
    icon: Globe,
    title: 'Localization',
    description: 'Language and regional settings',
    items: ['Language', 'Currency', 'Time zone', 'Tax configuration']
  }
]

export function Configurations() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Configurations</h1>
        <p className="text-gray-600">Manage your store settings and preferences</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {configSections.map((section) => (
          <Card key={section.title} className="hover:shadow-sm transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg">
                  <section.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-base">{section.title}</CardTitle>
                  <CardDescription className="text-sm">{section.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-500">
                {section.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <div className="h-1 w-1 bg-gray-400 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="sm" className="w-full mt-4">
                Configure
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Danger Zone</CardTitle>
          <CardDescription>Irreversible and destructive actions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-medium">Export Store Data</p>
              <p className="text-sm text-gray-500">Download all your store data as a backup</p>
            </div>
            <Button variant="outline">Export</Button>
          </div>
          <div className="flex items-center justify-between p-4 border border-destructive/50 rounded-lg">
            <div>
              <p className="font-medium text-destructive">Delete Store</p>
              <p className="text-sm text-gray-500">Permanently delete your store and all its data</p>
            </div>
            <Button variant="destructive">Delete</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}