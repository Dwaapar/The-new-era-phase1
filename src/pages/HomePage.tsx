import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { 
  Zap, 
  GitBranch, 
  ShoppingBag, 
  Bot, 
  DollarSign, 
  TreePine, 
  Briefcase,
  ArrowRight,
  Play,
  Star,
  Shield,
  Globe,
  Users,
  TrendingUp,
  CheckCircle,
  Sparkles,
  Eye,
  Brain,
  Rocket,
  Target,
  Award,
  Lock,
  Clock,
  BarChart3,
  Settings
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const HomePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const [activeTab, setActiveTab] = useState('workflows');
  const [counters, setCounters] = useState({ workflows: 0, teams: 0, hours: 0 });

  // Parallax effects
  const heroY = useTransform(scrollY, [0, 500], [0, -150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Animated counters
  useEffect(() => {
    const timer = setTimeout(() => {
      setCounters({ workflows: 350, teams: 1000, hours: 100000 });
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const domains = [
    {
      title: 'Automation Services',
      subtitle: 'We do it for you.',
      description: 'Lead routing, Finance ops, Ticket triage, KPI reporting',
      icon: Settings,
      href: '/automation',
      primaryCTA: 'Book 72h Pilot',
      primaryHref: '/automation',
      stats: '72h delivery'
    },
    {
      title: 'Workflow Store',
      subtitle: 'Prebuilt flows, 1-click deploy.',
      description: '1-click env/secrets, Patch notes, Evergreen guides',
      icon: GitBranch,
      href: '/workflows',
      primaryCTA: 'Browse 350+',
      primaryHref: '/workflows',
      stats: '350+ workflows'
    },
    {
      title: 'Digital Assets',
      subtitle: 'Accelerators for growth.',
      description: 'Prompt packs, Datasets, Playbooks, Ad creatives',
      icon: ShoppingBag,
      href: '/marketplace',
      primaryCTA: 'Download & Go Live',
      primaryHref: '/marketplace',
      stats: '10k+ downloads'
    },
    {
      title: 'AI Agents',
      subtitle: 'Agents that act, not just chat.',
      description: 'SDR, Support, Ops; Managed or Self-host',
      icon: Bot,
      href: '/agents',
      primaryCTA: 'Deploy Your First Agent',
      primaryHref: '/agents',
      stats: '24/7 active'
    },
    {
      title: 'Affiliate Hub',
      subtitle: 'Promote the best brands.',
      description: 'Smart links, Creative rotation, Real-time EPC/CVR',
      icon: DollarSign,
      href: '/affiliate',
      primaryCTA: 'Open Affiliate Hub',
      primaryHref: '/affiliate',
      stats: '15% avg CVR'
    },
    {
      title: 'Decision Platform',
      subtitle: 'Clarity in the chaos.',
      description: 'Best-X-for-Y guides, Comparisons, Adaptive quizzes',
      icon: TreePine,
      href: '/guides',
      primaryCTA: 'Take the 2-Minute Quiz',
      primaryHref: '/guides',
      stats: '95% accuracy'
    },
    {
      title: 'Services & Tools',
      subtitle: 'Practical utilities.',
      description: 'Resume Maker, Cover Letter, Portfolio, Email Optimizer',
      icon: Briefcase,
      href: '/tools',
      primaryCTA: 'Try Tools Now',
      primaryHref: '/tools',
      stats: '7 pro tools'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CEO, TechFlow',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      quote: 'Findawise transformed our operations. 23% MQL uplift in just one week.',
      rating: 5
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Growth Lead, ScaleUp',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      quote: 'The automation services saved us 40 hours per week. Game changer.',
      rating: 5
    },
    {
      name: 'Emily Watson',
      role: 'Founder, InnovateLab',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      quote: 'One platform, infinite possibilities. Our team productivity doubled.',
      rating: 5
    }
  ];

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/auth');
    }
  };

  const scrollToDomains = () => {
    document.getElementById('domains')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ink text-white overflow-hidden">
      <Navbar />
      
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo/20 to-violet/20"></div>
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, 20, 0],
            scale: [1.1, 1, 1.1]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      {/* Hero Section */}
      <motion.section 
        className="relative min-h-screen flex items-center justify-center px-6 pt-16"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Video Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-ink/50 to-ink z-10" />
          <img 
            src="https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2"
            alt="Tech background"
            className="w-full h-full object-cover opacity-30"
            loading="lazy"
          />
        </div>

        <div className="relative z-20 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center space-x-2 glass rounded-full px-6 py-2 mb-6">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="text-sm font-medium text-mist">Trusted by 1,000+ teams worldwide</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 font-display">
              <span className="gradient-text">Findawise</span>
            </h1>
            
            <motion.h2 
              className="text-3xl md:text-5xl font-bold mb-6 font-display"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Make the Right Move—Then{' '}
              <span className="gradient-text">Automate It</span>
            </motion.h2>
            
            <p className="text-xl md:text-2xl text-mist mb-12 max-w-4xl mx-auto leading-relaxed">
              One platform uniting <strong className="text-white">Automation</strong>, <strong className="text-white">Workflow Store</strong>, <strong className="text-white">Digital Assets</strong>, 
              <strong className="text-white"> AI Agents</strong>, <strong className="text-white">Affiliate Hub</strong>, <strong className="text-white">Decision Platform</strong>, and <strong className="text-white">Pro Tools</strong>—so you 
              decide faster, execute instantly, and scale without friction.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button 
              onClick={handleGetStarted}
              size="xl" 
              className="bg-gradient-to-r from-indigo to-violet hover:from-violet hover:to-indigo text-white px-8 py-4 text-lg font-semibold shadow-glow hover-lift"
            >
              <Zap className="mr-2 h-5 w-5" />
              Get Started Free
            </Button>
            
            <Button 
              variant="outline" 
              size="xl"
              className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold glass"
              onClick={scrollToDomains}
            >
              Explore the 7 Empires
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="text-sm text-mist mt-6"
          >
            Free forever plan. Upgrade only when it prints money.
          </motion.p>
        </div>
      </motion.section>

      {/* Why Findawise Section */}
      <motion.section 
        className="py-24 px-6 relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">Why Findawise Exists</h2>
          <p className="text-xl text-mist mb-16 max-w-3xl mx-auto">
            In a world overflowing with choices, Findawise is your north star. We merge automation, 
            AI, and human sense to cut through noise, turn decisions into action, and grow what matters.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'End Choice Overload',
                description: 'Turn chaos into clear next steps with intelligent decision trees and guided workflows.'
              },
              {
                icon: Rocket,
                title: 'Execute Instantly',
                description: 'One click to deploy flows, agents, and assets. No setup friction, just results.'
              },
              {
                icon: TrendingUp,
                title: 'Scale Like a Team of 50',
                description: 'Automation beats headcount. Multiply your impact without multiplying your costs.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="glass rounded-xl2 shadow-card hover-lift h-full">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-indigo to-violet rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-white">{item.title}</h3>
                    <p className="text-mist">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* The 7 Empires Section */}
      <motion.section 
        id="domains"
        className="py-24 px-6 relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
              One Platform. <span className="gradient-text">Seven Empires.</span>
            </h2>
            <p className="text-xl text-mist">Each is powerful alone; together, unstoppable.</p>
          </div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {domains.map((domain, index) => {
              const Icon = domain.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="glass rounded-xl2 shadow-card hover-lift h-full">
                    <CardContent className="p-8">
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo to-violet rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-mist">{domain.stats}</div>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold mb-2 text-white font-display">{domain.title}</h3>
                      <p className="text-lg text-emerald mb-4">{domain.subtitle}</p>
                      <p className="text-mist mb-8 leading-relaxed">{domain.description}</p>

                      <div className="space-y-3">
                        <Link to={domain.primaryHref}>
                          <Button className="w-full bg-gradient-to-r from-indigo to-violet hover:from-violet hover:to-indigo transition-all duration-300">
                            {domain.primaryCTA}
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Proof & Outcomes Section */}
      <motion.section 
        className="py-24 px-6 glass"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold gradient-text font-display">
                {counters.workflows}+
              </div>
              <div className="text-xl text-mist mt-2">Deployable Workflows</div>
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold gradient-text font-display">
                {counters.teams.toLocaleString()}+
              </div>
              <div className="text-xl text-mist mt-2">Teams Helped</div>
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold gradient-text font-display">
                {counters.hours.toLocaleString()}+
              </div>
              <div className="text-xl text-mist mt-2">Hours Saved</div>
            </motion.div>
          </div>

          <div className="bg-gradient-to-r from-indigo/20 to-violet/20 rounded-xl2 p-8 mb-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-4 text-white font-display">72h Revenue Lift Case Study</h3>
            <p className="text-lg text-mist">
              A SaaS team deployed 3 workflows + 1 SDR agent → <strong className="text-emerald">23% MQL uplift</strong> in a week.
            </p>
          </div>

          <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
            See Results
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </motion.section>

      {/* Interactive Preview Section */}
      <motion.section 
        className="py-24 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">See It In Action</h2>
            <p className="text-xl text-mist">Don't just read about it—experience the power firsthand.</p>
          </div>

          <div className="glass rounded-xl2 p-8 shadow-card">
            <div className="flex justify-center mb-8">
              <div className="flex glass rounded-lg p-1">
                {['workflows', 'agents', 'quiz'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                      activeTab === tab 
                        ? 'bg-gradient-to-r from-indigo to-violet text-white' 
                        : 'text-mist hover:text-white'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="min-h-[300px] flex items-center justify-center">
              {activeTab === 'workflows' && (
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-center"
                >
                  <GitBranch className="h-16 w-16 text-indigo mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-4 text-white font-display">350+ Ready-to-Deploy Workflows</h3>
                  <p className="text-mist mb-6">From lead routing to customer onboarding—one click deployment.</p>
                  <Link to="/workflows">
                    <Button className="bg-gradient-to-r from-indigo to-violet">
                      Browse Workflows
                    </Button>
                  </Link>
                </motion.div>
              )}

              {activeTab === 'agents' && (
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-center"
                >
                  <Bot className="h-16 w-16 text-violet mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-4 text-white font-display">AI Agents That Actually Work</h3>
                  <p className="text-mist mb-6">SDR, Support, Operations—agents that act, not just chat.</p>
                  <Link to="/agents">
                    <Button className="bg-gradient-to-r from-violet to-indigo">
                      Launch Sandbox
                    </Button>
                  </Link>
                </motion.div>
              )}

              {activeTab === 'quiz' && (
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-center"
                >
                  <Brain className="h-16 w-16 text-emerald mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-4 text-white font-display">Smart Decision Engine</h3>
                  <p className="text-mist mb-6">Get personalized recommendations in 2 minutes.</p>
                  <Link to="/guides">
                    <Button className="bg-gradient-to-r from-emerald to-indigo">
                      Take Quiz Now
                    </Button>
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section 
        className="py-24 px-6 glass"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 font-display">How It Works</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Eye, title: 'Choose', description: 'Browse guides, quizzes, and our marketplace to find exactly what you need.' },
              { icon: Rocket, title: 'Deploy', description: 'One-click deployment or book a 72h pilot build for custom solutions.' },
              { icon: BarChart3, title: 'Scale', description: 'Monitor metrics, iterate based on data, and automate everything that works.' }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-indigo to-violet rounded-full flex items-center justify-center mx-auto mb-6">
                  <step.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white font-display">{step.title}</h3>
                <p className="text-mist text-lg">{step.description}</p>
                
                {index < 2 && (
                  <div className="hidden md:block absolute top-10 left-full w-full">
                    <ArrowRight className="h-6 w-6 text-indigo mx-auto" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <Button 
              onClick={handleGetStarted}
              size="xl" 
              className="bg-gradient-to-r from-indigo to-violet hover:from-violet hover:to-indigo px-12 py-4 text-xl font-semibold"
            >
              Start Free
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        className="py-24 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">Trusted by Industry Leaders</h2>
            <p className="text-xl text-mist">See what our customers are saying about their transformation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="glass rounded-xl2 shadow-card hover-lift h-full">
                  <CardContent className="p-8">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-gold fill-current" />
                      ))}
                    </div>
                    <p className="text-lg text-mist mb-6 italic">"{testimonial.quote}"</p>
                    <div className="flex items-center">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <div className="font-semibold text-white">{testimonial.name}</div>
                        <div className="text-sm text-mist">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Trust & Security Section */}
      <motion.section 
        className="py-24 px-6 glass"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16 font-display">Enterprise-Grade Security</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Bank-Grade Auth', description: 'JWT, RLS, audit logs' },
              { icon: Lock, title: 'Data Export', description: 'Your data, anytime' },
              { icon: CheckCircle, title: 'Compliance', description: 'GDPR, SOC2 ready' },
              { icon: Clock, title: '24/7 Support', description: 'Humans + AI agents' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-emerald to-indigo rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">{item.title}</h3>
                <p className="text-mist text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Final CTA Section */}
      <motion.section 
        className="py-32 px-6 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo/20 to-violet/20"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-display">
            Build Smarter. Scale Faster.{' '}
            <span className="gradient-text">Decide Wiser.</span>
          </h2>
          <p className="text-2xl text-mist mb-12">
            Your empire deserves momentum—start in minutes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              onClick={handleGetStarted}
              size="xl" 
              className="bg-gradient-to-r from-indigo to-violet hover:from-violet hover:to-indigo px-12 py-6 text-xl font-semibold shadow-glow hover-lift"
            >
              Get Started Free
            </Button>
            <Link to="/automation">
              <Button 
                variant="outline" 
                size="xl"
                className="border-2 border-white/30 text-white hover:bg-white/10 px-12 py-6 text-xl font-semibold glass"
              >
                Book 72h Pilot
              </Button>
            </Link>
          </div>

          <p className="text-sm text-mist mt-8">
            Cancel anytime. Export your data. Trusted by builders across 20+ industries.
          </p>
        </div>
      </motion.section>
      
      <Footer />
    </div>
  );
};

export default HomePage;