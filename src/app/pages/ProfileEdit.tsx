import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { User, Mail, Key } from "lucide-react";

export function ProfileEdit() {
  const [form, setForm] = useState({
    fullName: "John Doe",
    email: "john.doe@example.com",
    username: "johndoe",
    password: "",
    confirmPassword: "",
  });

  const [profileImage, setProfileImage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (form.password !== form.confirmPassword) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }
    console.log("Profile updated:", { ...form, profileImage });
    alert("Profil mis à jour avec succès !");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-slate-900 border-slate-800/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white text-2xl">
            <User className="w-6 h-6 text-violet-500" />
            Modifier Profil
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Image de profil */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-slate-800 border border-slate-700">
              <img
                src={profileImage || "https://via.placeholder.com/150?text=Avatar"}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <label className="cursor-pointer text-sm text-purple-400 hover:underline">
              Changer l'image
              <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
          </div>

          {/* Nom complet */}
          <div className="flex flex-col gap-1">
            <label className="text-slate-400">Nom Complet</label>
            <Input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Nom Complet"
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-slate-400">Email</label>
            <Input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>

          {/* Nom d'utilisateur */}
          <div className="flex flex-col gap-1">
            <label className="text-slate-400">Nom d'utilisateur</label>
            <Input
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Nom d'utilisateur"
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>

          {/* Mot de passe */}
          <div className="flex flex-col gap-1">
            <label className="text-slate-400">Mot de passe</label>
            <Input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Nouveau mot de passe"
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>

          {/* Confirmer mot de passe */}
          <div className="flex flex-col gap-1">
            <label className="text-slate-400">Confirmer Mot de passe</label>
            <Input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirmer mot de passe"
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>

          {/* Bouton sauvegarder */}
          <div className="flex justify-end">
            <Button onClick={handleSubmit} className="bg-violet-500 hover:bg-violet-600">
              Sauvegarder
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
