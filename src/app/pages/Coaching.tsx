import { useState } from "react";
import { GraduationCap, Play, Clock, Star, Bot, Send, BookOpen, TrendingUp } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

interface Video {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  coach: string;
  views: string;
  difficulty: "Débutant" | "Intermédiaire" | "Avancé";
}

interface Playlist {
  id: string;
  name: string;
  game: string;
  videos: Video[];
  description: string;
  totalDuration: string;
}

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

const playlists: Playlist[] = [
  {
    id: "1",
    name: "Maîtriser CS2 - Guide Complet",
    game: "CS2",
    description: "Apprenez les fondamentaux et techniques avancées de Counter-Strike 2",
    totalDuration: "4h 30m",
    videos: [
      {
        id: "1",
        title: "Les bases du crosshair placement",
        duration: "15:30",
        thumbnail: "https://images.unsplash.com/photo-1635880146777-1f84aeec8958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb2FjaCUyMHR1dG9yaWFsfGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
        coach: "Coach ProCS",
        views: "125K",
        difficulty: "Débutant",
      },
      {
        id: "2",
        title: "Stratégies d'équipe sur Mirage",
        duration: "22:45",
        thumbnail: "https://images.unsplash.com/photo-1700914299645-8b80d27962d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwdHJhaW5pbmclMjBzZXNzaW9ufGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
        coach: "Coach ProCS",
        views: "89K",
        difficulty: "Intermédiaire",
      },
      {
        id: "3",
        title: "Gestion économique avancée",
        duration: "18:20",
        thumbnail: "https://images.unsplash.com/photo-1635880146777-1f84aeec8958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb2FjaCUyMHR1dG9yaWFsfGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
        coach: "Coach ProCS",
        views: "67K",
        difficulty: "Avancé",
      },
    ],
  },
  {
    id: "2",
    name: "Valorant - De Débutant à Pro",
    game: "Valorant",
    description: "Progressez rapidement avec nos guides détaillés sur Valorant",
    totalDuration: "5h 15m",
    videos: [
      {
        id: "4",
        title: "Choisir son agent principal",
        duration: "12:30",
        thumbnail: "https://images.unsplash.com/photo-1700914299645-8b80d27962d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwdHJhaW5pbmclMjBzZXNzaW9ufGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
        coach: "ValorCoach",
        views: "210K",
        difficulty: "Débutant",
      },
      {
        id: "5",
        title: "Maîtriser les compétences de Jett",
        duration: "25:15",
        thumbnail: "https://images.unsplash.com/photo-1635880146777-1f84aeec8958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb2FjaCUyMHR1dG9yaWFsfGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
        coach: "ValorCoach",
        views: "156K",
        difficulty: "Intermédiaire",
      },
    ],
  },
  {
    id: "3",
    name: "League of Legends - Macro Game",
    game: "League of Legends",
    description: "Améliorez votre vision du jeu et votre prise de décision",
    totalDuration: "6h 00m",
    videos: [
      {
        id: "6",
        title: "Comprendre les vagues de minions",
        duration: "20:00",
        thumbnail: "https://images.unsplash.com/photo-1700914299645-8b80d27962d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwdHJhaW5pbmclMjBzZXNzaW9ufGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
        coach: "LeagueMaster",
        views: "345K",
        difficulty: "Intermédiaire",
      },
      {
        id: "7",
        title: "Stratégies d'objectifs et rotation",
        duration: "28:30",
        thumbnail: "https://images.unsplash.com/photo-1635880146777-1f84aeec8958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb2FjaCUyMHR1dG9yaWFsfGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
        coach: "LeagueMaster",
        views: "298K",
        difficulty: "Avancé",
      },
    ],
  },
];

function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case "Débutant":
      return "bg-green-500";
    case "Intermédiaire":
      return "bg-yellow-500";
    case "Avancé":
      return "bg-red-500";
    default:
      return "bg-slate-500";
  }
}

export function Coaching() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Bonjour ! Je suis votre assistant de coaching IA. Comment puis-je vous aider à améliorer vos compétences aujourd'hui ?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputMessage),
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes("aim") || lowerInput.includes("visée")) {
      return "Pour améliorer votre visée, je recommande : 1) Pratiquer 30 minutes par jour dans des aim trainers, 2) Trouver la bonne sensibilité de souris, 3) Travailler votre crosshair placement. Voulez-vous que je vous envoie une playlist spécifique ?";
    } else if (lowerInput.includes("stratégie") || lowerInput.includes("strategy")) {
      return "Les stratégies d'équipe sont essentielles ! Je vous conseille de regarder les replays de matchs professionnels et d'analyser les rotations. Quel jeu vous intéresse en particulier ?";
    } else if (lowerInput.includes("position") || lowerInput.includes("map")) {
      return "La connaissance des maps est cruciale. Apprenez les callouts, les angles communs, et les positions de pré-aim. Pratiquez en mode deathmatch pour vous familiariser avec chaque map.";
    }
    return "Excellente question ! Je peux vous aider avec des conseils personnalisés sur l'aim, les stratégies, le positionnement, et bien plus. N'hésitez pas à être plus spécifique sur ce que vous voulez améliorer.";
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <GraduationCap className="h-8 w-8 text-violet-500" />
          Coaching Esports
        </h1>
        <p className="text-slate-400">Améliorez vos compétences avec nos playlists et notre coach IA</p>
      </div>

      <Tabs defaultValue="playlists" className="w-full">
        <TabsList className="bg-slate-900 border border-slate-800">
          <TabsTrigger value="playlists" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Playlists de Formation
          </TabsTrigger>
          <TabsTrigger value="ai-coach" className="flex items-center gap-2">
            <Bot className="h-4 w-4" />
            Coach IA
          </TabsTrigger>
        </TabsList>

        <TabsContent value="playlists" className="mt-6">
          <div className="space-y-8">
            {playlists.map((playlist) => (
              <Card key={playlist.id} className="bg-slate-900 border-slate-800 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">{playlist.name}</h2>
                    <p className="text-slate-400 mb-2">{playlist.description}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <Badge className="bg-violet-500 text-white">{playlist.game}</Badge>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {playlist.totalDuration}
                      </span>
                      <span>{playlist.videos.length} vidéos</span>
                    </div>
                  </div>
                  <Button className="bg-violet-500 hover:bg-violet-600">
                    <Play className="h-4 w-4 mr-2" />
                    Commencer
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                  {playlist.videos.map((video) => (
                    <Card
                      key={video.id}
                      className="bg-slate-800 border-slate-700 overflow-hidden hover:border-violet-500 transition-colors cursor-pointer"
                    >
                      <div className="relative h-40">
                        <ImageWithFallback
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <Play className="h-12 w-12 text-white" />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs text-white">
                          {video.duration}
                        </div>
                        <Badge
                          className={`absolute top-2 left-2 ${getDifficultyColor(video.difficulty)}`}
                        >
                          {video.difficulty}
                        </Badge>
                      </div>
                      <div className="p-4">
                        <h3 className="text-white font-medium mb-2 line-clamp-2">{video.title}</h3>
                        <div className="flex items-center justify-between text-sm text-slate-400">
                          <span>{video.coach}</span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            {video.views}
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="ai-coach" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* AI Coach Chat */}
            <Card className="lg:col-span-2 bg-slate-900 border-slate-800 p-6">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
                <div className="h-12 w-12 rounded-full bg-violet-500 flex items-center justify-center">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Coach IA Esports</h2>
                  <p className="text-sm text-green-500 flex items-center gap-2">
                    <span className="inline-block h-2 w-2 bg-green-500 rounded-full" />
                    En ligne
                  </p>
                </div>
              </div>

              <ScrollArea className="h-96 pr-4 mb-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-4 ${
                          message.sender === "user"
                            ? "bg-violet-500 text-white"
                            : "bg-slate-800 text-slate-100"
                        }`}
                      >
                        <p>{message.text}</p>
                        <p className="text-xs mt-2 opacity-70">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="flex gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Posez votre question au coach IA..."
                  className="bg-slate-800 border-slate-700 text-white"
                />
                <Button onClick={handleSendMessage} className="bg-violet-500 hover:bg-violet-600">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </Card>

            {/* Quick Tips */}
            <Card className="bg-slate-900 border-slate-800 p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Conseils Rapides
              </h3>
              <div className="space-y-4">
                <div className="bg-slate-800 p-4 rounded-lg">
                  <h4 className="text-white font-medium mb-2">Pratique quotidienne</h4>
                  <p className="text-sm text-slate-400">
                    30 minutes d'entraînement ciblé valent mieux que 3 heures de jeu sans objectif.
                  </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg">
                  <h4 className="text-white font-medium mb-2">Analysez vos replays</h4>
                  <p className="text-sm text-slate-400">
                    Regardez vos matchs pour identifier vos erreurs et les corriger.
                  </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg">
                  <h4 className="text-white font-medium mb-2">Communication</h4>
                  <p className="text-sm text-slate-400">
                    Un bon callout au bon moment peut changer l'issue d'un round.
                  </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg">
                  <h4 className="text-white font-medium mb-2">Restez positif</h4>
                  <p className="text-sm text-slate-400">
                    Un état d'esprit positif améliore vos performances et celles de votre équipe.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
