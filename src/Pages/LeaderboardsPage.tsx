import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../Components/Global/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../Components/Global/tabs';

import { Trophy, Crown, Medal, Star, TrendingUp, TrendingDown, Minus, Target, Users } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../Components/Global/select';
import { Card, CardContent, CardHeader, CardTitle } from '../Components/Global/card';
import { Badge } from '../Components/Global/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../Components/Global/avatar';
export const LeaderboardsPage: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedTimeframe, setSelectedTimeframe] = useState('all-time');

  const playerLeaderboard = [
    {
      rank: 1,
      previousRank: 1,
      name: 'ProGamer99',
      team: 'Dragon Slayers',
      game: 'Battle Legends',
      region: 'North America',
      points: 2850,
      winRate: 92.3,
      tournaments: 45,
      earnings: '$125,000',
      avatar: 'pro gamer champion'
    },
    {
      rank: 2,
      previousRank: 3,
      name: 'WolfLeader',
      team: 'Cyber Wolves',
      game: 'Cyber Strike',
      region: 'Europe',
      points: 2720,
      winRate: 89.1,
      tournaments: 38,
      earnings: '$98,000',
      avatar: 'esports champion wolf'
    },
    {
      rank: 3,
      previousRank: 2,
      name: 'PhoenixKing',
      team: 'Phoenix Rising',
      game: 'Realm Wars',
      region: 'Asia',
      points: 2680,
      winRate: 87.5,
      tournaments: 42,
      earnings: '$92,000',
      avatar: 'phoenix gaming king'
    },
    {
      rank: 4,
      previousRank: 4,
      name: 'ShadowLord',
      team: 'Shadow Legends',
      game: 'Shadow Ops',
      region: 'South America',
      points: 2540,
      winRate: 85.8,
      tournaments: 36,
      earnings: '$78,000',
      avatar: 'shadow gaming lord'
    },
    {
      rank: 5,
      previousRank: 6,
      name: 'QuantumCore',
      team: 'Quantum Force',
      game: 'Quantum Arena',
      region: 'North America',
      points: 2480,
      winRate: 84.2,
      tournaments: 33,
      earnings: '$72,000',
      avatar: 'quantum core gamer'
    },
    {
      rank: 6,
      previousRank: 5,
      name: 'SteelCommander',
      team: 'Steel Titans',
      game: 'Battle Legends',
      region: 'Europe',
      points: 2420,
      winRate: 82.9,
      tournaments: 40,
      earnings: '$65,000',
      avatar: 'steel commander'
    },
    {
      rank: 7,
      previousRank: 7,
      name: 'CyberNinja',
      team: 'Cyber Wolves',
      game: 'Cyber Strike',
      region: 'Europe',
      points: 2380,
      winRate: 81.6,
      tournaments: 35,
      earnings: '$62,000',
      avatar: 'cyber ninja player'
    },
    {
      rank: 8,
      previousRank: 9,
      name: 'FlameStorm',
      team: 'Phoenix Rising',
      game: 'Realm Wars',
      region: 'Asia',
      points: 2340,
      winRate: 80.3,
      tournaments: 37,
      earnings: '$58,000',
      avatar: 'flame storm mage'
    },
    {
      rank: 9,
      previousRank: 8,
      name: 'DarkBlade',
      team: 'Shadow Legends',
      game: 'Shadow Ops',
      region: 'South America',
      points: 2320,
      winRate: 79.8,
      tournaments: 32,
      earnings: '$55,000',
      avatar: 'dark blade assassin'
    },
    {
      rank: 10,
      previousRank: 10,
      name: 'AtomSplit',
      team: 'Quantum Force',
      game: 'Quantum Arena',
      region: 'North America',
      points: 2280,
      winRate: 78.5,
      tournaments: 31,
      earnings: '$52,000',
      avatar: 'atom split scientist'
    },
  ];

  const teamLeaderboard = [
    {
      rank: 1,
      previousRank: 1,
      name: 'Dragon Slayers',
      tag: 'DS',
      game: 'Battle Legends',
      region: 'North America',
      points: 5680,
      winRate: 88.1,
      tournaments: 23,
      earnings: '$450,000',
      logo: 'dragon slayers team'
    },
    {
      rank: 2,
      previousRank: 2,
      name: 'Cyber Wolves',
      tag: 'CW',
      game: 'Cyber Strike',
      region: 'Europe',
      points: 5420,
      winRate: 80.9,
      tournaments: 19,
      earnings: '$320,000',
      logo: 'cyber wolves logo'
    },
    {
      rank: 3,
      previousRank: 3,
      name: 'Phoenix Rising',
      tag: 'PR',
      game: 'Realm Wars',
      region: 'Asia',
      points: 5180,
      winRate: 76.6,
      tournaments: 21,
      earnings: '$280,000',
      logo: 'phoenix rising team'
    },
    {
      rank: 4,
      previousRank: 5,
      name: 'Shadow Legends',
      tag: 'SL',
      game: 'Shadow Ops',
      region: 'South America',
      points: 4920,
      winRate: 75.3,
      tournaments: 18,
      earnings: '$180,000',
      logo: 'shadow legends logo'
    },
    {
      rank: 5,
      previousRank: 4,
      name: 'Quantum Force',
      tag: 'QF',
      game: 'Quantum Arena',
      region: 'North America',
      points: 4880,
      winRate: 75.3,
      tournaments: 16,
      earnings: '$220,000',
      logo: 'quantum force team'
    },
  ];

  const games = ['Battle Legends', 'Cyber Strike', 'Realm Wars', 'Shadow Ops', 'Quantum Arena'];
  const regions = ['North America', 'Europe', 'Asia', 'South America'];
  const timeframes = [
    { value: 'all-time', label: 'All Time' },
    { value: 'monthly', label: 'This Month' },
    { value: 'weekly', label: 'This Week' },
    { value: 'yearly', label: 'This Year' },
  ];

  const filteredPlayers = playerLeaderboard.filter(player => {
    const matchesGame = selectedGame === 'all' || player.game === selectedGame;
    const matchesRegion = selectedRegion === 'all' || player.region === selectedRegion;
    return matchesGame && matchesRegion;
  });

  const filteredTeams = teamLeaderboard.filter(team => {
    const matchesGame = selectedGame === 'all' || team.game === selectedGame;
    const matchesRegion = selectedRegion === 'all' || team.region === selectedRegion;
    return matchesGame && matchesRegion;
  });

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-300" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <Star className="w-4 h-4 text-muted-foreground" />;
  };

  const getRankChange = (current: number, previous: number) => {
    if (current < previous) return <TrendingUp className="w-4 h-4 text-green-400" />;
    if (current > previous) return <TrendingDown className="w-4 h-4 text-red-400" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank <= 3) return 'text-gray-300';
    if (rank <= 5) return 'text-amber-600';
    return 'text-muted-foreground';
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
                Global Leaderboards
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Track the performance of the world's best players and teams.
              See who's climbing the ranks and dominating the competition.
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
            className="flex flex-col md:flex-row gap-4 items-center justify-center"
          >
            <Select value={selectedGame} onValueChange={setSelectedGame}>
              <SelectTrigger className="w-full md:w-48 bg-card border-primary/20">
                <SelectValue placeholder="All Games" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Games</SelectItem>
                {games.map(game => (
                  <SelectItem key={game} value={game}>{game}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-full md:w-48 bg-card border-primary/20">
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regions.map(region => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-full md:w-48 bg-card border-primary/20">
                <SelectValue placeholder="Timeframe" />
              </SelectTrigger>
              <SelectContent>
                {timeframes.map(timeframe => (
                  <SelectItem key={timeframe.value} value={timeframe.value}>
                    {timeframe.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>
        </div>
      </section>

      {/* Leaderboard Tabs */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Tabs defaultValue="players" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-card border border-primary/20">
                <TabsTrigger value="players" className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Player Rankings
                </TabsTrigger>
                <TabsTrigger value="teams" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Team Rankings
                </TabsTrigger>
              </TabsList>

              {/* Players Leaderboard */}
              <TabsContent value="players">
                <Card className="bg-gradient-to-br from-card to-gray-900 border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                      <Trophy className="w-5 h-5" />
                      Top Players
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-primary/20">
                            <TableHead className="text-primary">Rank</TableHead>
                            <TableHead className="text-primary">Player</TableHead>
                            <TableHead className="text-primary">Team</TableHead>
                            <TableHead className="text-primary">Game</TableHead>
                            <TableHead className="text-primary">Points</TableHead>
                            <TableHead className="text-primary">Win Rate</TableHead>
                            <TableHead className="text-primary">Tournaments</TableHead>
                            <TableHead className="text-primary">Earnings</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredPlayers.map((player, index) => (
                            <motion.tr
                              key={player.rank}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: index * 0.05 }}
                              className="border-primary/10 hover:bg-primary/5 transition-colors group"
                            >
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center gap-1">
                                    {getRankIcon(player.rank)}
                                    <span className={`font-bold text-lg ${getRankColor(player.rank)}`}>
                                      {player.rank}
                                    </span>
                                  </div>
                                  {getRankChange(player.rank, player.previousRank)}
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <Avatar className="w-10 h-10 border-2 border-primary/20">
                                    <AvatarImage src={`https://images.unsplash.com/150x150/?${player.avatar}`} />
                                    <AvatarFallback className="bg-primary/20 text-primary">
                                      {player.name.slice(0, 2)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <div className="font-semibold text-primary group-hover:text-yellow-400 transition-colors">
                                      {player.name}
                                    </div>
                                    <div className="text-sm text-muted-foreground">{player.region}</div>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline" className="border-primary/30 text-primary">
                                  {player.team}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-muted-foreground">{player.game}</TableCell>
                              <TableCell className="font-bold text-primary">{player.points.toLocaleString()}</TableCell>
                              <TableCell>
                                <span className="text-green-400 font-semibold">{player.winRate}%</span>
                              </TableCell>
                              <TableCell className="text-muted-foreground">{player.tournaments}</TableCell>
                              <TableCell className="font-bold text-primary">{player.earnings}</TableCell>
                            </motion.tr>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Teams Leaderboard */}
              <TabsContent value="teams">
                <Card className="bg-gradient-to-br from-card to-gray-900 border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                      <Users className="w-5 h-5" />
                      Top Teams
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-primary/20">
                            <TableHead className="text-primary">Rank</TableHead>
                            <TableHead className="text-primary">Team</TableHead>
                            <TableHead className="text-primary">Game</TableHead>
                            <TableHead className="text-primary">Region</TableHead>
                            <TableHead className="text-primary">Points</TableHead>
                            <TableHead className="text-primary">Win Rate</TableHead>
                            <TableHead className="text-primary">Tournaments</TableHead>
                            <TableHead className="text-primary">Earnings</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredTeams.map((team, index) => (
                            <motion.tr
                              key={team.rank}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: index * 0.05 }}
                              className="border-primary/10 hover:bg-primary/5 transition-colors group"
                            >
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center gap-1">
                                    {getRankIcon(team.rank)}
                                    <span className={`font-bold text-lg ${getRankColor(team.rank)}`}>
                                      {team.rank}
                                    </span>
                                  </div>
                                  {getRankChange(team.rank, team.previousRank)}
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg border border-primary/20 flex items-center justify-center">
                                    <span className="text-primary font-bold text-sm">{team.tag}</span>
                                  </div>
                                  <div>
                                    <div className="font-semibold text-primary group-hover:text-yellow-400 transition-colors">
                                      {team.name}
                                    </div>
                                    <div className="text-sm text-muted-foreground">{team.tag}</div>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="text-muted-foreground">{team.game}</TableCell>
                              <TableCell className="text-muted-foreground">{team.region}</TableCell>
                              <TableCell className="font-bold text-primary">{team.points.toLocaleString()}</TableCell>
                              <TableCell>
                                <span className="text-green-400 font-semibold">{team.winRate}%</span>
                              </TableCell>
                              <TableCell className="text-muted-foreground">{team.tournaments}</TableCell>
                              <TableCell className="font-bold text-primary">{team.earnings}</TableCell>
                            </motion.tr>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-transparent to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-8">
              <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
                Competition Statistics
              </span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">2,450</div>
                <div className="text-muted-foreground">Active Players</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">156</div>
                <div className="text-muted-foreground">Pro Teams</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">$2.8M</div>
                <div className="text-muted-foreground">Total Prize Pool</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">89</div>
                <div className="text-muted-foreground">Active Tournaments</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};