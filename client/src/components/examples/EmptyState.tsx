import { EmptyState } from '../EmptyState'

export default function EmptyStateExample() {
  return (
    <EmptyState
      title="No Attendance Records"
      description="You haven't marked any attendance yet. Start by marking your attendance in class."
      testId="empty-state"
    />
  )
}
