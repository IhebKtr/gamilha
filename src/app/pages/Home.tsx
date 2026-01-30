import { Calendar, Clock, MapPin, TrendingUp } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

interface Match {
  id: string;
  team1: string;
  team2: string;
  team1Logo: string;
  team2Logo: string;
  game: string;
  time: string;
  status: "live" | "upcoming";
  viewers?: number;
}

interface Tournament {
  id: string;
  name: string;
  game: string;
  prize: string;
  date: string;
  location: string;
  image: string;
}

const featuredMatches: Match[] = [
  {
    id: "1",
    team1: "Team Liquid",
    team2: "G2 Esports",
    team1Logo: "🌊",
    team2Logo: "⚔️",
    game: "CS2",
    time: "LIVE",
    status: "live",
    viewers: 125000,
  },
  {
    id: "2",
    team1: "FaZe Clan",
    team2: "Cloud9",
    team1Logo: "🔥",
    team2Logo: "☁️",
    game: "Valorant",
    time: "2:00 PM EST",
    status: "upcoming",
  },
  {
    id: "3",
    team1: "T1",
    team2: "Gen.G",
    team1Logo: "⭐",
    team2Logo: "⚡",
    game: "League of Legends",
    time: "4:30 PM EST",
    status: "upcoming",
  },
];

const upcomingTournaments: Tournament[] = [
  {
    id: "1",
    name: "CS2 Major Championship",
    game: "Counter-Strike 2",
    prize: "$1,000,000",
    date: "Feb 15-25, 2026",
    location: "Stockholm, Sweden",
    image: "https://images.unsplash.com/photo-1759701546851-1d903ac1a2e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwZ2FtaW5nJTIwdG91cm5hbWVudHxlbnwxfHx8fDE3NjkzMjE2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "2",
    name: "Valorant Champions Tour",
    game: "Valorant",
    prize: "$500,000",
    date: "Mar 1-10, 2026",
    location: "Los Angeles, USA",
    image: "https://images.unsplash.com/photo-1759701547508-b1d281ee3bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjB0ZWFtJTIwY29tcGV0aXRpb258ZW58MXx8fHwxNzY5MzY5ODQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "3",
    name: "League of Legends Worlds",
    game: "League of Legends",
    prize: "$2,000,000",
    date: "Apr 20-May 5, 2026",
    location: "Seoul, South Korea",
    image: "https://images.unsplash.com/photo-1759701547467-a54a5e86a4f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwYXJlbmElMjBzdGFkaXVtfGVufDF8fHx8MTc2OTM0MTcxNnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-96 rounded-2xl overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1759701546851-1d903ac1a2e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwZ2FtaW5nJTIwdG91cm5hbWVudHxlbnwxfHx8fDE3NjkzMjE2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Esports Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Welcome to the Future of <br />
            <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              Competitive Gaming
            </span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Watch live matches, follow your favorite teams, and stay updated with the latest tournaments
          </p>
        </div>
      </section>

      {/* Featured Matches */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-violet-500" />
            Featured Matches
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredMatches.map((match) => (
            <Card key={match.id} className="bg-slate-900 border-slate-800 p-6 hover:border-violet-500 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-400 text-sm">{match.game}</span>
                {match.status === "live" ? (
                  <Badge className="bg-red-500 text-white">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                    LIVE
                  </Badge>
                ) : (
                  <Badge className="bg-slate-800 text-slate-300">Upcoming</Badge>
                )}
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex-1 text-center">
                  <div className="text-4xl mb-2">{match.team1Logo}</div>
                  <p className="text-white font-medium">{match.team1}</p>
                </div>
                
                <div className="px-4 text-slate-500 font-bold">VS</div>
                
                <div className="flex-1 text-center">
                  <div className="text-4xl mb-2">{match.team2Logo}</div>
                  <p className="text-white font-medium">{match.team2}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm text-slate-400 pt-4 border-t border-slate-800">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {match.time}
                </span>
                {match.viewers && (
                  <span>{match.viewers.toLocaleString()} viewers</span>
                )}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Upcoming Tournaments */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            <Calendar className="h-6 w-6 text-violet-500" />
            Upcoming Tournaments
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingTournaments.map((tournament) => (
            <Card key={tournament.id} className="bg-slate-900 border-slate-800 overflow-hidden hover:border-violet-500 transition-colors">
              <div className="relative h-48">
                <ImageWithFallback
                  src={tournament.image}
                  alt={tournament.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{tournament.name}</h3>
                <p className="text-violet-400 text-sm mb-4">{tournament.game}</p>
                
                <div className="space-y-2 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="text-green-500 font-bold">{tournament.prize}</span>
                    <span>Prize Pool</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {tournament.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {tournament.location}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
