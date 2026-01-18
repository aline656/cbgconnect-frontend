import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { 
  Users, 
  FileText, 
  Calendar, 
  Bell, 
  TrendingUp,
  Clock,
  DollarSign,
  Shield,
  Search,
  Filter,
  Download,
  Printer,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
  UserPlus,
  BarChart3,
  Archive,
  Database,
  Eye,
  Edit,
  Trash2,
  ArrowRight
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

import { api } from "@/lib/api"

// Mock data for school secretary
const mockSecretaryData = {
  user: {
    name: "Linda Rodriguez",
    role: "School Secretary",
    department: "Administration",
    avatar: "LR"
  },
  todayStats: {
    totalStudents: 1250,
    presentToday: 1185,
    absentToday: 65,
    feePayments: 42,
    pendingForms: 18,
    newAdmissions: 5
  },
  pendingTasks: [
    { id: 1, title: "Process Enrollment Forms", priority: "high", due: "Today", category: "Admissions" },
    { id: 2, title: "Verify Fee Payments", priority: "medium", due: "Today", category: "Finance" },
    { id: 3, title: "Update Student Records", priority: "medium", due: "Tomorrow", category: "Records" },
    { id: 4, title: "Schedule Parent Meetings", priority: "low", due: "This Week", category: "Scheduling" },
    { id: 5, title: "Prepare Monthly Report", priority: "high", due: "Friday", category: "Reporting" }
  ],
  recentActivities: [
    { action: "Processed enrollment form", student: "Alex Chen", time: "10 min ago", status: "completed" },
    { action: "Updated attendance", count: "15 students", time: "30 min ago", status: "completed" },
    { action: "Received fee payment", amount: "$1,250", time: "1 hour ago", status: "completed" },
    { action: "Sent reminder emails", count: "45 parents", time: "2 hours ago", status: "in-progress" },
    { action: "Approved leave request", teacher: "Mr. Wilson", time: "3 hours ago", status: "completed" }
  ],
  upcomingEvents: [
    { title: "Staff Meeting", date: "Tomorrow", time: "10:00 AM", location: "Conference Room", type: "meeting" },
    { title: "Fee Due Date", date: "Oct 25", time: "All day", location: "-", type: "deadline" },
    { title: "Parent-Teacher Conferences", date: "Oct 28-29", time: "9:00 AM - 4:00 PM", location: "School Hall", type: "event" },
    { title: "Report Card Distribution", date: "Nov 5", time: "All day", location: "Online", type: "deadline" }
  ],
  quickActions: [
    { title: "New Student Registration", icon: UserPlus, color: "bg-blue-100 text-blue-600", path: "/secretary/students/new" },
    { title: "Fee Collection", icon: DollarSign, color: "bg-green-100 text-green-600", path: "/secretary/finance" },
    { title: "Attendance Update", icon: CheckCircle, color: "bg-purple-100 text-purple-600", path: "/secretary/attendance" },
    { title: "Generate Reports", icon: FileText, color: "bg-amber-100 text-amber-600", path: "/secretary/reports" }
  ]
}

const SecretaryDashboard = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState("")
  const [secretaryData, setSecretaryData] = useState(mockSecretaryData)

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const r = await api.get("/secretary/me/dashboard")
        if (r.data) {
          setSecretaryData((prev) => ({
            ...prev,
            ...r.data,
            quickActions: prev.quickActions,
          }))
        }
      } catch (_e) {
        // Keep fallback mock data
      }
    }

    loadDashboard()
  }, [])

  const handleTaskComplete = (taskId: number) => {
    toast.success("Task marked as completed!")
    // In real app, update task status
  }

  const handleQuickAction = (path: string) => {
    navigate(path)
    toast.info(`Navigating to ${path.split('/').pop()}`)
  }

  const handleStudentSearch = () => {
    if (searchQuery) {
      toast.info(`Searching for: ${searchQuery}`)
      // In real app, implement search
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-700"
      case "medium": return "bg-amber-100 text-amber-700"
      case "low": return "bg-blue-100 text-blue-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Shield className="h-5 w-5" />
                <Badge className="bg-white/20 hover:bg-white/30">Secretary Portal</Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">Welcome back, {secretaryData.user.name}</h1>
              <p className="text-blue-100 mt-2">Manage school administration and student records</p>
            </div>
            <div className="flex items-center gap-4">
              <Button 
                variant="secondary" 
                onClick={() => navigate('/secretary/profile')}
                className="bg-white/10 hover:bg-white/20 border-white/20"
              >
                My Profile
              </Button>
              <Button 
                onClick={() => navigate('/secretary/settings')}
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search students, parents, or records..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleStudentSearch()}
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setSearchQuery("")}>
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button onClick={handleStudentSearch}>
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Stats & Quick Actions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Stats */}
            <Card className="border-gray-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Today's Overview
                </CardTitle>
                <CardDescription>
                  Real-time school administration statistics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 rounded-xl bg-blue-50 border border-blue-200">
                    <div className="text-2xl font-bold text-blue-600">{secretaryData.todayStats.totalStudents}</div>
                    <p className="text-sm text-gray-600">Total Students</p>
                    <div className="mt-2 flex justify-center gap-2 text-xs">
                      <span className="text-green-600">{secretaryData.todayStats.presentToday} present</span>
                      <span className="text-red-600">{secretaryData.todayStats.absentToday} absent</span>
                    </div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-green-50 border border-green-200">
                    <div className="text-2xl font-bold text-green-600">{secretaryData.todayStats.feePayments}</div>
                    <p className="text-sm text-gray-600">Fee Payments Today</p>
                    <div className="mt-2 text-xs text-gray-500">Last hour: 5 payments</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-purple-50 border border-purple-200">
                    <div className="text-2xl font-bold text-purple-600">{secretaryData.todayStats.pendingForms}</div>
                    <p className="text-sm text-gray-600">Pending Forms</p>
                    <div className="mt-2 text-xs text-gray-500">Require processing</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-amber-50 border border-amber-200">
                    <div className="text-2xl font-bold text-amber-600">{secretaryData.todayStats.newAdmissions}</div>
                    <p className="text-sm text-gray-600">New Admissions</p>
                    <div className="mt-2 text-xs text-gray-500">Awaiting approval</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-cyan-50 border border-cyan-200">
                    <div className="text-2xl font-bold text-cyan-600">98%</div>
                    <p className="text-sm text-gray-600">Attendance Rate</p>
                    <Progress value={98} className="h-2 mt-2" />
                  </div>
                  <div className="text-center p-4 rounded-xl bg-red-50 border border-red-200">
                    <div className="text-2xl font-bold text-red-600">3</div>
                    <p className="text-sm text-gray-600">Urgent Tasks</p>
                    <div className="mt-2 text-xs text-gray-500">Require immediate attention</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-gray-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
                <CardDescription>
                  Frequent administrative tasks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {secretaryData.quickActions.map((action, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Card 
                        className="border-gray-200 hover:border-blue-300 cursor-pointer h-full"
                        onClick={() => handleQuickAction(action.path)}
                      >
                        <CardContent className="p-6 text-center">
                          <div className={`p-3 rounded-full ${action.color} w-fit mx-auto mb-4`}>
                            <action.icon className="h-6 w-6" />
                          </div>
                          <h3 className="font-semibold text-gray-900">{action.title}</h3>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pending Tasks */}
            <Card className="border-gray-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Pending Tasks
                  <Badge className="bg-red-100 text-red-700">
                    {secretaryData.pendingTasks.filter(t => t.priority === "high").length} Urgent
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Tasks requiring your attention
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {secretaryData.pendingTasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-blue-300">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${getPriorityColor(task.priority)}`}>
                          <AlertCircle className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{task.title}</h4>
                          <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                            <Badge variant="outline">{task.category}</Badge>
                            <span>Due: {task.due}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" onClick={() => navigate(`/secretary/task/${task.id}`)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Button size="sm" onClick={() => handleTaskComplete(task.id)}>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Complete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" onClick={() => navigate('/secretary/tasks')}>
                  View All Tasks
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* Right Column - Recent Activities & Events */}
          <div className="space-y-8">
            {/* User Profile Card */}
            <Card className="border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-16 w-16 border-2 border-blue-200">
                    <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
                      {secretaryData.user.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-gray-900">{secretaryData.user.name}</h3>
                    <p className="text-gray-600">{secretaryData.user.role}</p>
                    <p className="text-sm text-gray-500">{secretaryData.user.department}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Tasks Completed Today</span>
                    <span className="font-medium">24</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Forms Processed</span>
                    <span className="font-medium">38</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Active Hours</span>
                    <span className="font-medium">6.5 hrs</span>
                  </div>
                </div>
                <Separator className="my-6" />
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => navigate('/secretary/profile')}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Printer className="h-4 w-4 mr-2" />
                    Print Summary
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card className="border-gray-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {secretaryData.recentActivities.map((activity, index) => (
                    <div key={index} className="p-3 rounded-lg border border-gray-200">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-full ${
                          activity.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                          {activity.status === 'completed' ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{activity.action}</p>
                          {activity.student && (
                            <p className="text-sm text-gray-600">Student: {activity.student}</p>
                          )}
                          {activity.amount && (
                            <p className="text-sm text-gray-600">Amount: {activity.amount}</p>
                          )}
                          {activity.count && (
                            <p className="text-sm text-gray-600">Count: {activity.count}</p>
                          )}
                          {activity.teacher && (
                            <p className="text-sm text-gray-600">Teacher: {activity.teacher}</p>
                          )}
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                        </div>
                        <Badge className={
                          activity.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }>
                          {activity.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="border-gray-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {secretaryData.upcomingEvents.map((event, index) => (
                    <div key={index} className="p-3 rounded-lg border border-gray-200">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-full ${
                          event.type === 'meeting' ? 'bg-blue-100 text-blue-600' :
                          event.type === 'deadline' ? 'bg-red-100 text-red-600' :
                          'bg-green-100 text-green-600'
                        }`}>
                          <Calendar className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{event.title}</h4>
                          <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                            <span>{event.date}</span>
                            <span>•</span>
                            <span>{event.time}</span>
                          </div>
                          {event.location !== '-' && (
                            <p className="text-sm text-gray-500 mt-1">Location: {event.location}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" onClick={() => navigate('/secretary/calendar')}>
                  <Calendar className="h-4 w-4 mr-2" />
                  View Full Calendar
                </Button>
              </CardFooter>
            </Card>

            {/* Quick Contact */}
            <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Contact</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-white">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Bulk Email
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-white">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Parents List
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-white">
                    <Download className="h-4 w-4 mr-2" />
                    Export Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SecretaryDashboard