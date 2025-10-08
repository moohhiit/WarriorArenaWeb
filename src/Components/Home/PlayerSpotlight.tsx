import { motion } from "framer-motion";

import { Crown } from "lucide-react";
import { Card, CardContent } from "../Global/card";
import { Avatar, AvatarFallback, AvatarImage } from "../Global/avatar";
import { Badge } from "../Global/badge";

// ✅ Move static data outside to avoid recreating on every render
const players = [
  {
    id: 1,
    name: "ProGamer99",
    team: "Dragon Slayers",
    game: "Battle Legends",
    rank: "#1 Global",
    winRate: "92.3%",
    earnings: "$125,000",
    achievements: "World Champion 2023",
    quote: "Every match is a chance to prove yourself. Never give up.",
    avatar: "esports+champion",
    isTopPlayer: true,
  },
  {
    id: 2,
    name: "WolfLeader",
    team: "Cyber Wolves",
    game: "Cyber Strike",
    rank: "#2 Global",
    winRate: "89.1%",
    earnings: "$98,000",
    achievements: "European Champion",
    quote: "Strategy and teamwork are the keys to victory.",
    avatar: "gaming+friends",
    isTopPlayer: false,
  },
  {
    id: 3,
    name: "PhoenixKing",
    team: "Phoenix Rising",
    game: "Realm Wars",
    rank: "#3 Global",
    winRate: "87.5%",
    earnings: "$92,000",
    achievements: "Rising Star 2024",
    quote: "From the ashes of defeat comes the fire of determination.",
    avatar: "gaming+streaming",
    isTopPlayer: false,
  },
];

// ✅ Shared Motion variants
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: index * 0.2 },
  }),
};

export default function PlayerSpotlight() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
              Player Spotlight
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Meet the champions who dominate the competitive scene
          </p>
        </motion.div>

        {/* Player Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {players.map((player, index) => (
            <motion.div
              key={player.id}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card
                className={`bg-gradient-to-br from-card to-gray-900 relative overflow-hidden transition-all duration-300 
                ${
                  player.isTopPlayer
                    ? "border-primary/40 shadow-2xl shadow-primary/20 scale-105"
                    : "border-primary/20 hover:border-primary/40"
                }`}
              >
                {player.isTopPlayer && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-yellow-500" />
                )}

                <CardContent className="p-6 text-center">
                  {/* Avatar */}
                  <div className="relative mb-6">
                    <Avatar className="w-24 h-24 mx-auto border-4 border-primary/30 group-hover:border-primary/60 transition-colors">
                      <AvatarImage
                        src={`https://source.unsplash.com/300x300/?${player.avatar}`}
                        alt={player.name}
                      />
                      <AvatarFallback className="bg-primary/20 text-primary text-xl">
                        {player.name.slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>

                    {player.isTopPlayer && (
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-primary to-yellow-500 flex items-center justify-center">
                        <Crown className="w-4 h-4 text-black" />
                      </div>
                    )}
                  </div>

                  {/* Player Info */}
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-yellow-400 transition-colors">
                    {player.name}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <Badge variant="outline" className="border-primary/30 text-primary">
                      {player.team}
                    </Badge>
                    <p className="text-muted-foreground">{player.game}</p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <Stat label="Rank" value={player.rank} color="text-primary" />
                    <Stat label="Win Rate" value={player.winRate} color="text-green-400" />
                    <Stat label="Earnings" value={player.earnings} color="text-primary" />
                    <Stat label="Champion" value="🏆" color="text-yellow-400" />
                  </div>

                  {/* Quote */}
                  <div className="border-t border-primary/20 pt-4">
                    <p className="text-sm text-muted-foreground italic mb-2">
                      “{player.quote}”
                    </p>
                    <Badge className="bg-primary/20 text-primary border border-primary/30">
                      {player.achievements}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ✅ Extracted Stat Component
function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="text-center">
      <div className={`font-bold ${color}`}>{value}</div>
      <div className="text-muted-foreground">{label}</div>
    </div>
  );
}
