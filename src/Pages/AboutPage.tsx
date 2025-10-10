import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../Components/Global/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Components/Global/card';
import { Badge } from '../Components/Global/badge';
import { Trophy, Users, Target, Shield, Zap, Globe, Heart, Star, Mail, Phone, MapPin } from 'lucide-react';

interface AboutPageProps {
  setCurrentPage: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setCurrentPage }) => {
  const features = [
    {
      icon: Trophy,
      title: 'Premier Tournaments',
      description: 'Host and participate in the world\'s most prestigious gaming tournaments with substantial prize pools.'
    },
    {
      icon: Users,
      title: 'Global Community',
      description: 'Connect with players and teams from around the world in our thriving gaming ecosystem.'
    },
    {
      icon: Shield,
      title: 'Fair Play Guarantee',
      description: 'Our advanced anti-cheat systems and fair play policies ensure competitive integrity.'
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Get instant updates on tournament progress, rankings, and match results.'
    },
    {
      icon: Target,
      title: 'Skill-based Matching',
      description: 'Our intelligent matchmaking system ensures balanced and competitive matches.'
    },
    {
      icon: Globe,
      title: 'Multi-platform Support',
      description: 'Compete across multiple games and platforms with unified rankings and profiles.'
    },
  ];

  const team = [
    {
      name: 'Mohit Sharma',
      role: 'CEO & Founder',
      bio: 'Gamer by passion, entrepreneur by choice — over a decade in esports.',
      avatar: 'ceo tech executive'
    },
    {
      name: 'Abhay Yadav',
      role: 'Head of Esports',
      bio: 'Tournament organizer with experience in major international events.',
      avatar: 'esports manager woman'
    },
    {
      name: '--- ------',
      role: 'Lead Developer',
      bio: 'Full-stack developer passionate about gaming technology.',
      avatar: 'software developer man'
    },
    {
      name: '--- ---- ',
      role: 'Community Manager',
      bio: 'Gaming community expert focused on player experience and engagement.',
      avatar: 'community manager woman'
    },
  ];

  const stats = [
    { label: 'Years of Experience', value: '5+' },
    { label: 'Global Players', value: '50K+' },
    { label: 'Tournaments Hosted', value: '1,200+' },
    { label: 'Prize Money Distributed', value: '$2M+' },
  ];

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-transparent to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
                About WarriorArena
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              We're passionate about creating the ultimate competitive gaming experience. 
              Since 2019, WarriorArena has been the premier destination for esports tournaments, 
              connecting players worldwide and celebrating the art of competitive gaming.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-primary">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                To democratize competitive gaming by providing a platform where players 
                of all skill levels can compete, improve, and achieve their esports dreams. 
                We believe that everyone deserves the chance to compete at the highest level.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-400" />
                  <span className="text-muted-foreground">Passion Driven</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Excellence Focused</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="w-full h-64 rounded-xl overflow-hidden border border-primary/20">
                
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
                Why Choose WarriorArena?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need for the ultimate competitive gaming experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="bg-gradient-to-br from-card to-gray-900 border-primary/20 hover:border-primary/40 transition-all duration-300 h-full">
                    <CardHeader>
                      <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mb-4 border border-primary/20">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-primary">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 text-primary">Our Impact</h2>
            <p className="text-xl text-muted-foreground">
              Numbers that showcase our commitment to the gaming community
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
                Meet Our Team
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              The passionate people behind WarriorArena's success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="bg-gradient-to-br from-card to-gray-900 border-primary/20 hover:border-primary/40 transition-all duration-300 text-center">
                  <CardHeader>
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-primary/20">
                      
                    </div>
                    <CardTitle className="text-primary">{member.name}</CardTitle>
                    <Badge variant="outline" className="mx-auto border-primary/30 text-primary">
                      {member.role}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground">
                      {member.bio}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-transparent to-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
                Get in Touch
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Have questions or want to partner with us? We'd love to hear from you.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mb-4 border border-primary/20">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Email Us</h3>
                <p className="text-muted-foreground">itzmohitsharma20@gmial.com</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mb-4 border border-primary/20">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Call Us</h3>
                <p className="text-muted-foreground">+91 9129785031</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mb-4 border border-primary/20">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Visit Us</h3>
                <p className="text-muted-foreground">BBD Universaty</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setCurrentPage('tournaments')}
                size="lg"
                className="bg-gradient-to-r from-primary to-yellow-500 hover:from-yellow-500 hover:to-primary text-black px-8 py-4 rounded-xl shadow-2xl shadow-primary/20 border-none"
              >
                <Trophy className="w-5 h-5 mr-2" />
                Join Tournaments
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary/50 text-primary hover:bg-primary/10 px-8 py-4 rounded-xl"
              >
                <Users className="w-5 h-5 mr-2" />
                Join Community
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};