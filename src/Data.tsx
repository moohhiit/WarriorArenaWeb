 import { Trophy, Users, Target, Crown, } from 'lucide-react';
 
 export const featuredTournaments = [
    {
      id: 1,
      title: 'Championship Finals 2024',
      game: 'Battle Legends',
      prize: '$100,000',
      participants: '256',
      date: 'Dec 15, 2024',
      status: 'Registration Open',
      image: 'gaming tournament esports'
    },
    {
      id: 2,
      title: 'Winter Cup',
      game: 'Cyber Strike',
      prize: '$50,000',
      participants: '128',
      date: 'Dec 20, 2024',
      status: 'Live',
      image: 'esports arena competition'
    },
    {
      id: 3,
      title: 'Spring Showdown',
      game: 'Realm Wars',
      prize: '$75,000',
      participants: '512',
      date: 'Dec 25, 2024',
      status: 'Coming Soon',
      image: 'gaming championship stage'
    },
  ];

export  const stats = [
    { label: 'Active Players', value: '50K+', icon: Users },
    { label: 'Tournaments', value: '1.2K', icon: Trophy },
    { label: 'Prize Pool', value: '$2M+', icon: Crown },
    { label: 'Games', value: '15+', icon: Target },
  ];