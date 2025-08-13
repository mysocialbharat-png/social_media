"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users, Clock } from "lucide-react"
import { useAuth } from "./auth-context"

interface LocalEvent {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  city: string
  attendees: number
  category: "political" | "cultural" | "tech" | "social" | "educational"
  isAttending: boolean
}

export function LocalEvents() {
  const [events, setEvents] = useState<LocalEvent[]>([])
  const { user } = useAuth()

  useEffect(() => {
    // TODO: Replace with actual API call based on user's city
    const mockEvents: LocalEvent[] = [
      {
        id: "1",
        title: "Digital India Town Hall",
        description: "Community discussion on digital initiatives",
        date: "2024-01-15",
        time: "18:00",
        location: "Community Center",
        city: user?.city || "Mumbai",
        attendees: 45,
        category: "political",
        isAttending: false,
      },
      {
        id: "2",
        title: "स्थानीय उत्सव मेला",
        description: "Traditional festival celebration",
        date: "2024-01-18",
        time: "16:00",
        location: "City Park",
        city: user?.city || "Mumbai",
        attendees: 120,
        category: "cultural",
        isAttending: true,
      },
      {
        id: "3",
        title: "Startup Networking Meet",
        description: "Connect with local entrepreneurs",
        date: "2024-01-20",
        time: "19:00",
        location: "Tech Hub",
        city: user?.city || "Mumbai",
        attendees: 78,
        category: "tech",
        isAttending: false,
      },
    ]

    setEvents(mockEvents)
  }, [user])

  const handleAttendance = (eventId: string) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId
          ? {
              ...event,
              isAttending: !event.isAttending,
              attendees: event.isAttending ? event.attendees - 1 : event.attendees + 1,
            }
          : event,
      ),
    )
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      political: "bg-red-100 text-red-700",
      cultural: "bg-purple-100 text-purple-700",
      tech: "bg-blue-100 text-blue-700",
      social: "bg-green-100 text-green-700",
      educational: "bg-yellow-100 text-yellow-700",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-700"
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-IN", { month: "short", day: "numeric" })
  }

  return (
    <div className="p-6">
      <div className="pb-3">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Calendar className="h-5 w-5 text-orange-600" />
          Local Events in {user?.city}
        </h3>
      </div>
      <div className="pt-0">
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="border rounded-lg p-3 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm mb-1 break-words">{event.title}</h4>
                  <p className="text-xs text-gray-600 mb-2 break-words">{event.description}</p>
                </div>
                <Badge className={`text-xs flex-shrink-0 ml-2 ${getCategoryColor(event.category)}`}>
                  {event.category}
                </Badge>
              </div>

              <div className="space-y-1 mb-3">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar className="h-3 w-3 flex-shrink-0" />
                  <span>{formatDate(event.date)}</span>
                  <Clock className="h-3 w-3 ml-2 flex-shrink-0" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <MapPin className="h-3 w-3 flex-shrink-0" />
                  <span className="break-words">{event.location}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Users className="h-3 w-3 flex-shrink-0" />
                  <span>{event.attendees} attending</span>
                </div>
              </div>

              <Button
                size="sm"
                variant={event.isAttending ? "default" : "outline"}
                onClick={() => handleAttendance(event.id)}
                className="w-full h-7 text-xs"
              >
                {event.isAttending ? "Attending" : "Attend"}
              </Button>
            </div>
          ))}
        </div>

        <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
          View All Events
        </Button>
      </div>
    </div>
  )
}
