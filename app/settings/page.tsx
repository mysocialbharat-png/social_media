"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-context"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Shield, Globe, Palette, Database, User } from "lucide-react"

interface UserSettings {
  preferences: {
    language: string
    theme: string
    notifications: {
      email: boolean
      push: boolean
      likes: boolean
      comments: boolean
      follows: boolean
    }
    privacy: {
      profileVisibility: string
      showLocation: boolean
      allowMessages: string
    }
  }
  location: {
    city: string
    state: string
    country: string
  }
  bio: string
  avatar: string
}

export default function SettingsPage() {
  const { user } = useAuth()
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  useEffect(() => {
    if (user) {
      fetchSettings()
      setProfileData((prev) => ({
        ...prev,
        name: user.name,
        email: user.email,
      }))
    }
  }, [user])

  const fetchSettings = async () => {
    try {
      const response = await fetch("/api/user/settings", {
        credentials: "include",
      })

      if (response.ok) {
        const data = await response.json()
        setSettings(data.settings)
      }
    } catch (error) {
      console.error("Error fetching settings:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const updateSettings = async (updates: Partial<UserSettings>) => {
    setIsSaving(true)
    try {
      const response = await fetch("/api/user/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(updates),
      })

      const data = await response.json()

      if (response.ok) {
        setSettings(data.settings)
        alert("Settings updated successfully!")
      } else {
        alert(data.error || "Failed to update settings")
      }
    } catch (error) {
      console.error("Error updating settings:", error)
      alert("Failed to update settings")
    } finally {
      setIsSaving(false)
    }
  }

  const updateProfile = async () => {
    if (profileData.newPassword && profileData.newPassword !== profileData.confirmPassword) {
      alert("New passwords don't match")
      return
    }

    setIsSaving(true)
    try {
      const response = await fetch("/api/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: profileData.name,
          email: profileData.email,
          phone: profileData.phone,
          currentPassword: profileData.currentPassword || undefined,
          newPassword: profileData.newPassword || undefined,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert("Profile updated successfully!")
        setProfileData((prev) => ({
          ...prev,
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        }))
      } else {
        alert(data.error || "Failed to update profile")
      }
    } catch (error) {
      console.error("Error updating profile:", error)
      alert("Failed to update profile")
    } finally {
      setIsSaving(false)
    }
  }

  if (!user) {
    return <div>Please log in to access settings.</div>
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 max-w-4xl">
          <div className="animate-pulse space-y-4">
            <div className="h-6 sm:h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-3 sm:h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="space-y-4">
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 max-w-4xl">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Manage your account preferences and privacy settings
          </p>
        </div>

        {/* Mobile Layout with Tabs */}
        <div className="lg:hidden">
          <Tabs defaultValue="account" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-6">
              <TabsTrigger value="account" className="text-xs p-2">
                <User className="h-3 w-3 mb-1" />
                Account
              </TabsTrigger>
              <TabsTrigger value="notifications" className="text-xs p-2">
                <Bell className="h-3 w-3 mb-1" />
                Alerts
              </TabsTrigger>
              <TabsTrigger value="privacy" className="text-xs p-2">
                <Shield className="h-3 w-3 mb-1" />
                Privacy
              </TabsTrigger>
              <TabsTrigger value="language" className="text-xs p-2">
                <Globe className="h-3 w-3 mb-1" />
                Language
              </TabsTrigger>
              <TabsTrigger value="appearance" className="text-xs p-2">
                <Palette className="h-3 w-3 mb-1" />
                Theme
              </TabsTrigger>
            </TabsList>

            <TabsContent value="account" className="space-y-4">
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg">Account Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, name: e.target.value }))}
                        className="mt-1 h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                        className="mt-1 h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={profileData.phone}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, phone: e.target.value }))}
                        className="mt-1 h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="current-password" className="text-sm font-medium">
                        Current Password
                      </Label>
                      <Input
                        id="current-password"
                        type="password"
                        value={profileData.currentPassword}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, currentPassword: e.target.value }))}
                        className="mt-1 h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="new-password" className="text-sm font-medium">
                        New Password
                      </Label>
                      <Input
                        id="new-password"
                        type="password"
                        value={profileData.newPassword}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, newPassword: e.target.value }))}
                        className="mt-1 h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirm-password" className="text-sm font-medium">
                        Confirm Password
                      </Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        value={profileData.confirmPassword}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                        className="mt-1 h-10"
                      />
                    </div>
                  </div>
                  <Button
                    onClick={updateProfile}
                    disabled={isSaving}
                    className="bg-orange-600 hover:bg-orange-700 w-full h-10 font-medium"
                  >
                    {isSaving ? "Updating..." : "Update Account"}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {settings && (
              <TabsContent value="notifications" className="space-y-4">
                <Card>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg">Notification Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between py-2">
                      <div className="flex-1 pr-4">
                        <Label htmlFor="email-notifications" className="text-sm font-medium">
                          Email Notifications
                        </Label>
                        <p className="text-xs text-gray-600 mt-1">Receive notifications via email</p>
                      </div>
                      <Switch
                        id="email-notifications"
                        checked={settings.preferences.notifications.email}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              notifications: { ...settings.preferences.notifications, email: checked },
                            },
                          })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between py-2">
                      <div className="flex-1 pr-4">
                        <Label htmlFor="push-notifications" className="text-sm font-medium">
                          Push Notifications
                        </Label>
                        <p className="text-xs text-gray-600 mt-1">Receive push notifications in browser</p>
                      </div>
                      <Switch
                        id="push-notifications"
                        checked={settings.preferences.notifications.push}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              notifications: { ...settings.preferences.notifications, push: checked },
                            },
                          })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between py-2">
                      <div className="flex-1 pr-4">
                        <Label htmlFor="likes-notifications" className="text-sm font-medium">
                          Like Notifications
                        </Label>
                        <p className="text-xs text-gray-600 mt-1">Get notified when someone likes your posts</p>
                      </div>
                      <Switch
                        id="likes-notifications"
                        checked={settings.preferences.notifications.likes}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              notifications: { ...settings.preferences.notifications, likes: checked },
                            },
                          })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between py-2">
                      <div className="flex-1 pr-4">
                        <Label htmlFor="comments-notifications" className="text-sm font-medium">
                          Comment Notifications
                        </Label>
                        <p className="text-xs text-gray-600 mt-1">Get notified about comments on your posts</p>
                      </div>
                      <Switch
                        id="comments-notifications"
                        checked={settings.preferences.notifications.comments}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              notifications: { ...settings.preferences.notifications, comments: checked },
                            },
                          })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            {settings && (
              <TabsContent value="privacy" className="space-y-4">
                <Card>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg">Privacy & Security</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between py-2">
                      <div className="flex-1 pr-4">
                        <Label htmlFor="profile-visibility" className="text-sm font-medium">
                          Public Profile
                        </Label>
                        <p className="text-xs text-gray-600 mt-1">Make your profile visible to everyone</p>
                      </div>
                      <Switch
                        id="profile-visibility"
                        checked={settings.preferences.privacy.profileVisibility === "public"}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              privacy: {
                                ...settings.preferences.privacy,
                                profileVisibility: checked ? "public" : "private",
                              },
                            },
                          })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between py-2">
                      <div className="flex-1 pr-4">
                        <Label htmlFor="location-sharing" className="text-sm font-medium">
                          Location Sharing
                        </Label>
                        <p className="text-xs text-gray-600 mt-1">Share your location in posts</p>
                      </div>
                      <Switch
                        id="location-sharing"
                        checked={settings.preferences.privacy.showLocation}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              privacy: { ...settings.preferences.privacy, showLocation: checked },
                            },
                          })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            {settings && (
              <TabsContent value="language" className="space-y-4">
                <Card>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg">Language & Region</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="primary-language" className="text-sm font-medium">
                        Primary Language
                      </Label>
                      <Select
                        value={settings.preferences.language}
                        onValueChange={(value) =>
                          updateSettings({
                            preferences: { ...settings.preferences, language: value },
                          })
                        }
                      >
                        <SelectTrigger className="mt-1 h-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Hindi">हिंदी (Hindi)</SelectItem>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Marathi">मराठी (Marathi)</SelectItem>
                          <SelectItem value="Tamil">தமிழ் (Tamil)</SelectItem>
                          <SelectItem value="Bengali">বাংলা (Bengali)</SelectItem>
                          <SelectItem value="Gujarati">ગુજરાતી (Gujarati)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="region" className="text-sm font-medium">
                        State/Region
                      </Label>
                      <Select
                        value={settings.location.state}
                        onValueChange={(value) =>
                          updateSettings({
                            location: { ...settings.location, state: value },
                          })
                        }
                      >
                        <SelectTrigger className="mt-1 h-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                          <SelectItem value="Delhi">Delhi</SelectItem>
                          <SelectItem value="Karnataka">Karnataka</SelectItem>
                          <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                          <SelectItem value="West Bengal">West Bengal</SelectItem>
                          <SelectItem value="Gujarat">Gujarat</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            <TabsContent value="appearance" className="space-y-4">
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg">Appearance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">Theme customization coming soon...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-4 gap-6">
            {/* Settings Navigation */}
            <div className="col-span-1">
              <Card>
                <CardContent className="p-4">
                  <nav className="space-y-2">
                    <Button variant="ghost" className="w-full justify-start">
                      <Bell className="h-4 w-4 mr-2" />
                      Notifications
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <Shield className="h-4 w-4 mr-2" />
                      Privacy
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <Globe className="h-4 w-4 mr-2" />
                      Language
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <Palette className="h-4 w-4 mr-2" />
                      Appearance
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <Database className="h-4 w-4 mr-2" />
                      Data
                    </Button>
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Settings Content */}
            <div className="col-span-3 space-y-6">
              {/* Account Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={profileData.phone}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input
                      id="current-password"
                      type="password"
                      value={profileData.currentPassword}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, currentPassword: e.target.value }))}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="new-password">New Password</Label>
                      <Input
                        id="new-password"
                        type="password"
                        value={profileData.newPassword}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, newPassword: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        value={profileData.confirmPassword}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                      />
                    </div>
                  </div>
                  <Button onClick={updateProfile} disabled={isSaving} className="bg-orange-600 hover:bg-orange-700">
                    {isSaving ? "Updating..." : "Update Account"}
                  </Button>
                </CardContent>
              </Card>

              {/* Notification Settings */}
              {settings && (
                <Card>
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="email-notifications">Email Notifications</Label>
                        <p className="text-sm text-gray-600">Receive notifications via email</p>
                      </div>
                      <Switch
                        id="email-notifications"
                        checked={settings.preferences.notifications.email}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              notifications: { ...settings.preferences.notifications, email: checked },
                            },
                          })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="push-notifications">Push Notifications</Label>
                        <p className="text-sm text-gray-600">Receive push notifications in browser</p>
                      </div>
                      <Switch
                        id="push-notifications"
                        checked={settings.preferences.notifications.push}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              notifications: { ...settings.preferences.notifications, push: checked },
                            },
                          })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="likes-notifications">Like Notifications</Label>
                        <p className="text-sm text-gray-600">Get notified when someone likes your posts</p>
                      </div>
                      <Switch
                        id="likes-notifications"
                        checked={settings.preferences.notifications.likes}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              notifications: { ...settings.preferences.notifications, likes: checked },
                            },
                          })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="comments-notifications">Comment Notifications</Label>
                        <p className="text-sm text-gray-600">Get notified about comments on your posts</p>
                      </div>
                      <Switch
                        id="comments-notifications"
                        checked={settings.preferences.notifications.comments}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              notifications: { ...settings.preferences.notifications, comments: checked },
                            },
                          })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Privacy Settings */}
              {settings && (
                <Card>
                  <CardHeader>
                    <CardTitle>Privacy & Security</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="profile-visibility">Public Profile</Label>
                        <p className="text-sm text-gray-600">Make your profile visible to everyone</p>
                      </div>
                      <Switch
                        id="profile-visibility"
                        checked={settings.preferences.privacy.profileVisibility === "public"}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              privacy: {
                                ...settings.preferences.privacy,
                                profileVisibility: checked ? "public" : "private",
                              },
                            },
                          })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="location-sharing">Location Sharing</Label>
                        <p className="text-sm text-gray-600">Share your location in posts</p>
                      </div>
                      <Switch
                        id="location-sharing"
                        checked={settings.preferences.privacy.showLocation}
                        onCheckedChange={(checked) =>
                          updateSettings({
                            preferences: {
                              ...settings.preferences,
                              privacy: { ...settings.preferences.privacy, showLocation: checked },
                            },
                          })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Language & Region */}
              {settings && (
                <Card>
                  <CardHeader>
                    <CardTitle>Language & Region</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="primary-language">Primary Language</Label>
                      <Select
                        value={settings.preferences.language}
                        onValueChange={(value) =>
                          updateSettings({
                            preferences: { ...settings.preferences, language: value },
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Hindi">हिंदी (Hindi)</SelectItem>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Marathi">मराठी (Marathi)</SelectItem>
                          <SelectItem value="Tamil">தமிழ் (Tamil)</SelectItem>
                          <SelectItem value="Bengali">বাংলা (Bengali)</SelectItem>
                          <SelectItem value="Gujarati">ગુજરાતી (Gujarati)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="region">State/Region</Label>
                      <Select
                        value={settings.location.state}
                        onValueChange={(value) =>
                          updateSettings({
                            location: { ...settings.location, state: value },
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                          <SelectItem value="Delhi">Delhi</SelectItem>
                          <SelectItem value="Karnataka">Karnataka</SelectItem>
                          <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                          <SelectItem value="West Bengal">West Bengal</SelectItem>
                          <SelectItem value="Gujarat">Gujarat</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Appearance Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>Appearance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">Theme customization coming soon...</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
