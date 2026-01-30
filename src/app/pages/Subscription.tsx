import { CreditCard, Check, Star, Zap, Crown, Sparkles } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";

interface SubscriptionPlan {
  id: string;
  name: string;
  icon: React.ReactNode;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  color: string;
  bgGradient: string;
}

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: "free",
    name: "Gratuit",
    icon: <Star className="h-8 w-8" />,
    price: "0€",
    period: "mois",
    description: "Parfait pour commencer votre aventure esports",
    color: "text-slate-400",
    bgGradient: "from-slate-900 to-slate-800",
    features: [
      "Accès aux tournois gratuits",
      "2 playlists de coaching",
      "Profil de base",
      "Recherche d'amis limitée",
      "Chat basique",
      "Support communautaire",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    icon: <Zap className="h-8 w-8" />,
    price: "9.99€",
    period: "mois",
    description: "Pour les joueurs sérieux qui veulent progresser",
    color: "text-violet-400",
    bgGradient: "from-violet-900 to-violet-800",
    popular: true,
    features: [
      "Tous les avantages Gratuit",
      "Accès illimité aux playlists de coaching",
      "Coach IA avancé",
      "Statistiques détaillées",
      "Streaming jusqu'à 1080p",
      "Badge Pro sur le profil",
      "Accès prioritaire aux tournois",
      "Chat sans publicité",
      "Support prioritaire",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    icon: <Crown className="h-8 w-8" />,
    price: "19.99€",
    period: "mois",
    description: "L'expérience ultime pour les professionnels",
    color: "text-yellow-400",
    bgGradient: "from-yellow-900 to-yellow-800",
    features: [
      "Tous les avantages Pro",
      "Sessions de coaching personnalisé (2h/mois)",
      "Analyse de gameplay par IA",
      "Streaming 4K illimité",
      "Serveurs privés dédiés",
      "Badge Elite exclusif",
      "Accès anticipé aux nouvelles fonctionnalités",
      "Matchmaking prioritaire",
      "Support VIP 24/7",
      "Participations gratuites aux tournois premium",
      "Réductions sur le merchandising",
    ],
  },
];

const features = [
  {
    title: "Coaching Personnalisé",
    description: "Améliorez vos compétences avec nos coachs professionnels",
    icon: <Sparkles className="h-6 w-6 text-violet-500" />,
  },
  {
    title: "Streaming Professionnel",
    description: "Diffusez vos parties en haute qualité",
    icon: <Zap className="h-6 w-6 text-blue-500" />,
  },
  {
    title: "Communauté Active",
    description: "Connectez-vous avec des millions de joueurs",
    icon: <Star className="h-6 w-6 text-yellow-500" />,
  },
];

export function Subscription() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          Choisissez Votre{" "}
          <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
            Plan d'Abonnement
          </span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Débloquez tout le potentiel de votre expérience esports avec nos plans premium
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {subscriptionPlans.map((plan) => (
          <Card
            key={plan.id}
            className={`relative overflow-hidden border-2 transition-all hover:scale-105 ${
              plan.popular
                ? "border-violet-500 shadow-lg shadow-violet-500/20"
                : "border-slate-800"
            }`}
          >
            {plan.popular && (
              <div className="absolute top-0 left-0 right-0">
                <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-center py-1 text-sm font-bold">
                  ⭐ PLUS POPULAIRE ⭐
                </div>
              </div>
            )}

            <div className={`bg-gradient-to-br ${plan.bgGradient} p-8 ${plan.popular ? "pt-12" : ""}`}>
              {/* Plan Header */}
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center h-16 w-16 rounded-full bg-white/10 mb-4 ${plan.color}`}>
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-300 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400">/ {plan.period}</span>
                </div>
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-200 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                className={`w-full ${
                  plan.popular
                    ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600"
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                {plan.id === "free" ? "Commencer Gratuitement" : "S'abonner Maintenant"}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-8">
          Pourquoi Choisir Gamilha ?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-slate-900 border-slate-800 p-6 hover:border-violet-500 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-slate-800 flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{feature.title}</h3>
              </div>
              <p className="text-slate-400">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <Card className="bg-slate-900 border-slate-800 p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Questions Fréquentes
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-white font-medium mb-2">
              Puis-je changer de plan à tout moment ?
            </h3>
            <p className="text-slate-400 text-sm">
              Oui, vous pouvez passer à un plan supérieur ou inférieur à tout moment. Les changements prennent effet immédiatement.
            </p>
          </div>
          <div>
            <h3 className="text-white font-medium mb-2">
              Y a-t-il un engagement minimum ?
            </h3>
            <p className="text-slate-400 text-sm">
              Non, tous nos abonnements sont sans engagement. Vous pouvez annuler à tout moment.
            </p>
          </div>
          <div>
            <h3 className="text-white font-medium mb-2">
              Quels moyens de paiement acceptez-vous ?
            </h3>
            <p className="text-slate-400 text-sm">
              Nous acceptons les cartes de crédit/débit (Visa, Mastercard, American Express), PayPal et les virements bancaires.
            </p>
          </div>
          <div>
            <h3 className="text-white font-medium mb-2">
              Proposez-vous des réductions pour les étudiants ?
            </h3>
            <p className="text-slate-400 text-sm">
              Oui ! Les étudiants bénéficient de 20% de réduction sur tous les plans payants. Contactez notre support pour en savoir plus.
            </p>
          </div>
        </div>
      </Card>

      {/* Payment Methods */}
      <div className="text-center">
        <p className="text-slate-400 mb-4">Moyens de paiement acceptés</p>
        <div className="flex justify-center items-center gap-6 flex-wrap">
          <Badge className="bg-slate-800 text-white px-4 py-2">💳 Visa</Badge>
          <Badge className="bg-slate-800 text-white px-4 py-2">💳 Mastercard</Badge>
          <Badge className="bg-slate-800 text-white px-4 py-2">💳 American Express</Badge>
          <Badge className="bg-slate-800 text-white px-4 py-2">💰 PayPal</Badge>
          <Badge className="bg-slate-800 text-white px-4 py-2">🏦 Virement Bancaire</Badge>
        </div>
      </div>

      {/* Money Back Guarantee */}
      <Card className="bg-gradient-to-r from-green-900 to-emerald-900 border-green-700 p-6 max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-white/10 mb-4 mx-auto">
          <Check className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Garantie Satisfait ou Remboursé</h3>
        <p className="text-green-100">
          Essayez nos plans premium sans risque pendant 30 jours. Si vous n'êtes pas satisfait, nous vous remboursons intégralement.
        </p>
      </Card>

      {/* CTA Section */}
      <div className="text-center py-12 px-4 rounded-2xl bg-gradient-to-r from-violet-900 to-fuchsia-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Prêt à Passer au Niveau Supérieur ?
        </h2>
        <p className="text-violet-200 mb-6 max-w-2xl mx-auto">
          Rejoignez des milliers de joueurs qui ont déjà amélioré leur niveau avec Gamilha
        </p>
        <Button className="bg-white text-violet-900 hover:bg-slate-100 px-8 py-6 text-lg">
          <CreditCard className="h-5 w-5 mr-2" />
          Commencer Maintenant
        </Button>
      </div>
    </div>
  );
}
