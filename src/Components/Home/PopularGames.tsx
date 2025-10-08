import { motion } from "framer-motion";
import { Card, CardContent } from "../Global/card";


const fadeScale = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, delay },
});

const PopularGames = () => {
  const games = [
    { name: "Battle Legends", players: "2.5M", tournaments: "450", image: "game controller console" },
    { name: "Cyber Strike", players: "1.8M", tournaments: "320", image: "gaming setup streaming" },
    { name: "Realm Wars", players: "1.2M", tournaments: "280", image: "gaming news technology" },
    { name: "Shadow Ops", players: "950K", tournaments: "180", image: "esports player champion" },
    { name: "Quantum Arena", players: "750K", tournaments: "120", image: "gaming community friends" },
  ];

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
              Popular Games
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Compete in the most exciting games of the year
          </p>
        </motion.div>

        {/* Game Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {games.map((game, index) => (
            <motion.div
              key={game.name}
              {...fadeScale(index * 0.1)}
              whileHover={{ y: -5, scale: 1.05 }}
              className="group cursor-pointer"
            >
              <Card className="bg-gradient-to-br from-card to-gray-900 border-primary/20 hover:border-primary/40 transition-all duration-300 text-center">
                <CardContent className="p-4">
                  
                  {/* Game Icon */}
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl overflow-hidden border border-primary/20">
                    {/* <ImageWithFallback
                      src={`https://images.unsplash.com/200x200/?${game.image}`}
                      alt={game.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    /> */}
                  </div>

                  {/* Game Name */}
                  <h3 className="font-semibold text-primary mb-2 group-hover:text-yellow-400 transition-colors">
                    {game.name}
                  </h3>

                  {/* Stats */}
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div>{game.players} players</div>
                    <div>{game.tournaments} tournaments</div>
                  </div>

                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularGames;
