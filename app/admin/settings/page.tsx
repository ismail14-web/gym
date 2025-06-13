"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Settings, ImageIcon, Type, Save, Home, RefreshCw } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

export default function AdminSettings() {
  const { toast } = useToast()

  const [siteSettings, setSiteSettings] = useState({
    siteName: "PowerGym",
    siteDescription: "Transform Your Body & Mind",
    heroSubtitle:
      "Join PowerGym and unlock your potential with state-of-the-art equipment, expert trainers, and a supportive community.",
    heroBackgroundImage: "/placeholder.svg?height=1080&width=1920",
    primaryColor: "#3b82f6",
    secondaryColor: "#10b981",
  })

  const [membershipPlans, setMembershipPlans] = useState({
    basic: {
      name: "Basic",
      price: 29,
      features: ["Gym access during business hours", "Basic equipment access", "Locker room access"],
    },
    premium: {
      name: "Premium",
      price: 49,
      features: ["24/7 gym access", "All equipment access", "Group classes included", "Guest passes (2/month)"],
    },
    elite: {
      name: "Elite",
      price: 79,
      features: [
        "Everything in Premium",
        "Personal training sessions (2/month)",
        "Nutrition consultation",
        "Priority booking",
      ],
    },
  })

  const [services, setServices] = useState([
    {
      title: "Personal Training",
      description: "One-on-one sessions with certified trainers",
      price: "From $50/session",
    },
    {
      title: "Group Classes",
      description: "High-energy group fitness classes",
      price: "Included in membership",
    },
    {
      title: "Nutrition Coaching",
      description: "Personalized meal plans and guidance",
      price: "From $30/session",
    },
    {
      title: "24/7 Access",
      description: "Work out on your schedule",
      price: "Premium members",
    },
  ])

  const handleSiteSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setSiteSettings((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleMembershipChange = (plan: string, field: string, value: string | number) => {
    setMembershipPlans((prev) => ({
      ...prev,
      [plan]: {
        ...prev[plan as keyof typeof prev],
        [field]: value,
      },
    }))
  }

  const handleServiceChange = (index: number, field: string, value: string) => {
    setServices((prev) => {
      const updated = [...prev]
      updated[index] = {
        ...updated[index],
        [field]: value,
      }
      return updated
    })
  }

  const handleSaveSettings = () => {
    // In a real app, this would save to a database
    toast({
      title: "Settings saved",
      description: "Your website settings have been updated successfully.",
    })
  }

  const handleResetSettings = () => {
    // In a real app, this would reset to defaults from a database
    toast({
      title: "Settings reset",
      description: "Your website settings have been reset to defaults.",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Website Settings</h1>
            <p className="text-gray-600">Customize your gym website appearance and content</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={handleResetSettings}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset Defaults
            </Button>
            <Button size="sm" onClick={handleSaveSettings}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList>
            <TabsTrigger value="general">
              <Settings className="h-4 w-4 mr-2" />
              General
            </TabsTrigger>
            <TabsTrigger value="homepage">
              <Home className="h-4 w-4 mr-2" />
              Homepage
            </TabsTrigger>
            <TabsTrigger value="memberships">
              <Type className="h-4 w-4 mr-2" />
              Memberships
            </TabsTrigger>
            <TabsTrigger value="services">
              <ImageIcon className="h-4 w-4 mr-2" />
              Services
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Basic information about your gym website</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="siteName">Site Name</Label>
                  <Input
                    id="siteName"
                    name="siteName"
                    value={siteSettings.siteName}
                    onChange={handleSiteSettingsChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="siteDescription">Site Description</Label>
                  <Textarea
                    id="siteDescription"
                    name="siteDescription"
                    value={siteSettings.siteDescription}
                    onChange={handleSiteSettingsChange}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="primaryColor">Primary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="primaryColor"
                        name="primaryColor"
                        value={siteSettings.primaryColor}
                        onChange={handleSiteSettingsChange}
                      />
                      <div
                        className="w-10 h-10 rounded border"
                        style={{ backgroundColor: siteSettings.primaryColor }}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="secondaryColor">Secondary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="secondaryColor"
                        name="secondaryColor"
                        value={siteSettings.secondaryColor}
                        onChange={handleSiteSettingsChange}
                      />
                      <div
                        className="w-10 h-10 rounded border"
                        style={{ backgroundColor: siteSettings.secondaryColor }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="homepage" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Hero Section</CardTitle>
                <CardDescription>Configure the main hero section on the homepage</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
                  <Textarea
                    id="heroSubtitle"
                    name="heroSubtitle"
                    value={siteSettings.heroSubtitle}
                    onChange={handleSiteSettingsChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="heroBackgroundImage">Hero Background Image URL</Label>
                  <Input
                    id="heroBackgroundImage"
                    name="heroBackgroundImage"
                    value={siteSettings.heroBackgroundImage}
                    onChange={handleSiteSettingsChange}
                  />
                </div>
                <div className="mt-2">
                  <p className="text-sm font-medium mb-2">Preview:</p>
                  <div className="relative h-40 rounded-md overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                      style={{
                        backgroundImage: `url('${siteSettings.heroBackgroundImage}')`,
                      }}
                    />
                    <div className="absolute inset-0 bg-black/60" />
                    <div className="relative z-10 text-center text-white p-4">
                      <h2 className="text-xl font-bold mb-1">{siteSettings.siteDescription}</h2>
                      <p className="text-sm text-gray-200">{siteSettings.heroSubtitle}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="memberships" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Membership Plans</CardTitle>
                <CardDescription>Configure your gym membership plans</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {Object.entries(membershipPlans).map(([key, plan]) => (
                    <div key={key} className="border rounded-lg p-4">
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <Label htmlFor={`${key}-name`}>Plan Name</Label>
                          <Input
                            id={`${key}-name`}
                            value={plan.name}
                            onChange={(e) => handleMembershipChange(key, "name", e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor={`${key}-price`}>Monthly Price ($)</Label>
                          <Input
                            id={`${key}-price`}
                            type="number"
                            value={plan.price}
                            onChange={(e) => handleMembershipChange(key, "price", Number.parseInt(e.target.value))}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label>Features (one per line)</Label>
                          <Textarea
                            value={plan.features.join("\n")}
                            onChange={(e) => handleMembershipChange(key, "features", e.target.value.split("\n"))}
                            rows={5}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Services</CardTitle>
                <CardDescription>Configure your gym services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {services.map((service, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <Label htmlFor={`service-${index}-title`}>Service Title</Label>
                          <Input
                            id={`service-${index}-title`}
                            value={service.title}
                            onChange={(e) => handleServiceChange(index, "title", e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor={`service-${index}-description`}>Description</Label>
                          <Input
                            id={`service-${index}-description`}
                            value={service.description}
                            onChange={(e) => handleServiceChange(index, "description", e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor={`service-${index}-price`}>Price/Badge Text</Label>
                          <Input
                            id={`service-${index}-price`}
                            value={service.price}
                            onChange={(e) => handleServiceChange(index, "price", e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
