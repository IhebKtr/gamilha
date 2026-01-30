import { Users, Trophy, MapPin, TrendingUp, Star } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";

interface Player {
  id: string;
  name: string;
  role: string;
  nationality: string;
}

interface Team {
  id: string;
  name: string;
  logo: string;
  game: string;
  region: string;
  ranking: number;
  wins: number;
  losses: number;
  winRate: string;
  achievements: string[];
  players: Player[];
}

const teams: Team[] = [
  {
    id: "1",
    name: "Team Liquid",
    logo: "🌊",
    game: "CS2",
    region: "North America",
    ranking: 1,
    wins: 45,
    losses: 12,
    winRate: "78.9%",
    achievements: ["Major Champion 2025", "ESL Pro League Winner", "Blast Premier Champion"],
    players: [
      { id: "1", name: "Twistzz", role: "Rifler", nationality: "🇨🇦 Canada" },
      { id: "2", name: "NAF", role: "Lurker", nationality: "🇨🇦 Canada" },
      { id: "3", name: "cadiaN", role: "IGL/AWPer", nationality: "🇩🇰 Denmark" },
      { id: "4", name: "YEKINDAR", role: "Entry Fragger", nationality: "🇱🇻 Latvia" },
      { id: "5", name: "Rainwaker", role: "Support", nationality: "🇺🇸 USA" },
    ],
  },
  {
    id: "2",
    name: "G2 Esports",
    logo: "⚔️",
    game: "CS2",
    region: "Europe",
    ranking: 2,
    wins: 42,
    losses: 15,
    winRate: "73.7%",
    achievements: ["IEM Cologne Winner", "EPL Season 19 Champion"],
    players: [
      { id: "1", name: "NiKo", role: "Rifler", nationality: "🇧🇦 Bosnia" },
      { id: "2", name: "m0NESY", role: "AWPer", nationality: "🇷🇺 Russia" },
      { id: "3", name: "huNter-", role: "Rifler", nationality: "🇧🇦 Bosnia" },
      { id: "4", name: "HooXi", role: "IGL", nationality: "🇧🇦 Bosnia" },
      { id: "5", name: "nexa", role: "Support", nationality: "🇧🇦 Bosnia" },
    ],
  },
  {
    id: "3",
    name: "FaZe Clan",
    logo: "🔥",
    game: "Valorant",
    region: "North America",
    ranking: 3,
    wins: 38,
    losses: 18,
    winRate: "67.9%",
    achievements: ["VCT Masters Winner", "Champions Tour Finalist"],
    players: [
      { id: "1", name: "Babybay", role: "Duelist", nationality: "🇺🇸 USA" },
      { id: "2", name: "Dicey", role: "Sentinel", nationality: "🇺🇸 USA" },
      { id: "3", name: "POISED", role: "Controller", nationality: "🇺🇸 USA" },
      { id: "4", name: "Supamen", role: "Initiator", nationality: "🇺🇸 USA" },
      { id: "5", name: "flyuh", role: "IGL", nationality: "🇺🇸 USA" },
    ],
  },
  {
    id: "4",
    name: "Cloud9",
    logo: "☁️",
    game: "Valorant",
    region: "North America",
    ranking: 4,
    wins: 35,
    losses: 20,
    winRate: "63.6%",
    achievements: ["VCT NA Stage 2 Winner"],
    players: [
      { id: "1", name: "Xeppaa", role: "Flex", nationality: "🇺🇸 USA" },
      { id: "2", name: "leaf", role: "Duelist", nationality: "🇺🇸 USA" },
      { id: "3", name: "mitch", role: "Sentinel", nationality: "🇨🇦 Canada" },
      { id: "4", name: "v1c", role: "Controller", nationality: "🇺🇸 USA" },
      { id: "5", name: "vanity", role: "IGL", nationality: "🇺🇸 USA" },
    ],
  },
  {
    id: "5",
    name: "T1",
    logo: "⭐",
    game: "League of Legends",
    region: "Korea",
    ranking: 5,
    wins: 52,
    losses: 10,
    winRate: "83.9%",
    achievements: ["LCK Spring Champion", "MSI Winner", "Worlds Finalist"],
    players: [
      { id: "1", name: "Zeus", role: "Top Laner", nationality: "🇰🇷 Korea" },
      { id: "2", name: "Oner", role: "Jungler", nationality: "🇰🇷 Korea" },
      { id: "3", name: "Faker", role: "Mid Laner", nationality: "🇰🇷 Korea" },
      { id: "4", name: "Gumayusi", role: "ADC", nationality: "🇰🇷 Korea" },
      { id: "5", name: "Keria", role: "Support", nationality: "🇰🇷 Korea" },
    ],
  },
  {
    id: "6",
    name: "Gen.G",
    logo: "⚡",
    game: "League of Legends",
    region: "Korea",
    ranking: 6,
    wins: 48,
    losses: 14,
    winRate: "77.4%",
    achievements: ["LCK Summer Champion", "Worlds Semi-Finalist"],
    players: [
      { id: "1", name: "Kiin", role: "Top Laner", nationality: "🇰🇷 Korea" },
      { id: "2", name: "Canyon", role: "Jungler", nationality: "🇰🇷 Korea" },
      { id: "3", name: "Chovy", role: "Mid Laner", nationality: "🇰🇷 Korea" },
      { id: "4", name: "Peyz", role: "ADC", nationality: "🇰🇷 Korea" },
      { id: "5", name: "Lehends", role: "Support", nationality: "🇰🇷 Korea" },
    ],
  },
];

export function Teams() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Users className="h-8 w-8 text-violet-500" />
          Teams
        </h1>
        <p className="text-slate-400">Explore professional esports teams and their rosters</p>
      </div>

      {/* Teams Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {teams.map((team) => (
          <Card key={team.id} className="bg-slate-900 border-slate-800 p-6 hover:border-violet-500 transition-colors">
            {/* Team Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-5xl">{team.logo}</div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{team.name}</h2>
                  <p className="text-violet-400">{team.game}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Badge className="bg-violet-500 text-white">
                  <Star className="h-3 w-3 mr-1" />
                  #{team.ranking}
                </Badge>
                <span className="text-sm text-slate-400 flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {team.region}
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-slate-800 rounded-lg">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-500">{team.wins}</p>
                <p className="text-xs text-slate-400">Wins</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-500">{team.losses}</p>
                <p className="text-xs text-slate-400">Losses</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-violet-500">{team.winRate}</p>
                <p className="text-xs text-slate-400">Win Rate</p>
              </div>
            </div>

            {/* Achievements */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                <Trophy className="h-4 w-4 text-yellow-500" />
                Achievements
              </h3>
              <div className="flex flex-wrap gap-2">
                {team.achievements.map((achievement, index) => (
                  <Badge key={index} className="bg-slate-800 text-slate-300 border border-slate-700">
                    {achievement}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Players Roster */}
            <div>
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Users className="h-4 w-4 text-violet-500" />
                Roster
              </h3>
              <div className="space-y-2">
                {team.players.map((player) => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-750 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 bg-violet-500">
                        <AvatarFallback className="bg-violet-500 text-white">
                          {player.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-white font-medium">{player.name}</p>
                        <p className="text-xs text-slate-400">{player.role}</p>
                      </div>
                    </div>
                    <span className="text-sm text-slate-400">{player.nationality}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Stats Overview */}
      <Card className="bg-slate-900 border-slate-800 p-6">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-violet-500" />
          Regional Distribution
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-800 p-4 rounded-lg">
            <p className="text-3xl font-bold text-violet-500 mb-1">3</p>
            <p className="text-slate-400 text-sm">North America</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg">
            <p className="text-3xl font-bold text-violet-500 mb-1">2</p>
            <p className="text-slate-400 text-sm">Korea</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg">
            <p className="text-3xl font-bold text-violet-500 mb-1">1</p>
            <p className="text-slate-400 text-sm">Europe</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
