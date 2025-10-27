import { AttendanceSuccessModal } from '../AttendanceSuccessModal'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function AttendanceSuccessModalExample() {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <Button onClick={() => setOpen(true)}>Show Success Modal</Button>
      <AttendanceSuccessModal
        open={open}
        onOpenChange={setOpen}
        className="Computer Science 101"
      />
    </div>
  )
}
