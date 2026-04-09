import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const plans = [
  { name: 'Free', price: '$0', detail: 'Basic challenge access' },
  { name: 'Pro', price: '$12/mo', detail: 'Full challenge library + advanced analytics' },
  { name: 'Team', price: '$99/mo', detail: 'Collaboration and team dashboards' }
]

export default function PricingPage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold">Pricing</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">{plan.price}</p>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{plan.detail}</p>
              <Button className="mt-5 w-full">Choose plan</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}
