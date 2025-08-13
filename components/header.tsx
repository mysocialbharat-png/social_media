"use client"

import { useAuth } from "./auth-context"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Users, Home, Bell, Award, Menu } from "lucide-react"
import { useState } from "react"

export function Header() {
  const { user, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  if (!user) return null

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-2 sm:px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-6">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden p-1 h-8 w-8">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <div className="flex flex-col h-full">
                  <div className="p-4 border-b">
                    <h2 className="text-lg font-bold text-orange-600">भारत Social</h2>
                    <p className="text-sm text-gray-600 mt-1">Welcome, {user.name}</p>
                  </div>
                  <nav className="flex-1 p-4">
                    <div className="space-y-2">
                      <Link href="/feed" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                          <Home className="h-5 w-5" />
                          Feed
                        </Button>
                      </Link>
                      <Link href="/communities" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                          <Users className="h-5 w-5" />
                          Communities
                        </Button>
                      </Link>
                      <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                          <Avatar className="h-5 w-5">
                            <AvatarFallback className="bg-orange-100 text-orange-600 text-xs">
                              {user.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          Profile
                        </Button>
                      </Link>
                      <Link href="/settings" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start gap-3 h-12">
                          Settings
                        </Button>
                      </Link>
                    </div>
                  </nav>
                  <div className="p-4 border-t">
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-red-600 h-12"
                      onClick={() => {
                        logout()
                        setMobileMenuOpen(false)
                      }}
                    >
                      Sign Out
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <Link href="/feed">
              <h1 className="text-base sm:text-lg md:text-xl font-bold text-orange-600 cursor-pointer">भारत Social</h1>
            </Link>

            <nav className="hidden md:flex items-center space-x-4">
              <Link href="/feed">
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  Feed
                </Button>
              </Link>
              <Link href="/communities">
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Communities
                </Button>
              </Link>
            </nav>
          </div>

          <div className="flex items-center space-x-0.5 sm:space-x-1 md:space-x-2">
            {/* Notifications dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative p-1.5 sm:p-2 h-8 w-8 sm:h-9 sm:w-9">
                  <Bell className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <Badge className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 p-0 text-[10px] sm:text-xs bg-red-500 flex items-center justify-center">
                    3
                  </Badge>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 sm:w-72 md:w-80" align="end">
                <div className="p-3 border-b">
                  <h3 className="font-semibold text-sm">Notifications</h3>
                </div>
                <div className="max-h-80 sm:max-h-96 overflow-y-auto">
                  <DropdownMenuItem className="cursor-pointer p-3 flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">Priya Sharma liked your post</p>
                      <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer p-3 flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">New comment on your post about technology</p>
                      <p className="text-xs text-gray-500 mt-1">5 minutes ago</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer p-3 flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">Rajesh Kumar started following you</p>
                      <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                    </div>
                  </DropdownMenuItem>
                </div>
                <div className="p-3 border-t">
                  <Button variant="ghost" size="sm" className="w-full text-center text-blue-600">
                    View all notifications
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Achievements dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative p-1.5 sm:p-2 h-8 w-8 sm:h-9 sm:w-9">
                  <Award className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <Badge className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 p-0 text-[10px] sm:text-xs bg-yellow-500 flex items-center justify-center">
                    1
                  </Badge>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 sm:w-64 md:w-72" align="end">
                <div className="p-3 border-b">
                  <h3 className="font-semibold text-sm">Recent Achievements</h3>
                </div>
                <div className="max-h-64 sm:max-h-80 overflow-y-auto">
                  <DropdownMenuItem className="cursor-pointer p-3 flex items-center gap-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                      🏆
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">First Post</p>
                      <p className="text-xs text-gray-500 truncate">Share your first post</p>
                    </div>
                    <Badge variant="secondary" className="text-xs flex-shrink-0">
                      New!
                    </Badge>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer p-3 flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      💬
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">Community Builder</p>
                      <p className="text-xs text-gray-500 truncate">Join 3 communities</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer p-3 flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      🔥
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">7 Day Streak</p>
                      <p className="text-xs text-gray-500 truncate">Daily activity streak</p>
                    </div>
                  </DropdownMenuItem>
                </div>
                <div className="p-3 border-t">
                  <Button variant="ghost" size="sm" className="w-full text-center text-blue-600">
                    View all achievements
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <span className="text-xs sm:text-sm text-gray-600 hidden xl:block">Welcome, {user.name}</span>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-7 w-7 sm:h-8 sm:w-8 rounded-full p-0">
                  <Avatar className="h-7 w-7 sm:h-8 sm:w-8">
                    <AvatarFallback className="bg-orange-100 text-orange-600 text-xs sm:text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-44 sm:w-48 md:w-56" align="end">
                <div className="md:hidden px-3 py-2 border-b">
                  <p className="text-sm font-medium truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                <Link href="/profile">
                  <DropdownMenuItem className="cursor-pointer md:hidden">Profile</DropdownMenuItem>
                </Link>
                <Link href="/settings">
                  <DropdownMenuItem className="cursor-pointer md:hidden">Settings</DropdownMenuItem>
                </Link>
                <div className="hidden md:block">
                  <Link href="/profile">
                    <DropdownMenuItem className="cursor-pointer">Profile</DropdownMenuItem>
                  </Link>
                  <Link href="/settings">
                    <DropdownMenuItem className="cursor-pointer">Settings</DropdownMenuItem>
                  </Link>
                </div>
                <DropdownMenuItem className="cursor-pointer text-red-600" onClick={logout}>
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}
