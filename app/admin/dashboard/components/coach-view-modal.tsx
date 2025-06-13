"use client "

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Coach {
  id: string
  fullName: string
  email: string
  phone: string
  hireDate: string
  salary: number
  nextPaymentDate: string
  currency?: string
}

interface CoachViewModalProps {
  coach: Coach | null
  isOpen: boolean
  onClose: () => void
  onSave: (coach: Coach) => void
  onResetPassword: (coach: Coach) => void
}

export function CoachViewModal({ coach, isOpen, onClose, onSave, onResetPassword }: CoachViewModalProps) {
  if (!coach) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Coach Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="editCoachFullName">Full Name</Label>
            <Input id="editCoachFullName" value={coach.fullName} readOnly />
          </div>
          <div className="space-y-2">
            <Label htmlFor="editCoachEmail">Email</Label>
            <Input id="editCoachEmail" type="email" value={coach.email} readOnly />
          </div>
          <div className="space-y-2">
            <Label htmlFor="editCoachPhone">Phone</Label>
            <Input id="editCoachPhone" value={coach.phone} readOnly />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="editHireDate">Hire Date</Label>
              <Input id="editHireDate" type="date" value={coach.hireDate} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="editNextPaymentDate">Next Payment</Label>
              <Input id="editNextPaymentDate" type="date" value={coach.nextPaymentDate} readOnly />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="editSalary">Monthly Salary</Label>
              <Input id="editSalary" type="number" value={coach.salary} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="editCurrency">Currency</Label>
              <Select defaultValue={coach.currency || "USD"}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="MAD">MAD (Moroccan Dirham)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Account Management</Label>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                onResetPassword(coach)
              }}
            >
              Reset Password
            </Button>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
