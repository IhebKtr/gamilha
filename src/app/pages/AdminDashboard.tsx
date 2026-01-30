import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/app/components/ui/card";
import { Users, Trophy, Video, DollarSign, TrendingUp, Activity, UserPlus, Eye } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Mock data
const statsData = {
  users: 5600,
  activeTournaments: 168,
  liveStreams: 34,
  revenue: 56000,
};

const userGrowthData = [
  { month: "Jan", users: 1200 },
  { month: "Fév", users: 1900 },
  { month: "Mar", users: 2400 },
  { month: "Avr", users: 3200 },
  { month: "Mai", users: 4100 },
  { month: "Jun", users: 5600 },
];

const revenueData = [
  { month: "Jan", revenue: 12400 },
  { month: "Fév", revenue: 19800 },
  { month: "Mar", revenue: 24200 },
  { month: "Avr", revenue: 32100 },
  { month: "Mai", revenue: 41500 },
  { month: "Jun", revenue: 56000 },
];

const tournamentsData = [
  { name: "Valorant", count: 45 },
  { name: "League of Legends", count: 38 },
  { name: "CS2", count: 32 },
  { name: "Fortnite", count: 28 },
  { name: "Dota 2", count: 25 },
];

const subscriptionData = [
  { name: "Free", value: 3200, color: "#64748b" },
  { name: "Pro", value: 1800, color: "#8b5cf6" },
  { name: "Elite", value: 600, color: "#ec4899" },
];

const recentActivities = [
  { id: 1, type: "tournament", message: 'Nouveau tournoi "Valorant Masters" créé', time: "Il y a 5 min" },
  { id: 2, type: "user", message: "12 nouveaux utilisateurs inscrits", time: "Il y a 15 min" },
  { id: 3, type: "stream", message: 'Stream "Pro League Finals" a atteint 10K viewers', time: "Il y a 1 h" },
  { id: 4, type: "payment", message: "45 nouveaux abonnements Pro", time: "Il y a 2 h" },
  { id: 5, type: "team", message: 'Équipe "Dragon Slayers" a rejoint la plateforme', time: "Il y a 3 h" },
];

export function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 p-4">
      <div className="container mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-white mb-1">Dashboard Administrateur</h1>
          <p className="text-slate-400">Vue d'ensemble de la plateforme</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
            <CardHeader className="flex justify-between items-center">
              <CardTitle className="text-sm text-slate-400">Utilisateurs</CardTitle>
              <Users className="w-5 h-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{statsData.users.toLocaleString()}</div>
              <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" /> +20% ce mois
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
            <CardHeader className="flex justify-between items-center">
              <CardTitle className="text-sm text-slate-400">Tournois Actifs</CardTitle>
              <Trophy className="w-5 h-5 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{statsData.activeTournaments}</div>
              <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" /> +12 nouveaux
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
            <CardHeader className="flex justify-between items-center">
              <CardTitle className="text-sm text-slate-400">Streams en direct</CardTitle>
              <Video className="w-5 h-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{statsData.liveStreams}</div>
              <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                <Eye className="w-3 h-3" /> 48.2K viewers
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
            <CardHeader className="flex justify-between items-center">
              <CardTitle className="text-sm text-slate-400">Revenus Mensuels</CardTitle>
              <DollarSign className="w-5 h-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{statsData.revenue.toLocaleString()}€</div>
              <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" /> +34% ce mois
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Croissance utilisateurs */}
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Croissance Utilisateurs</CardTitle>
              <CardDescription>Sur les 6 derniers mois</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderRadius: "6px" }} labelStyle={{ color: "#e2e8f0" }} />
                  <Line type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Revenus */}
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Revenus Mensuels</CardTitle>
              <CardDescription>Évolution des revenus</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderRadius: "6px" }} labelStyle={{ color: "#e2e8f0" }} />
                  <Bar dataKey="revenue" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Tournois et Abonnements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Tournois par Jeu</CardTitle>
              <CardDescription>Distribution des tournois actifs</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart layout="horizontal" data={tournamentsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" stroke="#94a3b8" />
                  <YAxis type="category" dataKey="name" stroke="#94a3b8" width={120} />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderRadius: "6px" }} labelStyle={{ color: "#e2e8f0" }} />
                  <Bar dataKey="count" fill="#ec4899" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Répartition des Abonnements</CardTitle>
              <CardDescription>Free / Pro / Elite</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={subscriptionData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`}>
                    {subscriptionData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderRadius: "6px" }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Activité récente */}
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" /> Activité Récente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex items-start gap-4 p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-purple-500/50 transition-colors">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-purple-500/20">
                  {act.type === "tournament" && <Trophy className="w-5 h-5 text-yellow-400" />}
                  {act.type === "user" && <UserPlus className="w-5 h-5 text-green-400" />}
                  {act.type === "stream" && <Video className="w-5 h-5 text-red-400" />}
                  {act.type === "payment" && <DollarSign className="w-5 h-5 text-green-400" />}
                  {act.type === "team" && <Users className="w-5 h-5 text-blue-400" />}
                </div>
                <div>
                  <p className="text-white">{act.message}</p>
                  <p className="text-xs text-slate-400">{act.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
