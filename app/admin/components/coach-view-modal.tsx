"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, DollarSign, Mail, Phone, Briefcase } from "lucide-react"

interface Coach {
  id: string
  fullName: string
  email: string
  phone: string
  hireDate: string
  salary: number
  nextPaymentDate: string
  specialization?: string
  currency: string
  username?: string
  password?: string
}

interface CoachViewModalProps {
  coach: Coach | null
  isOpen: boolean
  onClose: () => void
  onSave: (coach: Coach) => void
  onResetPassword: (coach: Coach) => void
}

export function CoachViewModal({ coach, isOpen, onClose, onSave, onResetPassword }: CoachViewModalProps) {
  const [editMode, setEditMode] = useState(false)
  const [editedCoach, setEditedCoach] = useState<Coach | null>(null)

  // Initialize edited coach when modal opens
  if (coach && !editedCoach) {
    setEditedCoach({ ...coach })
  }

  if (!coach) return null

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setEditedCoach((prev) => (prev ? { ...prev, [name]: value } : null))
  }

  const handleSelectChange = (name: string, value: string) => {
    setEditedCoach((prev) => (prev ? { ...prev, [name]: value } : null))
  }

  const handleSave = () => {
    if (editedCoach) {
      onSave(editedCoach)
      setEditMode(false)
    }
  }

  const daysUntilPayment = Math.ceil(
    (new Date(coach.nextPaymentDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
  )

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <User className="h-5 w-5" />
            {editMode ? "Edit Coach" : "Coach Details"}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column - Personal Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Personal Information</h3>

            <div className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="fullName">Full Name</Label>
                {editMode ? (
                  <Input
                    id="fullName"
                    name="fullName"
                    value={editedCoach?.fullName || ""}
                    onChange={handleInputChange}
                  />
                ) : (
                  <div className="text-lg font-medium">{coach.fullName}</div>
                )}
              </div>

              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                {editMode ? (
                  <Input id="email" name="email" value={editedCoach?.email || ""} onChange={handleInputChange} />
                ) : (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{coach.email}</span>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <Label htmlFor="phone">Phone</Label>
                {editMode ? (
                  <Input id="phone" name="phone" value={editedCoach?.phone || ""} onChange={handleInputChange} />
                ) : (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{coach.phone}</span>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <Label htmlFor="specialization">Specialization</Label>
                {editMode ? (
                  <Input
                    id="specialization"
                    name="specialization"
                    value={editedCoach?.specialization || ""}
                    onChange={handleInputChange}
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                    <span>{coach.specialization || "General Fitness"}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Login Credentials */}
            <div className="pt-2 border-t">
              <h4 className="font-medium mb-2">Login Credentials</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm text-muted-foreground">Username:</span>
                    <span className="ml-2 font-mono">{coach.username || coach.email}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm text-muted-foreground">Password:</span>
                    <span className="ml-2 font-mono">••••••••</span>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => onResetPassword(coach)}>
                    Reset Password
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Employment Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Employment Information</h3>

            <div className="space-y-3">
              <div className="flex justify-between">
                <div className="text-sm font-medium">Coach ID</div>
                <div className="font-mono">{coach.id}</div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="hireDate">Hire Date</Label>
                {editMode ? (
                  <Input
                    id="hireDate"
                    name="hireDate"
                    type="date"
                    value={editedCoach?.hireDate || ""}
                    onChange={handleInputChange}
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{coach.hireDate}</span>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <Label htmlFor="salary">Monthly Salary</Label>
                <div className="flex gap-2">
                  {editMode ? (
                    <>
                      <Input
                        id="salary"
                        name="salary"
                        type="number"
                        className="flex-1"
                        value={editedCoach?.salary || ""}
                        onChange={handleInputChange}
                      />
                      <Select
                        value={editedCoach?.currency || "USD"}
                        onValueChange={(value) => handleSelectChange("currency", value)}
                      >
                        <SelectTrigger className="w-24">
                          <SelectValue placeholder="Currency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="USD">USD</SelectItem>
                          <SelectItem value="MAD">MAD</SelectItem>
                        </SelectContent>
                      </Select>
                    </>
                  ) : (
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="text-lg font-semibold">
                        {coach.salary} {coach.currency || "USD"}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="nextPaymentDate">Next Payment Date</Label>
                {editMode ? (
                  <Input
                    id="nextPaymentDate"
                    name="nextPaymentDate"
                    type="date"
                    value={editedCoach?.nextPaymentDate || ""}
                    onChange={handleInputChange}
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{coach.nextPaymentDate}</span>
                    <Badge variant="outline" className="ml-2">
                      {daysUntilPayment} days left
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex justify-between items-center">
          {editMode ? (
            <>
              <Button variant="outline" onClick={() => setEditMode(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save Changes</Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button onClick={() => setEditMode(true)}>Edit Coach</Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
