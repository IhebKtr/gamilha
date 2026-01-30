import { useState } from "react";
import { Video, Radio, Eye, MessageSquare, Send, Settings, Play, Square, Users } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

interface Stream {
  id: string;
  streamer: string;
  avatar: string;
  title: string;
  game: string;
  viewers: number;
  thumbnail: string;
  isLive: boolean;
  tags: string[];
}

interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  message: string;
  timestamp: Date;
  color?: string;
}

const liveStreams: Stream[] = [
  {
    id: "1",
    streamer: "ProPlayer1",
    avatar: "P1",
    title: "Road to Global Elite - Ranked Grind 🔥",
    game: "CS2",
    viewers: 2543,
    thumbnail: "https://images.unsplash.com/photo-1635880146777-1f84aeec8958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb2FjaCUyMHR1dG9yaWFsfGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    isLive: true,
    tags: ["Ranked", "FPS", "Français"],
  },
  {
    id: "2",
    streamer: "ValorQueen",
    avatar: "VQ",
    title: "Immortal 3 Gameplay - Améliorer votre aim",
    game: "Valorant",
    viewers: 1876,
    thumbnail: "https://images.unsplash.com/photo-1700914299645-8b80d27962d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwdHJhaW5pbmclMjBzZXNzaW9ufGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    isLive: true,
    tags: ["Coaching", "Ranked"],
  },
  {
    id: "3",
    streamer: "LeagueKing",
    avatar: "LK",
    title: "Challenger Series - Top Lane Master Class",
    game: "League of Legends",
    viewers: 3421,
    thumbnail: "https://images.unsplash.com/photo-1635880146777-1f84aeec8958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb2FjaCUyMHR1dG9yaWFsfGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    isLive: true,
    tags: ["Pro", "Educational"],
  },
  {
    id: "4",
    streamer: "FPSMaster",
    avatar: "FM",
    title: "Tournoi communautaire - 1000€ Prize Pool",
    game: "CS2",
    viewers: 5234,
    thumbnail: "https://images.unsplash.com/photo-1700914299645-8b80d27962d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwdHJhaW5pbmclMjBzZXNzaW9ufGVufDF8fHx8MTc2OTM3MDQ3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    isLive: true,
    tags: ["Tournament", "Prize"],
  },
];

const initialChatMessages: ChatMessage[] = [
  {
    id: "1",
    user: "Viewer123",
    avatar: "V1",
    message: "Excellent stream aujourd'hui !",
    timestamp: new Date(Date.now() - 60000),
    color: "#3B82F6",
  },
  {
    id: "2",
    user: "FanNumber1",
    avatar: "F1",
    message: "GG pour ce clutch !",
    timestamp: new Date(Date.now() - 45000),
    color: "#10B981",
  },
  {
    id: "3",
    user: "ProGamer",
    avatar: "PG",
    message: "Quel aim incroyable 🔥",
    timestamp: new Date(Date.now() - 30000),
    color: "#F59E0B",
  },
];

export function Streaming() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [messageInput, setMessageInput] = useState("");
  const [streamTitle, setStreamTitle] = useState("");
  const [streamGame, setStreamGame] = useState("");
  const [selectedStream, setSelectedStream] = useState<Stream | null>(null);

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      user: "Vous",
      avatar: "VU",
      message: messageInput,
      timestamp: new Date(),
      color: "#8B5CF6",
    };

    setChatMessages([...chatMessages, newMessage]);
    setMessageInput("");
  };

  const handleStartStream = () => {
    if (!streamTitle || !streamGame) return;
    setIsStreaming(true);
  };

  const handleStopStream = () => {
    setIsStreaming(false);
  };

  const handleWatchStream = (stream: Stream) => {
    setSelectedStream(stream);
    // Simulate joining the stream chat
    const welcomeMessage: ChatMessage = {
      id: Date.now().toString(),
      user: "Bot",
      avatar: "🤖",
      message: `Bienvenue dans le stream de ${stream.streamer} !`,
      timestamp: new Date(),
      color: "#6366F1",
    };
    setChatMessages([...initialChatMessages, welcomeMessage]);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Video className="h-8 w-8 text-violet-500" />
            Streaming
          </h1>
          <p className="text-slate-400">Regardez et lancez vos propres streams esports</p>
        </div>

        {/* Start Stream Button */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-red-500 hover:bg-red-600">
              <Radio className="h-4 w-4 mr-2" />
              Lancer un Stream
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-800 text-white">
            <DialogHeader>
              <DialogTitle>Configurer votre stream</DialogTitle>
              <DialogDescription className="text-slate-400">
                Remplissez les informations pour commencer à streamer
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="title" className="text-white">Titre du stream</Label>
                <Input
                  id="title"
                  value={streamTitle}
                  onChange={(e) => setStreamTitle(e.target.value)}
                  placeholder="Ex: Road to Radiant - Ranked Grind"
                  className="bg-slate-800 border-slate-700 text-white mt-2"
                />
              </div>
              <div>
                <Label htmlFor="game" className="text-white">Jeu</Label>
                <Select value={streamGame} onValueChange={setStreamGame}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-2">
                    <SelectValue placeholder="Sélectionnez un jeu" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700 text-white">
                    <SelectItem value="cs2">Counter-Strike 2</SelectItem>
                    <SelectItem value="valorant">Valorant</SelectItem>
                    <SelectItem value="lol">League of Legends</SelectItem>
                    <SelectItem value="dota2">Dota 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleStartStream}
                className="w-full bg-red-500 hover:bg-red-600"
              >
                <Play className="h-4 w-4 mr-2" />
                Commencer à Streamer
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="discover" className="w-full">
        <TabsList className="bg-slate-900 border border-slate-800">
          <TabsTrigger value="discover">Découvrir</TabsTrigger>
          <TabsTrigger value="watch">Regarder un Stream</TabsTrigger>
          {isStreaming && <TabsTrigger value="my-stream">Mon Stream</TabsTrigger>}
        </TabsList>

        <TabsContent value="discover" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {liveStreams.map((stream) => (
              <Card
                key={stream.id}
                className="bg-slate-900 border-slate-800 overflow-hidden hover:border-violet-500 transition-colors cursor-pointer"
                onClick={() => handleWatchStream(stream)}
              >
                <div className="relative h-48">
                  <ImageWithFallback
                    src={stream.thumbnail}
                    alt={stream.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 hover:bg-black/40 transition-colors flex items-center justify-center">
                    <Play className="h-12 w-12 text-white opacity-0 hover:opacity-100 transition-opacity" />
                  </div>
                  <Badge className="absolute top-2 left-2 bg-red-500 text-white">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-1 animate-pulse" />
                    LIVE
                  </Badge>
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded flex items-center gap-1 text-white text-xs">
                    <Eye className="h-3 w-3" />
                    {stream.viewers.toLocaleString()}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <Avatar className="h-10 w-10 bg-violet-500">
                      <AvatarFallback className="bg-violet-500 text-white">
                        {stream.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium line-clamp-2 mb-1">
                        {stream.title}
                      </h3>
                      <p className="text-sm text-slate-400">{stream.streamer}</p>
                      <p className="text-sm text-violet-400">{stream.game}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {stream.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        className="bg-slate-800 text-slate-300 text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="watch" className="mt-6">
          {selectedStream ? (
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Stream Player */}
              <div className="lg:col-span-3">
                <Card className="bg-slate-900 border-slate-800 overflow-hidden">
                  <div className="relative aspect-video bg-black flex items-center justify-center">
                    <ImageWithFallback
                      src={selectedStream.thumbnail}
                      alt={selectedStream.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <div className="text-center">
                        <Radio className="h-16 w-16 text-white mb-4 mx-auto" />
                        <p className="text-white text-xl font-bold">Stream en cours...</p>
                        <Badge className="mt-4 bg-red-500 text-white">
                          <span className="inline-block w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                          LIVE - {selectedStream.viewers.toLocaleString()} spectateurs
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-14 w-14 bg-violet-500">
                        <AvatarFallback className="bg-violet-500 text-white">
                          {selectedStream.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-white mb-1">
                          {selectedStream.title}
                        </h2>
                        <p className="text-slate-400 mb-2">{selectedStream.streamer}</p>
                        <div className="flex items-center gap-3">
                          <Badge className="bg-violet-500 text-white">{selectedStream.game}</Badge>
                          {selectedStream.tags.map((tag, index) => (
                            <Badge key={index} className="bg-slate-800 text-slate-300">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button className="bg-violet-500 hover:bg-violet-600">
                        <Users className="h-4 w-4 mr-2" />
                        Suivre
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Live Chat */}
              <Card className="bg-slate-900 border-slate-800 p-4">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                  <h3 className="text-white font-bold flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-violet-500" />
                    Chat en direct
                  </h3>
                  <Badge className="bg-green-500 text-white text-xs">
                    {chatMessages.length} messages
                  </Badge>
                </div>

                <ScrollArea className="h-96 pr-4 mb-4">
                  <div className="space-y-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="flex gap-2">
                        <Avatar className="h-6 w-6" style={{ backgroundColor: msg.color }}>
                          <AvatarFallback style={{ backgroundColor: msg.color }} className="text-white text-xs">
                            {msg.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm">
                            <span style={{ color: msg.color }} className="font-bold">
                              {msg.user}
                            </span>
                            <span className="text-slate-400 text-xs ml-2">
                              {msg.timestamp.toLocaleTimeString()}
                            </span>
                          </p>
                          <p className="text-white text-sm">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="flex gap-2">
                  <Input
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Envoyer un message..."
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                  <Button onClick={handleSendMessage} size="sm" className="bg-violet-500 hover:bg-violet-600">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </div>
          ) : (
            <Card className="bg-slate-900 border-slate-800 p-12 text-center">
              <Video className="h-16 w-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">
                Sélectionnez un stream dans la section "Découvrir" pour commencer à regarder
              </p>
            </Card>
          )}
        </TabsContent>

        {isStreaming && (
          <TabsContent value="my-stream" className="mt-6">
            <Card className="bg-slate-900 border-slate-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Votre Stream</h2>
                  <p className="text-slate-400">{streamTitle} - {streamGame}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className="bg-red-500 text-white">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                    EN DIRECT
                  </Badge>
                  <Button
                    onClick={handleStopStream}
                    variant="destructive"
                    className="bg-red-600 hover:bg-red-700"
                  >
                    <Square className="h-4 w-4 mr-2" />
                    Arrêter le Stream
                  </Button>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="aspect-video bg-black rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <Radio className="h-16 w-16 text-white mb-4 mx-auto animate-pulse" />
                      <p className="text-white text-xl">Stream actif...</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <Card className="bg-slate-800 border-slate-700 p-4 text-center">
                      <p className="text-3xl font-bold text-violet-500">0</p>
                      <p className="text-sm text-slate-400">Spectateurs</p>
                    </Card>
                    <Card className="bg-slate-800 border-slate-700 p-4 text-center">
                      <p className="text-3xl font-bold text-green-500">0:00</p>
                      <p className="text-sm text-slate-400">Durée</p>
                    </Card>
                    <Card className="bg-slate-800 border-slate-700 p-4 text-center">
                      <p className="text-3xl font-bold text-blue-500">0</p>
                      <p className="text-sm text-slate-400">Messages</p>
                    </Card>
                  </div>
                </div>

                <Card className="bg-slate-800 border-slate-700 p-4">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <Settings className="h-5 w-5 text-violet-500" />
                    Paramètres du Stream
                  </h3>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start border-slate-700 text-white hover:bg-slate-700">
                      Qualité vidéo
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-slate-700 text-white hover:bg-slate-700">
                      Modération du chat
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-slate-700 text-white hover:bg-slate-700">
                      Notifications
                    </Button>
                  </div>
                </Card>
              </div>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
