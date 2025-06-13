"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { User, CreditCard, Clock, Mail, Phone, Home, CalendarIcon } from "lucide-react"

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
  username?: string
  password?: string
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
  const [editMode, setEditMode] = useState(false)
  const [editedMember, setEditedMember] = useState<Member | null>(null)
  const [renewMonths, setRenewMonths] = useState("1")
  const [showRenewSection, setShowRenewSection] = useState(false)

  // Initialize edited member when modal opens
  if (member && !editedMember) {
    setEditedMember({ ...member })
  }

  if (!member) return null

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setEditedMember((prev) => (prev ? { ...prev, [name]: value } : null))
  }

  const handleSave = () => {
    if (editedMember) {
      onSave(editedMember)
      setEditMode(false)
    }
  }

  const handleRenew = () => {
    if (editedMember) {
      onRenew(editedMember, Number.parseInt(renewMonths))
      setShowRenewSection(false)
    }
  }

  const daysRemaining = member.isActive
    ? Math.ceil((new Date(member.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : 0

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <User className="h-5 w-5" />
            {editMode ? "Edit Member" : "Member Details"}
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
                    value={editedMember?.fullName || ""}
                    onChange={handleInputChange}
                  />
                ) : (
                  <div className="text-lg font-medium">{member.fullName}</div>
                )}
              </div>

              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                {editMode ? (
                  <Input id="email" name="email" value={editedMember?.email || ""} onChange={handleInputChange} />
                ) : (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{member.email}</span>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <Label htmlFor="phone">Phone</Label>
                {editMode ? (
                  <Input id="phone" name="phone" value={editedMember?.phone || ""} onChange={handleInputChange} />
                ) : (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{member.phone}</span>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <Label htmlFor="address">Address</Label>
                {editMode ? (
                  <Input id="address" name="address" value={editedMember?.address || ""} onChange={handleInputChange} />
                ) : (
                  <div className="flex items-center gap-2">
                    <Home className="h-4 w-4 text-muted-foreground" />
                    <span>{member.address}</span>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <Label htmlFor="age">Age</Label>
                {editMode ? (
                  <Input
                    id="age"
                    name="age"
                    type="number"
                    value={editedMember?.age || ""}
                    onChange={handleInputChange}
                  />
                ) : (
                  <div className="text-base">{member.age} years old</div>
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
                    <span className="ml-2 font-mono">{member.username || member.email}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm text-muted-foreground">Password:</span>
                    <span className="ml-2 font-mono">••••••••</span>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => onResetPassword(member)}>
                    Reset Password
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Membership Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Membership Information</h3>

            <div className="flex items-center justify-between">
              <div className="font-medium">Status</div>
              <Badge variant={member.isActive ? "default" : "destructive"}>
                {member.isActive ? "Active" : "Expired"}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <div className="text-sm font-medium">Member ID</div>
                <div className="flex items-center gap-1">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono">{member.id}</span>
                </div>
              </div>

              <div className="flex justify-between">
                <div className="text-sm font-medium">Start Date</div>
                <div className="flex items-center gap-1">
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  <span>{member.startDate}</span>
                </div>
              </div>

              <div className="flex justify-between">
                <div className="text-sm font-medium">End Date</div>
                <div className="flex items-center gap-1">
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  <span>{member.endDate}</span>
                </div>
              </div>

              <div className="flex justify-between">
                <div className="text-sm font-medium">Duration</div>
                <div>{member.membershipMonths} months</div>
              </div>

              {member.isActive && (
                <div className="flex justify-between">
                  <div className="text-sm font-medium">Days Remaining</div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{daysRemaining} days</span>
                  </div>
                </div>
              )}
            </div>

            {/* Renew Membership Section */}
            {showRenewSection ? (
              <div className="mt-4 p-4 bg-muted rounded-md">
                <h4 className="font-medium mb-2">Renew Membership</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label htmlFor="renewMonths">Duration</Label>
                    <Select value={renewMonths} onValueChange={setRenewMonths}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Month</SelectItem>
                        <SelectItem value="3">3 Months</SelectItem>
                        <SelectItem value="6">6 Months</SelectItem>
                        <SelectItem value="12">12 Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowRenewSection(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleRenew}>Confirm Renewal</Button>
                  </div>
                </div>
              </div>
            ) : (
              !member.isActive && (
                <Button className="w-full" onClick={() => setShowRenewSection(true)}>
                  Renew Membership
                </Button>
              )
            )}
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
              <Button onClick={() => setEditMode(true)}>Edit Member</Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
