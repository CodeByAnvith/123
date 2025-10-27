import { ClassCard } from '../ClassCard'

export default function ClassCardExample() {
  return (
    <div className="grid md:grid-cols-2 gap-4 max-w-4xl">
      <ClassCard
        name="Computer Science 101"
        code="CS101"
        department="Computer Science"
        schedule="Mon, Wed 9:00 AM"
        studentCount={45}
        location="Room 204"
        onViewDetails={() => console.log('View details clicked')}
        testId="class-1"
      />
      <ClassCard
        name="Advanced Mathematics"
        code="MATH201"
        department="Mathematics"
        schedule="Tue, Thu 2:00 PM"
        studentCount={38}
        location="Room 305"
        onViewDetails={() => console.log('View details clicked')}
        testId="class-2"
      />
    </div>
  )
}
