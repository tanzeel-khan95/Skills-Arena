import { Code2, Brain, Eye, Trophy, BarChart, Zap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const features = [
  { icon: Code2, title: 'In-browser coding', description: 'Solve challenges directly with clean starter code.' },
  { icon: Eye, title: 'Live visualizations', description: 'Understand algorithm steps with interactive visuals.' },
  { icon: Brain, title: 'Guided hints', description: 'Get help without spoiling the whole solution.' },
  { icon: Zap, title: 'Real-time feedback', description: 'See quick test outcomes and track improvement.' },
  { icon: Trophy, title: 'Gamified progress', description: 'Earn XP, protect your streak, and unlock milestones.' },
  { icon: BarChart, title: 'Learning analytics', description: 'Measure strengths and prioritize weak patterns.' }
]

export const Features = () => (
  <section className="bg-neutral-50 py-24 dark:bg-neutral-900">
    <div className="container mx-auto px-4">
      <h2 className="text-center text-3xl font-bold text-neutral-900 dark:text-white">Everything to turn learning into mastery</h2>
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <Card key={feature.title}>
              <CardHeader>
                <div className="mb-2 w-fit rounded-lg bg-primary-100 p-2 dark:bg-primary-900/30">
                  <Icon className="h-5 w-5 text-primary-700 dark:text-primary-300" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  </section>
)
