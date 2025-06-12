"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, UserPlus, DollarSign, Settings, LogOut, Eye, Edit, Trash2 } from "lucide-react"
import Link from "next/link"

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

interface Coach {
  id: string
  fullName: string
  email: string
  phone: string
  hireDate: string
  salary: number
  nextPaymentDate: string
}

export default function AdminDashboard() {
  const [members, setMembers] = useState<Member[]>([
    {
      id: "1",
      fullName: "John Doe",
      email: "john@example.com",
      phone: "+1234567890",
      address: "123 Main St, City",
      age: 28,
      membershipMonths: 6,
      startDate: "2024-06-01",
      endDate: "2024-12-01",
      isActive: true,
    },
    {
      id: "2",
      fullName: "Jane Smith",
      email: "jane@example.com",
      phone: "+1987654321",
      address: "456 Oak Ave, Town",
      age: 25,
      membershipMonths: 3,
      startDate: "2024-09-01",
      endDate: "2024-12-01",
      isActive: false,
    },
  ])

  const [coaches, setCoaches] = useState<Coach[]>([
    {
      id: "1",
      fullName: "Mike Johnson",
      email: "mike@gym.com",
      phone: "+1555123456",
      hireDate: "2024-01-01",
      salary: 3000,
      nextPaymentDate: "2024-12-31",
    },
  ])

  const [showAddMember, setShowAddMember] = useState(false)
  const [showAddCoach, setShowAddCoach] = useState(false)

  // Check for expired memberships
  useEffect(() => {
    const checkExpiredMemberships = () => {
      const today = new Date()
      setMembers((prevMembers) =>
        prevMembers.map((member) => ({
          ...member,
          isActive: new Date(member.endDate) > today,
        })),
      )
    }

    checkExpiredMemberships()
    const interval = setInterval(checkExpiredMemberships, 24 * 60 * 60 * 1000) // Check daily

    return () => clearInterval(interval)
  }, [])

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)

    const startDate = new Date(formData.get("startDate") as string)
    const months = Number.parseInt(formData.get("membershipMonths") as string)
    const endDate = new Date(startDate)
    endDate.setMonth(endDate.getMonth() + months)

    const newMember: Member = {
      id: Date.now().toString(),
      fullName: formData.get("fullName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      address: formData.get("address") as string,
      age: Number.parseInt(formData.get("age") as string),
      membershipMonths: months,
      startDate: startDate.toISOString().split("T")[0],
      endDate: endDate.toISOString().split("T")[0],
      isActive: endDate > new Date(),
    }

    setMembers([...members, newMember])
    setShowAddMember(false)
  }

  const handleAddCoach = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)

    const newCoach: Coach = {
      id: Date.now().toString(),
      fullName: formData.get("fullName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      hireDate: formData.get("hireDate") as string,
      salary: Number.parseFloat(formData.get("salary") as string),
      nextPaymentDate: formData.get("nextPaymentDate") as string,
    }

    setCoaches([...coaches, newCoach])
    setShowAddCoach(false)
  }

  const deleteMember = (id: string) => {
    setMembers(members.filter((member) => member.id !== id))
  }

  const deleteCoach = (id: string) => {
    setCoaches(coaches.filter((coach) => coach.id !== id))
  }

  const activeMembers = members.filter((member) => member.isActive).length
  const totalRevenue = members.reduce((sum, member) => sum + member.membershipMonths * 50, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600">Manage your gym operations</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Link href="/login">
              <Button variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{members.length}</div>
              <p className="text-xs text-muted-foreground">{activeMembers} active members</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Members</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeMembers}</div>
              <p className="text-xs text-muted-foreground">Currently paying members</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Coaches</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{coaches.length}</div>
              <p className="text-xs text-muted-foreground">Professional trainers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">${totalRevenue}</div>
              <p className="text-xs text-muted-foreground">From active memberships</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="members" className="space-y-6">
          <TabsList>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="coaches">Coaches</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          <TabsContent value="members" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Member Management</h2>
              <Dialog open={showAddMember} onOpenChange={setShowAddMember}>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add Member
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Member</DialogTitle>
                    <DialogDescription>Enter member details and membership information</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddMember} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input id="fullName" name="fullName" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="age">Age</Label>
                        <Input id="age" name="age" type="number" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" name="phone" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input id="address" name="address" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="membershipMonths">Membership Duration</Label>
                        <Select name="membershipMonths" required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 Month</SelectItem>
                            <SelectItem value="2">2 Months</SelectItem>
                            <SelectItem value="3">3 Months</SelectItem>
                            <SelectItem value="6">6 Months</SelectItem>
                            <SelectItem value="12">1 Year</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="startDate">Start Date</Label>
                        <Input id="startDate" name="startDate" type="date" required />
                      </div>
                    </div>
                    <Button type="submit" className="w-full">
                      Add Member
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Membership</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {members.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{member.fullName}</div>
                            <div className="text-sm text-gray-500">Age: {member.age}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{member.email}</div>
                            <div className="text-gray-500">{member.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{member.membershipMonths} months</div>
                            <div className="text-gray-500">
                              {member.startDate} - {member.endDate}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={member.isActive ? "default" : "destructive"}>
                            {member.isActive ? "Active" : "Expired"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => deleteMember(member.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="coaches" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Coach Management</h2>
              <Dialog open={showAddCoach} onOpenChange={setShowAddCoach}>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add Coach
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Coach</DialogTitle>
                    <DialogDescription>Enter coach details and employment information</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddCoach} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="coachFullName">Full Name</Label>
                      <Input id="coachFullName" name="fullName" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="coachEmail">Email</Label>
                      <Input id="coachEmail" name="email" type="email" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="coachPhone">Phone</Label>
                      <Input id="coachPhone" name="phone" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="hireDate">Hire Date</Label>
                        <Input id="hireDate" name="hireDate" type="date" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="salary">Monthly Salary</Label>
                        <Input id="salary" name="salary" type="number" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nextPaymentDate">Next Payment Date</Label>
                      <Input id="nextPaymentDate" name="nextPaymentDate" type="date" required />
                    </div>
                    <Button type="submit" className="w-full">
                      Add Coach
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Employment</TableHead>
                      <TableHead>Salary</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {coaches.map((coach) => (
                      <TableRow key={coach.id}>
                        <TableCell>
                          <div className="font-medium">{coach.fullName}</div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{coach.email}</div>
                            <div className="text-gray-500">{coach.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>Hired: {coach.hireDate}</div>
                            <div className="text-gray-500">Next payment: {coach.nextPaymentDate}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">${coach.salary}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => deleteCoach(coach.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-6">
            <h2 className="text-xl font-semibold">Payment Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Member Payments</CardTitle>
                  <CardDescription>Current membership payment status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {members.map((member) => (
                      <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{member.fullName}</div>
                          <div className="text-sm text-gray-500">Expires: {member.endDate}</div>
                        </div>
                        <Badge variant={member.isActive ? "default" : "destructive"}>
                          {member.isActive ? "Paid" : "Expired"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Coach Payments</CardTitle>
                  <CardDescription>Upcoming salary payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {coaches.map((coach) => (
                      <div key={coach.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{coach.fullName}</div>
                          <div className="text-sm text-gray-500">Next payment: {coach.nextPaymentDate}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">${coach.salary}</div>
                          <Badge variant="outline">Monthly</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
