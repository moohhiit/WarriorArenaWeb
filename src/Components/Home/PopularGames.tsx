import { motion } from "framer-motion";
import { Card, CardContent } from "../Global/card";


const fadeScale = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, delay },
});

const PopularGames = () => {
  const games = [
    { name: "BGMI", players: "2.5M", tournaments: "450", image: "https://sm.ign.com/t/ign_in/game/b/battlegrou/battlegrounds-mobile-india_ze4x.512.jpg" },
    { name: "Free Fire", players: "1.8M", tournaments: "320", image: "https://tse1.mm.bing.net/th/id/OIP.XLopS_KCguAmdSn3x3N3VAAAAA?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "Valorent", players: "1.2M", tournaments: "280", image: "https://tse1.mm.bing.net/th/id/OIP.exgRnmvBHUhjXdkZMlZf3AHaHa?cb=12&w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "Call of Duty", players: "950K", tournaments: "180", image: "https://tse4.mm.bing.net/th/id/OIP.KPJXu3r7oo0NH2XLKV4xuQHaHK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "Clash Royale", players: "750K", tournaments: "120", image: "https://tse4.mm.bing.net/th/id/OIP.X5IncMEdLuNNvS9A-bbRZQHaI2?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" },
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
                    <img
                      src={game.image}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    >

                    </img>

                    {/* <ImageWithFallback
                      src={`https://images.unsplash.com/200x200/?${game.image}`}
                      alt={game.name}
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
