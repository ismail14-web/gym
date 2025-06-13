"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Member {
  id: string
  fullName: string
  email: string
  phone: string
  address: string
  age: number
  membershipMonths: number
  startDate: string
  endDate: string
  isActive: boolean
}

interface MemberViewModalProps {
  member: Member | null
  isOpen: boolean
  onClose: () => void
  onSave: (member: Member) => void
  onRenew: (member: Member, months: number) => void
  onResetPassword: (member: Member) => void
}

export function MemberViewModal({ member, isOpen, onClose, onSave, onRenew, onResetPassword }: MemberViewModalProps) {
  if (!member) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Member Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="editFullName">Full Name</Label>
              <Input id="editFullName" value={member.fullName} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="editAge">Age</Label>
              <Input id="editAge" type="number" value={member.age} readOnly />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="editEmail">Email</Label>
            <Input id="editEmail" type="email" value={member.email} readOnly />
          </div>
          <div className="space-y-2">
            <Label htmlFor="editPhone">Phone</Label>
            <Input id="editPhone" value={member.phone} readOnly />
          </div>
          <div className="space-y-2">
            <Label htmlFor="editAddress">Address</Label>
            <Input id="editAddress" value={member.address} readOnly />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="editStartDate">Start Date</Label>
              <Input id="editStartDate" type="date" value={member.startDate} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="editEndDate">End Date</Label>
              <Input id="editEndDate" type="date" value={member.endDate} readOnly />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Membership Status</Label>
            <div className="flex items-center gap-2">
              <Badge variant={member.isActive ? "default" : "destructive"}>
                {member.isActive ? "Active" : "Expired"}
              </Badge>
              {!member.isActive && (
                <Select
                  onValueChange={(value) => {
                    onRenew(member, Number.parseInt(value))
                  }}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Renew for..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Month</SelectItem>
                    <SelectItem value="3">3 Months</SelectItem>
                    <SelectItem value="6">6 Months</SelectItem>
                    <SelectItem value="12">12 Months</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Account Management</Label>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                onResetPassword(member)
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
