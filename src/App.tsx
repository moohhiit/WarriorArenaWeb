import { useRef, useState } from 'react'
import { Navigation } from './Components/Navigation/Navigation'
import HeroSection from './Components/Home/HeroSection'
import StatsSection from './Components/Home/StatsSection';
import { Trophy, Users, Target, Calendar, ArrowRight, Star, Zap, Crown, Play, Eye, MessageCircle, ThumbsUp, Clock, Gamepad2, TrendingUp, Award, Shield, Globe, Heart, ChevronRight, Radio, Download, Smartphone } from 'lucide-react';
import FeaturedTournaments from './Components/Home/FeaturedTournaments';
import { featuredTournaments } from './Data';
import PopularGames from './Components/Home/PopularGames';
import PlayerSpotlight from './Components/Home/PlayerSpotlight';
import CTASection from './Components/Home/CTASection';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const containerRef = useRef(null);
  const stats = [
    { label: 'Active Players', value: '50K+', icon: Users },
    { label: 'Tournaments', value: '1.2K', icon: Trophy },
    { label: 'Prize Pool', value: '$2M+', icon: Crown },
    { label: 'Games', value: '15+', icon: Target },
  ];
  return (
    <div ref={containerRef} className="min-h-screen">
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <HeroSection typedText={'Where Legends Are Born  '} />
      <StatsSection stats={stats} />
      <FeaturedTournaments  featuredTournaments={featuredTournaments} />
      <PopularGames/>
      <PlayerSpotlight/>
      <CTASection  setCurrentPage={setCurrentPage}/>
    </div>
  )
}

export default App
