import { Trophy, Flame, Target, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { ProgressChart } from '@/components/dashboard/progress-chart'
import { StreakCalendar } from '@/components/dashboard/streak-calendar'
import { SkillTree } from '@/components/dashboard/skill-tree'

export default function DashboardPage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold">Welcome back</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">Here is your learning snapshot</p>

      <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Total XP</CardTitle>
            <Trophy className="h-4 w-4 text-primary-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">12,450</p>
            <Progress value={73} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Solved</CardTitle>
            <Target className="h-4 w-4 text-success-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">87</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Streak</CardTitle>
            <Flame className="h-4 w-4 text-warning-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">23 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">This week</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">12 hours</p>
          </CardContent>
        </Card>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Progress</CardTitle>
            <CardDescription>Last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ProgressChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Streak Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <StreakCalendar />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pattern Mastery</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillTree />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityFeed />
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
