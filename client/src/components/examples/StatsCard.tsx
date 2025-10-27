import { StatsCard } from '../StatsCard'
import { CheckCircle2 } from 'lucide-react'

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-2 gap-4 max-w-2xl">
      <StatsCard
        title="Attendance Rate"
        value="92%"
        icon={CheckCircle2}
        trend="This month"
        testId="stat-attendance"
      />
      <StatsCard
        title="Classes Today"
        value="4"
        icon={CheckCircle2}
        testId="stat-classes"
      />
    </div>
  )
}
