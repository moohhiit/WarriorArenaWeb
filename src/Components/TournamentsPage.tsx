import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Users, Calendar, DollarSign, Search, Filter, Clock, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader } from './Global/card';
import { Badge } from './Global/badge';
import { Button } from './Global/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './Global/select';
import { Input } from './Global/inpot';

export const TournamentsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGame, setSelectedGame] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const tournaments = [
    {
      id: 1,
      title: 'Championship Finals 2024',
      game: 'Battle Legends',
      description: 'The ultimate showdown for the best players worldwide',
      prize: '$100,000',
      participants: '256',
      maxParticipants: '512',
      date: 'Dec 15, 2024',
      time: '18:00 UTC',
      location: 'Online',
      status: 'Registration Open',
      difficulty: 'Pro',
      entryFee: '$50',
      image: 'gaming tournament esports'
    },
    {
      id: 2,
      title: 'Winter Cup',
      game: 'Cyber Strike',
      description: 'Fast-paced winter tournament with amazing rewards',
      prize: '$50,000',
      participants: '128',
      maxParticipants: '128',
      date: 'Dec 20, 2024',
      time: '20:00 UTC',
      location: 'Los Angeles, CA',
      status: 'Live',
      difficulty: 'Intermediate',
      entryFee: '$25',
      image: 'esports arena competition'
    },
    {
      id: 3,
      title: 'Spring Showdown',
      game: 'Realm Wars',
      description: 'Strategic battles in the realm of legends',
      prize: '$75,000',
      participants: '64',
      maxParticipants: '512',
      date: 'Dec 25, 2024',
      time: '16:00 UTC',
      location: 'Online',
      status: 'Coming Soon',
      difficulty: 'Amateur',
      entryFee: 'Free',
      image: 'gaming championship stage'
    },
    {
      id: 4,
      title: 'Midnight Masters',
      game: 'Shadow Ops',
      description: 'Late night competition for the most dedicated players',
      prize: '$30,000',
      participants: '89',
      maxParticipants: '256',
      date: 'Dec 18, 2024',
      time: '02:00 UTC',
      location: 'Online',
      status: 'Registration Open',
      difficulty: 'Pro',
      entryFee: '$15',
      image: 'gaming tournament dark'
    },
    {
      id: 5,
      title: 'Rookie Rising',
      game: 'Battle Legends',
      description: 'Tournament designed for new and upcoming players',
      prize: '$10,000',
      participants: '45',
      maxParticipants: '128',
      date: 'Dec 22, 2024',
      time: '14:00 UTC',
      location: 'Online',
      status: 'Registration Open',
      difficulty: 'Beginner',
      entryFee: 'Free',
      image: 'esports beginner tournament'
    },
    {
      id: 6,
      title: 'Elite Invitational',
      game: 'Quantum Arena',
      description: 'Invite-only tournament for the top 64 players',
      prize: '$200,000',
      participants: '64',
      maxParticipants: '64',
      date: 'Dec 30, 2024',
      time: '19:00 UTC',
      location: 'New York, NY',
      status: 'Invitation Only',
      difficulty: 'Elite',
      entryFee: 'Invite Only',
      image: 'elite gaming championship'
    },
  ];

  const games = ['Battle Legends', 'Cyber Strike', 'Realm Wars', 'Shadow Ops', 'Quantum Arena'];
  const statuses = ['Registration Open', 'Live', 'Coming Soon', 'Invitation Only'];

  const filteredTournaments = tournaments.filter(tournament => {
    const matchesSearch = tournament.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tournament.game.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tournament.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGame = selectedGame === 'all' || tournament.game === selectedGame;
    const matchesStatus = selectedStatus === 'all' || tournament.status === selectedStatus;
    
    return matchesSearch && matchesGame && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live':
        return 'bg-green-500 text-white';
      case 'Registration Open':
        return 'bg-primary text-black';
      case 'Coming Soon':
        return 'bg-blue-500 text-white';
      case 'Invitation Only':
        return 'bg-purple-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Amateur':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Intermediate':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Pro':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Elite':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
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
                Gaming Tournaments
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Compete in the world's most exciting gaming tournaments. 
              Find your perfect match and start your journey to victory.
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
                  placeholder="Search tournaments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-80 bg-card border-primary/20 focus:border-primary"
                />
              </div>
              <Select value={selectedGame} onValueChange={setSelectedGame}>
                <SelectTrigger className="w-full sm:w-48 bg-card border-primary/20">
                  <SelectValue placeholder="Select Game" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Games</SelectItem>
                  {games.map(game => (
                    <SelectItem key={game} value={game}>{game}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-full sm:w-48 bg-card border-primary/20">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  {statuses.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="w-4 h-4" />
              <span className="text-sm">{filteredTournaments.length} tournaments found</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tournaments Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTournaments.map((tournament, index) => (
              <motion.div
                key={tournament.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="bg-gradient-to-br from-card to-gray-900 border-primary/20 hover:border-primary/40 transition-all duration-300 overflow-hidden h-full">
                  <div className="relative h-48 overflow-hidden">
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      <Badge className={`${getStatusColor(tournament.status)}`}>
                        {tournament.status}
                      </Badge>
                      <Badge className={`border ${getDifficultyColor(tournament.difficulty)}`}>
                        {tournament.difficulty}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-1">{tournament.title}</h3>
                      <p className="text-primary text-sm font-medium">{tournament.game}</p>
                    </div>
                  </div>
                  
                  <CardHeader className="pb-3">
                    <CardDescription className="text-muted-foreground line-clamp-2">
                      {tournament.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Prize Pool</p>
                          <p className="font-bold text-primary">{tournament.prize}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Players</p>
                          <p className="font-bold">{tournament.participants}/{tournament.maxParticipants}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Date</p>
                          <p className="font-bold">{tournament.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Time</p>
                          <p className="font-bold">{tournament.time}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{tournament.location}</span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-primary/20">
                      <div>
                        <p className="text-xs text-muted-foreground">Entry Fee</p>
                        <p className="font-bold text-primary">{tournament.entryFee}</p>
                      </div>
                      <Button
                        className="bg-gradient-to-r from-primary/20 to-primary/10 hover:from-primary/30 hover:to-primary/20 border border-primary/30 text-primary"
                        variant="outline"
                        disabled={tournament.status === 'Live' || tournament.status === 'Invitation Only'}
                      >
                        {tournament.status === 'Live' ? 'In Progress' : 
                         tournament.status === 'Invitation Only' ? 'Invite Only' : 
                         tournament.status === 'Coming Soon' ? 'Notify Me' : 'Register'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          {filteredTournaments.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Trophy className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold text-muted-foreground mb-2">No tournaments found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};