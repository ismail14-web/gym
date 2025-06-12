"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar, DollarSign, Users, LogOut, Clock, User } from "lucide-react"
import Link from "next/link"

export default function CoachDashboard() {
  const [coach] = useState({
    id: "C001",
    fullName: "Mike Johnson",
    email: "mike@gym.com",
    phone: "+1555123456",
    hireDate: "2024-01-01",
    salary: 3000,
    nextPaymentDate: "2024-12-31",
    specialization: "Strength Training",
  })

  const [clients] = useState([
    { id: "1", name: "John Doe", membershipType: "Premium", nextSession: "2024-12-15", status: "Active" },
    { id: "2", name: "Jane Smith", membershipType: "Basic", nextSession: "2024-12-16", status: "Active" },
    { id: "3", name: "Bob Wilson", membershipType: "Elite", nextSession: "2024-12-17", status: "Active" },
  ])

  const daysUntilPayment = Math.ceil(
    (new Date(coach.nextPaymentDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Coach Dashboard</h1>
            <p className="text-gray-600">Welcome back, {coach.fullName}!</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="default" className="text-sm">
              Coach ID: {coach.id}
            </Badge>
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
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Coach Portal</h2>
                <p className="text-green-100">Manage your clients and track your performance.</p>
              </div>
              <Users className="h-16 w-16 text-green-200" />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{clients.length}</div>
              <p className="text-xs text-muted-foreground">Currently training</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Salary</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">${coach.salary}</div>
              <p className="text-xs text-muted-foreground">Next payment in {daysUntilPayment} days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Experience</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {Math.floor((new Date().getTime() - new Date(coach.hireDate).getTime()) / (1000 * 60 * 60 * 24 * 30))}{" "}
                months
              </div>
              <p className="text-xs text-muted-foreground">Since {coach.hireDate}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Specialization</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-orange-600">{coach.specialization}</div>
              <p className="text-xs text-muted-foreground">Primary focus area</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your employment details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">Full Name</p>
                  <p className="text-lg">{coach.fullName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Email</p>
                  <p className="text-lg">{coach.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Phone</p>
                  <p className="text-lg">{coach.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Hire Date</p>
                  <p className="text-lg">{coach.hireDate}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Specialization</p>
                  <p className="text-lg">{coach.specialization}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
              <CardDescription>Your salary and payment schedule</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">Monthly Salary</p>
                  <p className="text-2xl font-bold text-green-600">${coach.salary}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Next Payment Date</p>
                  <p className="text-lg">{coach.nextPaymentDate}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Days Until Payment</p>
                  <p className="text-lg font-semibold">{daysUntilPayment} days</p>
                </div>
              </div>

              {daysUntilPayment <= 7 && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-600" />
                    <p className="text-sm font-medium text-green-800">Payment Coming Soon</p>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    Your next salary payment is scheduled in {daysUntilPayment} days.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Client List */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>My Clients</CardTitle>
              <CardDescription>Members you are currently training</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client Name</TableHead>
                    <TableHead>Membership Type</TableHead>
                    <TableHead>Next Session</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell className="font-medium">{client.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{client.membershipType}</Badge>
                      </TableCell>
                      <TableCell>{client.nextSession}</TableCell>
                      <TableCell>
                        <Badge variant={client.status === "Active" ? "default" : "destructive"}>{client.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
