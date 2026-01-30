import { Trophy, Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

interface Tournament {
  id: string;
  name: string;
  game: string;
  status: "upcoming" | "ongoing" | "completed";
  prize: string;
  date: string;
  location: string;
  teams: number;
  image: string;
}

interface BracketMatch {
  id: string;
  round: string;
  team1: string;
  team2: string;
  score1?: number;
  score2?: number;
  winner?: string;
}

const tournaments: Tournament[] = [
  {
    id: "1",
    name: "CS2 Major Championship",
    game: "Counter-Strike 2",
    status: "ongoing",
    prize: "$1,000,000",
    date: "Feb 15-25, 2026",
    location: "Stockholm, Sweden",
    teams: 24,
    image: "https://images.unsplash.com/photo-1759701546851-1d903ac1a2e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwZ2FtaW5nJTIwdG91cm5hbWVudHxlbnwxfHx8fDE3NjkzMjE2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "2",
    name: "Valorant Champions Tour",
    game: "Valorant",
    status: "upcoming",
    prize: "$500,000",
    date: "Mar 1-10, 2026",
    location: "Los Angeles, USA",
    teams: 16,
    image: "https://images.unsplash.com/photo-1759701547508-b1d281ee3bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjB0ZWFtJTIwY29tcGV0aXRpb258ZW58MXx8fHwxNzY5MzY5ODQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "3",
    name: "League of Legends Worlds",
    game: "League of Legends",
    status: "upcoming",
    prize: "$2,000,000",
    date: "Apr 20-May 5, 2026",
    location: "Seoul, South Korea",
    teams: 22,
    image: "https://images.unsplash.com/photo-1759701547467-a54a5e86a4f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwYXJlbmElMjBzdGFkaXVtfGVufDF8fHx8MTc2OTM0MTcxNnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "4",
    name: "Dota 2 International",
    game: "Dota 2",
    status: "upcoming",
    prize: "$3,000,000",
    date: "May 15-30, 2026",
    location: "Shanghai, China",
    teams: 18,
    image: "https://images.unsplash.com/photo-1759701546851-1d903ac1a2e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwZ2FtaW5nJTIwdG91cm5hbWVudHxlbnwxfHx8fDE3NjkzMjE2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "5",
    name: "Rainbow Six Invitational",
    game: "Rainbow Six Siege",
    status: "completed",
    prize: "$800,000",
    date: "Jan 5-15, 2026",
    location: "Montreal, Canada",
    teams: 20,
    image: "https://images.unsplash.com/photo-1759701547508-b1d281ee3bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjB0ZWFtJTIwY29tcGV0aXRpb258ZW58MXx8fHwxNzY5MzY5ODQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "6",
    name: "Overwatch League Finals",
    game: "Overwatch 2",
    status: "completed",
    prize: "$1,500,000",
    date: "Dec 10-20, 2025",
    location: "Dallas, USA",
    teams: 12,
    image: "https://images.unsplash.com/photo-1759701547467-a54a5e86a4f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwYXJlbmElMjBzdGFkaXVtfGVufDF8fHx8MTc2OTM0MTcxNnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const bracketMatches: BracketMatch[] = [
  // Quarter Finals
  { id: "qf1", round: "Quarter Finals", team1: "Team Liquid", team2: "FaZe Clan", score1: 2, score2: 1, winner: "Team Liquid" },
  { id: "qf2", round: "Quarter Finals", team1: "G2 Esports", team2: "Cloud9", score1: 2, score2: 0, winner: "G2 Esports" },
  { id: "qf3", round: "Quarter Finals", team1: "Navi", team2: "Vitality", score1: 1, score2: 2, winner: "Vitality" },
  { id: "qf4", round: "Quarter Finals", team1: "Fnatic", team2: "Astralis", score1: 2, score2: 1, winner: "Fnatic" },
  
  // Semi Finals
  { id: "sf1", round: "Semi Finals", team1: "Team Liquid", team2: "G2 Esports" },
  { id: "sf2", round: "Semi Finals", team1: "Vitality", team2: "Fnatic" },
  
  // Finals
  { id: "f1", round: "Finals", team1: "TBD", team2: "TBD" },
];

function getStatusColor(status: string) {
  switch (status) {
    case "ongoing":
      return "bg-green-500";
    case "upcoming":
      return "bg-blue-500";
    case "completed":
      return "bg-slate-500";
    default:
      return "bg-slate-500";
  }
}

export function Tournaments() {
  const ongoingTournaments = tournaments.filter(t => t.status === "ongoing");
  const upcomingTournaments = tournaments.filter(t => t.status === "upcoming");
  const completedTournaments = tournaments.filter(t => t.status === "completed");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Trophy className="h-8 w-8 text-violet-500" />
          Tournaments
        </h1>
        <p className="text-slate-400">Follow the biggest esports competitions worldwide</p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-slate-900 border border-slate-800">
          <TabsTrigger value="all">All Tournaments</TabsTrigger>
          <TabsTrigger value="brackets">Tournament Brackets</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          {/* Ongoing Tournaments */}
          {ongoingTournaments.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Ongoing</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ongoingTournaments.map((tournament) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Tournaments */}
          {upcomingTournaments.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Upcoming</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingTournaments.map((tournament) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </div>
          )}

          {/* Completed Tournaments */}
          {completedTournaments.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Past Tournaments</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedTournaments.map((tournament) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="brackets" className="mt-6">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-6">CS2 Major Championship - Bracket</h2>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Quarter Finals */}
              <div>
                <h3 className="text-lg font-bold text-violet-400 mb-4">Quarter Finals</h3>
                <div className="space-y-4">
                  {bracketMatches.filter(m => m.round === "Quarter Finals").map((match) => (
                    <BracketMatchCard key={match.id} match={match} />
                  ))}
                </div>
              </div>

              {/* Semi Finals */}
              <div>
                <h3 className="text-lg font-bold text-violet-400 mb-4">Semi Finals</h3>
                <div className="space-y-4 mt-16">
                  {bracketMatches.filter(m => m.round === "Semi Finals").map((match) => (
                    <BracketMatchCard key={match.id} match={match} />
                  ))}
                </div>
              </div>

              {/* Finals */}
              <div>
                <h3 className="text-lg font-bold text-violet-400 mb-4">Finals</h3>
                <div className="mt-24">
                  {bracketMatches.filter(m => m.round === "Finals").map((match) => (
                    <BracketMatchCard key={match.id} match={match} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TournamentCard({ tournament }: { tournament: Tournament }) {
  return (
    <Card className="bg-slate-900 border-slate-800 overflow-hidden hover:border-violet-500 transition-colors cursor-pointer">
      <div className="relative h-48">
        <ImageWithFallback
          src={tournament.image}
          alt={tournament.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
        <Badge className={`absolute top-4 right-4 ${getStatusColor(tournament.status)}`}>
          {tournament.status}
        </Badge>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{tournament.name}</h3>
        <p className="text-violet-400 text-sm mb-4">{tournament.game}</p>

        <div className="space-y-2 text-sm text-slate-400">
          <div className="flex items-center justify-between">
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
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            {tournament.teams} Teams
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-800">
          <button className="flex items-center justify-center gap-2 w-full text-violet-400 hover:text-violet-300 transition-colors">
            View Details
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Card>
  );
}

function BracketMatchCard({ match }: { match: BracketMatch }) {
  const isCompleted = match.score1 !== undefined && match.score2 !== undefined;
  
  return (
    <Card className="bg-slate-800 border-slate-700 p-4">
      <div className="space-y-2">
        <div className={`flex items-center justify-between p-2 rounded ${match.winner === match.team1 ? 'bg-violet-500/20 border border-violet-500' : 'bg-slate-900'}`}>
          <span className="text-white">{match.team1}</span>
          {isCompleted && <span className="text-white font-bold">{match.score1}</span>}
        </div>
        <div className={`flex items-center justify-between p-2 rounded ${match.winner === match.team2 ? 'bg-violet-500/20 border border-violet-500' : 'bg-slate-900'}`}>
          <span className="text-white">{match.team2}</span>
          {isCompleted && <span className="text-white font-bold">{match.score2}</span>}
        </div>
      </div>
    </Card>
  );
}
