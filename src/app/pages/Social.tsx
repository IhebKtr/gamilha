import { useState } from "react";
import { MessageCircle, Heart, Share2, UserPlus, Search, Users as UsersIcon, Send, MoreVertical, Image as ImageIcon } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Badge } from "@/app/components/ui/badge";
import { ScrollArea } from "@/app/components/ui/scroll-area";

interface Post {
  id: string;
  author: string;
  avatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: Comment[];
  shares: number;
  timestamp: string;
  game?: string;
}

interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
}

interface Friend {
  id: string;
  name: string;
  avatar: string;
  status: "online" | "offline" | "in-game";
  game?: string;
  mutual: number;
}

interface User {
  id: string;
  name: string;
  avatar: string;
  game: string;
  rank: string;
}

const initialPosts: Post[] = [
  {
    id: "1",
    author: "ProGamer123",
    avatar: "PG",
    content: "Incroyable victoire en finale aujourd'hui ! 🏆 16-14 sur Mirage, quel match intense !",
    game: "CS2",
    likes: 234,
    shares: 45,
    timestamp: "Il y a 2 heures",
    comments: [
      {
        id: "1",
        author: "FanEsports",
        avatar: "FE",
        content: "GG ! Tu as fait un clutch incroyable au dernier round !",
        timestamp: "Il y a 1 heure",
      },
      {
        id: "2",
        author: "TeamMate99",
        avatar: "TM",
        content: "Fier de jouer avec toi ! On continue comme ça 💪",
        timestamp: "Il y a 1 heure",
      },
    ],
  },
  {
    id: "2",
    author: "ValorQueen",
    avatar: "VQ",
    content: "Nouveau record personnel : Radiant atteint ! Merci à tous ceux qui m'ont soutenu dans cette grind 🚀",
    game: "Valorant",
    likes: 456,
    shares: 78,
    timestamp: "Il y a 5 heures",
    comments: [
      {
        id: "3",
        author: "Supporter01",
        avatar: "S1",
        content: "Bravo ! Tu le mérites amplement !",
        timestamp: "Il y a 4 heures",
      },
    ],
  },
  {
    id: "3",
    author: "LeagueMaster",
    avatar: "LM",
    content: "Quelqu'un pour duo ranked ce soir ? Je suis Diamant 2, main ADC 🎯",
    game: "League of Legends",
    likes: 89,
    shares: 12,
    timestamp: "Il y a 8 heures",
    comments: [],
  },
];

const suggestedFriends: User[] = [
  { id: "1", name: "EliteSniper", avatar: "ES", game: "CS2", rank: "Global Elite" },
  { id: "2", name: "DuelistPro", avatar: "DP", game: "Valorant", rank: "Immortal 3" },
  { id: "3", name: "JungleKing", avatar: "JK", game: "League of Legends", rank: "Master" },
  { id: "4", name: "FlashGamer", avatar: "FG", game: "CS2", rank: "Supreme" },
];

const friends: Friend[] = [
  { id: "1", name: "BestMate", avatar: "BM", status: "online", mutual: 15 },
  { id: "2", name: "TeamLeader", avatar: "TL", status: "in-game", game: "CS2", mutual: 23 },
  { id: "3", name: "OldFriend", avatar: "OF", status: "offline", mutual: 8 },
  { id: "4", name: "NewPlayer", avatar: "NP", status: "online", mutual: 5 },
  { id: "5", name: "ProCoach", avatar: "PC", status: "in-game", game: "Valorant", mutual: 34 },
];

export function Social() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [newPost, setNewPost] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCommentPost, setActiveCommentPost] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");

  const handleCreatePost = () => {
    if (!newPost.trim()) return;

    const post: Post = {
      id: Date.now().toString(),
      author: "Vous",
      avatar: "VU",
      content: newPost,
      likes: 0,
      shares: 0,
      comments: [],
      timestamp: "À l'instant",
    };

    setPosts([post, ...posts]);
    setNewPost("");
  };

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const handleComment = (postId: string) => {
    if (!commentText.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      author: "Vous",
      avatar: "VU",
      content: commentText,
      timestamp: "À l'instant",
    };

    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );

    setCommentText("");
    setActiveCommentPost(null);
  };

  const filteredFriends = friends.filter((friend) =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <MessageCircle className="h-8 w-8 text-violet-500" />
          Social
        </h1>
        <p className="text-slate-400">Connectez-vous avec la communauté esports</p>
      </div>

      <Tabs defaultValue="feed" className="w-full">
        <TabsList className="bg-slate-900 border border-slate-800">
          <TabsTrigger value="feed">Fil d'actualité</TabsTrigger>
          <TabsTrigger value="friends">Amis ({friends.length})</TabsTrigger>
          <TabsTrigger value="search">Rechercher</TabsTrigger>
        </TabsList>

        <TabsContent value="feed" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-6">
              {/* Create Post */}
              <Card className="bg-slate-900 border-slate-800 p-6">
                <div className="flex gap-4">
                  <Avatar className="h-12 w-12 bg-violet-500">
                    <AvatarFallback className="bg-violet-500 text-white">VU</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Textarea
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      placeholder="Quoi de neuf dans votre partie ?"
                      className="bg-slate-800 border-slate-700 text-white mb-4 resize-none"
                      rows={3}
                    />
                    <div className="flex items-center justify-between">
                      <Button variant="ghost" className="text-slate-400 hover:text-white">
                        <ImageIcon className="h-4 w-4 mr-2" />
                        Image
                      </Button>
                      <Button
                        onClick={handleCreatePost}
                        className="bg-violet-500 hover:bg-violet-600"
                      >
                        Publier
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Posts */}
              {posts.map((post) => (
                <Card key={post.id} className="bg-slate-900 border-slate-800 p-6">
                  {/* Post Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-3">
                      <Avatar className="h-12 w-12 bg-violet-500">
                        <AvatarFallback className="bg-violet-500 text-white">
                          {post.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-white font-medium">{post.author}</h3>
                        <p className="text-sm text-slate-400">{post.timestamp}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4 text-slate-400" />
                    </Button>
                  </div>

                  {/* Post Content */}
                  <p className="text-white mb-4">{post.content}</p>
                  {post.game && (
                    <Badge className="bg-violet-500 text-white mb-4">{post.game}</Badge>
                  )}

                  {/* Post Actions */}
                  <div className="flex items-center gap-6 py-3 border-t border-slate-800">
                    <Button
                      variant="ghost"
                      onClick={() => handleLike(post.id)}
                      className="text-slate-400 hover:text-red-500"
                    >
                      <Heart className="h-4 w-4 mr-2" />
                      {post.likes}
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() =>
                        setActiveCommentPost(
                          activeCommentPost === post.id ? null : post.id
                        )
                      }
                      className="text-slate-400 hover:text-blue-500"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      {post.comments.length}
                    </Button>
                    
                  </div>

                  {/* Comments Section */}
                  {post.comments.length > 0 && (
                    <div className="mt-4 space-y-3 pt-4 border-t border-slate-800">
                      {post.comments.map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <Avatar className="h-8 w-8 bg-slate-700">
                            <AvatarFallback className="bg-slate-700 text-white text-xs">
                              {comment.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 bg-slate-800 rounded-lg p-3">
                            <p className="text-white font-medium text-sm">{comment.author}</p>
                            <p className="text-slate-300 text-sm">{comment.content}</p>
                            <p className="text-xs text-slate-500 mt-1">{comment.timestamp}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add Comment */}
                  {activeCommentPost === post.id && (
                    <div className="mt-4 flex gap-2">
                      <Avatar className="h-8 w-8 bg-violet-500">
                        <AvatarFallback className="bg-violet-500 text-white text-xs">
                          VU
                        </AvatarFallback>
                      </Avatar>
                      <Input
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleComment(post.id)}
                        placeholder="Écrire un commentaire..."
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                      <Button
                        onClick={() => handleComment(post.id)}
                        size="sm"
                        className="bg-violet-500 hover:bg-violet-600"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Suggested Friends */}
              <Card className="bg-slate-900 border-slate-800 p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-violet-500" />
                  Suggestions d'amis
                </h3>
                <div className="space-y-3">
                  {suggestedFriends.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-3 bg-slate-800 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 bg-violet-500">
                          <AvatarFallback className="bg-violet-500 text-white">
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-white font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-slate-400">{user.game}</p>
                        </div>
                      </div>
                      <Button size="sm" className="bg-violet-500 hover:bg-violet-600">
                        <UserPlus className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Online Friends */}
              <Card className="bg-slate-900 border-slate-800 p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <UsersIcon className="h-5 w-5 text-green-500" />
                  Amis en ligne
                </h3>
                <div className="space-y-2">
                  {friends
                    .filter((f) => f.status === "online" || f.status === "in-game")
                    .map((friend) => (
                      <div key={friend.id} className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded-lg cursor-pointer">
                        <div className="relative">
                          <Avatar className="h-10 w-10 bg-slate-700">
                            <AvatarFallback className="bg-slate-700 text-white">
                              {friend.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <span
                            className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-slate-900 ${
                              friend.status === "online"
                                ? "bg-green-500"
                                : "bg-yellow-500"
                            }`}
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium">{friend.name}</p>
                          <p className="text-xs text-slate-400">
                            {friend.status === "in-game" ? `En jeu - ${friend.game}` : "En ligne"}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="friends" className="mt-6">
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Liste d'amis</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {friends.map((friend) => (
                <Card key={friend.id} className="bg-slate-800 border-slate-700 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="relative">
                      <Avatar className="h-14 w-14 bg-violet-500">
                        <AvatarFallback className="bg-violet-500 text-white">
                          {friend.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <span
                        className={`absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-slate-800 ${
                          friend.status === "online"
                            ? "bg-green-500"
                            : friend.status === "in-game"
                            ? "bg-yellow-500"
                            : "bg-slate-500"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-medium">{friend.name}</h3>
                      <p className="text-xs text-slate-400">
                        {friend.mutual} amis en commun
                      </p>
                    </div>
                  </div>
                  {friend.status === "in-game" && (
                    <Badge className="bg-yellow-500 text-black mb-2 w-full justify-center">
                      En jeu - {friend.game}
                    </Badge>
                  )}
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 bg-violet-500 hover:bg-violet-600">
                      Message
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 border-slate-700 text-white hover:bg-slate-700">
                      Profil
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="search" className="mt-6">
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex gap-2 mb-6">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher des joueurs..."
                className="bg-slate-800 border-slate-700 text-white"
              />
              <Button className="bg-violet-500 hover:bg-violet-600">
                <Search className="h-4 w-4" />
              </Button>
            </div>

            {searchQuery && (
              <div className="space-y-3">
                <h3 className="text-white font-medium mb-4">Résultats de recherche</h3>
                {filteredFriends.map((friend) => (
                  <div
                    key={friend.id}
                    className="flex items-center justify-between p-4 bg-slate-800 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12 bg-violet-500">
                        <AvatarFallback className="bg-violet-500 text-white">
                          {friend.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-white font-medium">{friend.name}</p>
                        <p className="text-sm text-slate-400">
                          {friend.mutual} amis en commun
                        </p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-violet-500 hover:bg-violet-600">
                      Voir profil
                    </Button>
                  </div>
                ))}
                {filteredFriends.length === 0 && (
                  <p className="text-slate-400 text-center py-8">Aucun résultat trouvé</p>
                )}
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
