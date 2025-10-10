import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Trophy, Star, Crown, Search, MapPin, Calendar, Target } from 'lucide-react';
import { Input } from '../Components/Global/inpot';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../Components/Global/select';
import { Card, CardContent, CardHeader, CardTitle } from '../Components/Global/card';
import { Badge } from '../Components/Global/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../Components/Global/avatar';
import { Button } from '../Components/Global/Button';

export const TeamsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedGame, setSelectedGame] = useState('all');

  const teams = [
    {
      id: 1,
      name: 'Dragon Slayers',
      tag: 'DS',
      game: 'Battle Legends',
      region: 'North America',
      ranking: 1,
      wins: 89,
      losses: 12,
      winRate: 88.1,
      totalEarnings: '$450,000',
      recentTournament: 'Championship Finals 2024',
      founded: '2022',
      captain: 'ProGamer99',
      logo: 'team dragon logo',
      players: [
        { name: 'ProGamer99', role: 'Captain', avatar: 'gamer avatar 1' },
        { name: 'ShadowStrike', role: 'DPS', avatar: 'gamer avatar 2' },
        { name: 'IronWill', role: 'Tank', avatar: 'gamer avatar 3' },
        { name: 'HealMaster', role: 'Support', avatar: 'gamer avatar 4' },
        { name: 'SwiftBlade', role: 'Flex', avatar: 'gamer avatar 5' },
      ],
      achievements: ['World Champions 2023', 'Regional Champions 2024', 'Spring Cup Winners']
    },
    {
      id: 2,
      name: 'Cyber Wolves',
      tag: 'CW',
      game: 'Cyber Strike',
      region: 'Europe',
      ranking: 2,
      wins: 76,
      losses: 18,
      winRate: 80.9,
      totalEarnings: '$320,000',
      recentTournament: 'Winter Cup',
      founded: '2021',
      captain: 'WolfLeader',
      logo: 'cyber wolf team',
      players: [
        { name: 'WolfLeader', role: 'Captain', avatar: 'esports player 1' },
        { name: 'CyberNinja', role: 'Assassin', avatar: 'esports player 2' },
        { name: 'TechSavvy', role: 'Hacker', avatar: 'esports player 3' },
        { name: 'GuardianBot', role: 'Defender', avatar: 'esports player 4' },
        { name: 'StealthOps', role: 'Scout', avatar: 'esports player 5' },
      ],
      achievements: ['European Champions 2023', 'Winter Cup 2024', 'Tech Masters']
    },
    {
      id: 3,
      name: 'Phoenix Rising',
      tag: 'PR',
      game: 'Realm Wars',
      region: 'Asia',
      ranking: 3,
      wins: 82,
      losses: 25,
      winRate: 76.6,
      totalEarnings: '$280,000',
      recentTournament: 'Spring Showdown',
      founded: '2023',
      captain: 'PhoenixKing',
      logo: 'phoenix esports team',
      players: [
        { name: 'PhoenixKing', role: 'Captain', avatar: 'asian gamer 1' },
        { name: 'FlameStorm', role: 'Mage', avatar: 'asian gamer 2' },
        { name: 'WindDancer', role: 'Archer', avatar: 'asian gamer 3' },
        { name: 'EarthShaker', role: 'Warrior', avatar: 'asian gamer 4' },
        { name: 'VoidWalker', role: 'Assassin', avatar: 'asian gamer 5' },
      ],
      achievements: ['Asian Champions 2024', 'Rising Stars Award', 'Best Newcomer 2023']
    },
    {
      id: 4,
      name: 'Shadow Legends',
      tag: 'SL',
      game: 'Shadow Ops',
      region: 'South America',
      ranking: 4,
      wins: 64,
      losses: 21,
      winRate: 75.3,
      totalEarnings: '$180,000',
      recentTournament: 'Midnight Masters',
      founded: '2022',
      captain: 'ShadowLord',
      logo: 'shadow team logo',
      players: [
        { name: 'ShadowLord', role: 'Captain', avatar: 'south american gamer 1' },
        { name: 'DarkBlade', role: 'Striker', avatar: 'south american gamer 2' },
        { name: 'NightCrawler', role: 'Infiltrator', avatar: 'south american gamer 3' },
        { name: 'GhostRider', role: 'Sniper', avatar: 'south american gamer 4' },
        { name: 'VoidStalker', role: 'Specialist', avatar: 'south american gamer 5' },
      ],
      achievements: ['South American Champions', 'Night Cup Winners', 'Shadow Masters']
    },
    {
      id: 5,
      name: 'Quantum Force',
      tag: 'QF',
      game: 'Quantum Arena',
      region: 'North America',
      ranking: 5,
      wins: 58,
      losses: 19,
      winRate: 75.3,
      totalEarnings: '$220,000',
      recentTournament: 'Elite Invitational',
      founded: '2021',
      captain: 'QuantumCore',
      logo: 'quantum gaming team',
      players: [
        { name: 'QuantumCore', role: 'Captain', avatar: 'quantum gamer 1' },
        { name: 'AtomSplit', role: 'Energy', avatar: 'quantum gamer 2' },
        { name: 'WaveForm', role: 'Physics', avatar: 'quantum gamer 3' },
        { name: 'PulseDrive', role: 'Tech', avatar: 'quantum gamer 4' },
        { name: 'VortexMax', role: 'Control', avatar: 'quantum gamer 5' },
      ],
      achievements: ['Quantum Champions', 'Elite Status', 'Innovation Award']
    },
    {
      id: 6,
      name: 'Steel Titans',
      tag: 'ST',
      game: 'Battle Legends',
      region: 'Europe',
      ranking: 6,
      wins: 52,
      losses: 23,
      winRate: 69.3,
      totalEarnings: '$150,000',
      recentTournament: 'Championship Finals 2024',
      founded: '2023',
      captain: 'SteelCommander',
      logo: 'steel titans logo',
      players: [
        { name: 'SteelCommander', role: 'Captain', avatar: 'european gamer 1' },
        { name: 'IronFist', role: 'Brawler', avatar: 'european gamer 2' },
        { name: 'TitanShield', role: 'Guardian', avatar: 'european gamer 3' },
        { name: 'MetalStorm', role: 'Assault', avatar: 'european gamer 4' },
        { name: 'ChromeEdge', role: 'Blade', avatar: 'european gamer 5' },
      ],
      achievements: ['European Rising', 'Rookie Champions', 'Fair Play Award']
    },
  ];

  const regions = ['North America', 'Europe', 'Asia', 'South America'];
  const games = ['Battle Legends', 'Cyber Strike', 'Realm Wars', 'Shadow Ops', 'Quantum Arena'];

  const filteredTeams = teams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         team.tag.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         team.captain.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || team.region === selectedRegion;
    const matchesGame = selectedGame === 'all' || team.game === selectedGame;
    
    return matchesSearch && matchesRegion && matchesGame;
  });

  const getRankingColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank <= 3) return 'text-gray-300';
    if (rank <= 5) return 'text-amber-600';
    return 'text-muted-foreground';
  };

  const getRankingIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-400" />;
    if (rank <= 3) return <Trophy className="w-5 h-5 text-gray-300" />;
    return <Star className="w-5 h-5 text-amber-600" />;
  };

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-primary/10 via-transparent to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
                Elite Teams
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover the world's most successful gaming teams and their legendary players. 
              Follow their journey to greatness.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-4 items-center justify-between"
          >
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search teams, players..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-80 bg-card border-primary/20 focus:border-primary"
                />
              </div>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-full sm:w-48 bg-card border-primary/20">
                  <SelectValue placeholder="Region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  {regions.map(region => (
                    <SelectItem key={region} value={region}>{region}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedGame} onValueChange={setSelectedGame}>
                <SelectTrigger className="w-full sm:w-48 bg-card border-primary/20">
                  <SelectValue placeholder="Game" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Games</SelectItem>
                  {games.map(game => (
                    <SelectItem key={game} value={game}>{game}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span className="text-sm">{filteredTeams.length} teams found</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Teams Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredTeams.map((team, index) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="bg-gradient-to-br from-card to-gray-900 border-primary/20 hover:border-primary/40 transition-all duration-300 overflow-hidden">
                  {/* Team Header */}
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl border border-primary/20 flex items-center justify-center">
                          
                        </div>
                        <div>
                          <div className="flex items-center gap-3">
                            <CardTitle className="text-xl text-primary group-hover:text-yellow-400 transition-colors">
                              {team.name}
                            </CardTitle>
                            <Badge variant="outline" className="border-primary/30 text-primary">
                              {team.tag}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Target className="w-4 h-4" />
                              {team.game}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {team.region}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              Est. {team.founded}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getRankingIcon(team.ranking)}
                        <span className={`text-2xl font-bold ${getRankingColor(team.ranking)}`}>
                          #{team.ranking}
                        </span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-4 p-4 bg-black/30 rounded-xl">
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">{team.wins}</div>
                        <div className="text-xs text-muted-foreground">Wins</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-red-400">{team.losses}</div>
                        <div className="text-xs text-muted-foreground">Losses</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-400">{team.winRate}%</div>
                        <div className="text-xs text-muted-foreground">Win Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">{team.totalEarnings}</div>
                        <div className="text-xs text-muted-foreground">Earnings</div>
                      </div>
                    </div>

                    {/* Players */}
                    <div>
                      <h4 className="font-semibold mb-3 text-primary">Team Roster</h4>
                      <div className="grid grid-cols-5 gap-2">
                        {team.players.map((player, playerIndex) => (
                          <motion.div
                            key={playerIndex}
                            whileHover={{ scale: 1.05 }}
                            className="text-center"
                          >
                            <Avatar className="w-10 h-10 mx-auto mb-1 border-2 border-primary/20">
                              <AvatarImage src={`https://images.unsplash.com/150x150/?${player.avatar}`} />
                              <AvatarFallback className="bg-primary/20 text-primary text-xs">
                                {player.name.slice(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="text-xs font-medium text-primary truncate">{player.name}</div>
                            <div className="text-xs text-muted-foreground">{player.role}</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h4 className="font-semibold mb-3 text-primary">Recent Achievements</h4>
                      <div className="space-y-2">
                        {team.achievements.slice(0, 3).map((achievement, achIndex) => (
                          <div key={achIndex} className="flex items-center gap-2">
                            <Trophy className="w-4 h-4 text-primary" />
                            <span className="text-sm text-muted-foreground">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button
                      className="w-full bg-gradient-to-r from-primary/20 to-primary/10 hover:from-primary/30 hover:to-primary/20 border border-primary/30 text-primary"
                      variant="outline"
                    >
                      View Team Profile
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          {filteredTeams.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold text-muted-foreground mb-2">No teams found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};