import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Points, PointMaterial, Environment } from '@react-three/drei';
import { 
  MessageSquare, Zap, Shield, BarChart3, Globe, Check, Menu, X, 
  ArrowRight, Bot, User, Send, Sparkles, ChevronRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import * as random from 'maath/random/dist/maath-random.esm';

// --- 3D Background Components ---

const LiquidGlassBlob = ({ position, color, scale, speed = 1 }) => {
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <MeshDistortMaterial 
          color={color}
          roughness={0.1}
          metalness={0.2}
          distort={0.35}
          speed={0.8}
          transparent
          opacity={0.25}
        />
      </mesh>
    </Float>
  );
};

const SoftParticles = (props) => {
  const ref = useRef();
  const [sphere] = useState(() => random.inSphere(new Float32Array(2000), { radius: 10 }));

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 15;
    ref.current.rotation.y -= delta / 20;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#8b5cf6"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
};

const HeroBackgroundCanvas = () => {
  return (
    <div className="absolute inset-0 -z-10 hidden sm:block pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#818cf8" />
          
          <LiquidGlassBlob 
            position={[3, 1, -2]} 
            scale={1.8} 
            color="#8b5cf6" 
            speed={0.8}
          />
          
          <LiquidGlassBlob 
            position={[-3, -2, -3]} 
            scale={1.5} 
            color="#6366f1" 
            speed={1}
          />

          <SoftParticles />
          <Environment preset="city" blur={0.8} />
        </Suspense>
      </Canvas>
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(112,0,255,0.25),transparent)] blur-3xl -z-20"></div>
      <div className="absolute inset-0 sm:hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 opacity-80" />
    </div>
  );
};

const Background3D = () => {
  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/30 to-white" />
    </div>
  );
};

// --- Utility Components ---

const TiltCard = ({ children, className = "" }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5; 
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-200 ease-out ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
};

const Button = ({ children, variant = 'primary', className = '', icon: Icon, ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group";
  
  const variants = {
    primary: "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105",
    secondary: "bg-white/80 backdrop-blur-md text-slate-700 border border-white/50 hover:bg-white hover:text-indigo-600 hover:shadow-lg hover:scale-105",
    outline: "bg-transparent text-white border border-white/20 hover:bg-white/10",
    ghost: "bg-transparent text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center">
        {children}
        {Icon && <Icon className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />}
      </span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </button>
  );
};

const Logo = ({ className = "" }) => (
  <div className={`flex items-center gap-2 font-bold text-2xl tracking-tight text-slate-900 ${className}`}>
    <div className="relative w-8 h-8">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-lg rotate-3 opacity-80"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
        <Bot size={20} />
      </div>
    </div>
    <span>Chat<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Flow</span></span>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', id: 'features' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen 
          ? 'bg-white/70 backdrop-blur-xl shadow-lg shadow-indigo-500/5 border-b border-white/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Logo />

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1 bg-white/50 backdrop-blur-md px-2 py-1.5 rounded-full border border-white/20 shadow-sm">
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => scrollTo(link.id)}
                className="px-5 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-white/80 rounded-full transition-all duration-300"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="text-slate-600 hover:text-indigo-600 font-medium px-4 py-2 transition-colors">
              Sign In
            </Link>
            <Link to="/register">
              <Button className="px-6 py-2.5 text-sm shadow-indigo-500/20">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xl animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.id)}
                className="block w-full text-left px-4 py-3 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl font-medium transition-colors"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 border-t border-slate-100 mt-4 space-y-3">
              <Link to="/login" className="block w-full text-center py-3 text-slate-600 font-medium border border-slate-200 rounded-xl">
                Sign In
              </Link>
              <Link to="/register" className="block w-full text-center py-3 bg-indigo-600 text-white font-medium rounded-xl shadow-lg shadow-indigo-500/30">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const ChatMock = () => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hi there! Ready to automate your support?' },
    { id: 2, type: 'user', text: 'Yes, show me what ChatFlow can do.' },
  ]);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        id: 3, 
        type: 'bot', 
        text: "I can resolve 80% of queries instantly, 24/7. Want to see a live demo?" 
      }]);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <TiltCard className="relative w-full max-w-md mx-auto">
      <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent rounded-3xl z-20 pointer-events-none"></div>
      
      <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-500/20 border border-white/60 overflow-hidden">
        <div className="bg-white/50 border-b border-white/20 p-4 flex items-center gap-3 backdrop-blur-md">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400 shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400 shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-green-400 shadow-sm"></div>
          </div>
          <div className="ml-auto flex items-center gap-2 text-xs font-medium text-slate-500 bg-white/50 px-3 py-1 rounded-full">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            Online
          </div>
        </div>

        <div className="p-6 space-y-4 h-[400px] overflow-y-auto bg-gradient-to-b from-slate-50/50 to-white/50 scrollbar-hide">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : ''} animate-slide-up`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${msg.type === 'bot' ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white' : 'bg-white text-slate-600 border border-slate-100'}`}>
                {msg.type === 'bot' ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className={`max-w-[80%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm backdrop-blur-sm ${
                msg.type === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none shadow-indigo-500/20' 
                  : 'bg-white/80 border border-white/50 text-slate-700 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3 animate-fade-in">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Bot size={16} />
              </div>
              <div className="bg-white/80 border border-white/50 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1.5 items-center backdrop-blur-sm">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white/60 border-t border-white/20 backdrop-blur-md">
          <div className="flex gap-2">
            <input 
              disabled 
              placeholder="Type your message..." 
              className="flex-1 bg-white/50 border border-white/30 rounded-xl px-4 py-2.5 text-sm focus:outline-none cursor-not-allowed opacity-70 shadow-inner"
            />
            <button disabled className="p-2.5 bg-indigo-600 text-white rounded-xl opacity-70 cursor-not-allowed shadow-lg shadow-indigo-500/20">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </TiltCard>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center">
      <HeroBackgroundCanvas />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="text-center lg:text-left space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-indigo-100 text-indigo-700 text-sm font-medium mb-4 shadow-sm hover:scale-105 transition-transform cursor-default">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent font-bold">New:</span>
              <span>GPT-4 Integration Live</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Automate Support <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 drop-shadow-sm">
                with AI Intelligence
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Instantly resolve <span className="font-semibold text-slate-900">80% of customer queries</span> with our human-like AI chatbot. 
              Setup takes less than 5 minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/register">
                <Button icon={ArrowRight} className="shadow-xl shadow-indigo-500/30">
                  Start Free Trial
                </Button>
              </Link>
              <Button variant="secondary" onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}>
                View Demo
              </Button>
            </div>

            <div className="pt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2 bg-white/50 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/20">
                <Check className="w-4 h-4 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2 bg-white/50 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/20">
                <Check className="w-4 h-4 text-green-500" />
                <span>14-day free trial</span>
              </div>
            </div>
          </div>

          <div className="relative lg:h-[600px] flex items-center justify-center perspective-1000">
            <ChatMock />
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: MessageSquare,
      title: "Natural Conversations",
      desc: "Our AI understands context and nuance, providing human-like responses that delight customers."
    },
    {
      icon: Zap,
      title: "Instant Setup",
      desc: "Train your bot on your website content and documents in minutes. No technical skills needed."
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      desc: "Bank-grade encryption and GDPR compliance ensure your customer data remains safe and private."
    },
    {
      icon: BarChart3,
      title: "Deep Analytics",
      desc: "Gain actionable insights into customer sentiment, common issues, and bot performance."
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      desc: "Automatically translate and respond to queries in over 50 languages instantly."
    },
    {
      icon: Bot,
      title: "Seamless Handoff",
      desc: "Smartly routes complex issues to human agents with full conversation history context."
    }
  ];

  return (
    <section id="features" className="py-32 bg-slate-50/50 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-100/50 via-transparent to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-3/4 h-3/4 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-100/50 via-transparent to-transparent blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-indigo-600 font-bold tracking-wide uppercase text-sm mb-3 bg-indigo-50 inline-block px-3 py-1 rounded-full">Features</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Everything you need to scale</h3>
          <p className="text-xl text-slate-600 font-light">Powerful tools designed to help you automate customer service without sacrificing quality.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-sm border border-white/50 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-300 group cursor-default"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-50 to-white rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-indigo-50">
                <feature.icon size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{feature.title}</h4>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => (
  <section className="py-12 border-y border-slate-100 bg-white/50 backdrop-blur-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p className="text-sm font-bold text-slate-400 mb-8 tracking-widest uppercase">Trusted by innovative teams worldwide</p>
      <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
        {['Acme Corp', 'GlobalTech', 'Nebula', 'SaaS Flow'].map((brand) => (
          <div key={brand} className="text-2xl font-bold text-slate-800 flex items-center gap-2 hover:scale-105 transition-transform cursor-default">
            <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg"></div>
            {brand}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$49",
      desc: "Perfect for small businesses just getting started.",
      features: ["1,000 conversations/mo", "1 Chatbot", "Email Support", "Basic Analytics"],
      highlight: false
    },
    {
      name: "Pro",
      price: "$99",
      desc: "For growing teams that need more power and flexibility.",
      features: ["Unlimited conversations", "3 Chatbots", "Priority Support", "Advanced Analytics", "Custom Branding", "API Access"],
      highlight: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "Tailored solutions for large organizations.",
      features: ["Unlimited Chatbots", "Dedicated Success Manager", "SLA Support", "On-premise Deployment", "SSO & Audit Logs"],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-indigo-600 font-bold tracking-wide uppercase text-sm mb-3 bg-indigo-50 inline-block px-3 py-1 rounded-full">Pricing</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Simple, transparent pricing</h3>
          <p className="text-xl text-slate-600 font-light">Choose the plan that fits your business needs. No hidden fees.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 rounded-[2rem] border transition-all duration-500 ${
                plan.highlight 
                  ? 'bg-slate-900 text-white border-slate-800 shadow-2xl shadow-indigo-500/20 scale-105 z-10 ring-4 ring-indigo-500/20' 
                  : 'bg-white text-slate-900 border-slate-200 shadow-xl hover:shadow-2xl hover:-translate-y-2'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-violet-500 text-white px-6 py-1.5 rounded-full text-sm font-bold shadow-lg shadow-indigo-500/40 flex items-center gap-2">
                  <Sparkles size={14} /> Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h4 className={`text-2xl font-bold mb-2 ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>{plan.name}</h4>
                <p className={`text-sm ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{plan.desc}</p>
              </div>
              
              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
                {plan.price !== "Custom" && <span className={`text-sm font-medium ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>/month</span>}
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlight ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className={`text-sm font-medium ${plan.highlight ? 'text-slate-300' : 'text-slate-600'}`}>{feat}</span>
                  </li>
                ))}
              </ul>

              <Link to="/register" className="w-full block">
                <Button 
                  variant={plan.highlight ? 'primary' : 'secondary'} 
                  className={`w-full ${plan.highlight ? 'bg-indigo-600 hover:bg-indigo-500 border-transparent shadow-indigo-500/40' : 'border-slate-200'}`}
                >
                  {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                  <ChevronRight size={16} className="ml-1" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactFooter = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('success');
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <footer id="contact" className="bg-slate-950 text-white pt-32 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950/20 to-slate-950"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 mb-20">
          <div>
            <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Get in touch</h3>
            <p className="text-slate-400 mb-10 text-lg font-light">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Name"
                  value={formState.name}
                  onChange={e => setFormState({...formState, name: e.target.value})}
                  className="bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-600 transition-all focus:bg-slate-900"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  value={formState.email}
                  onChange={e => setFormState({...formState, email: e.target.value})}
                  className="bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-600 transition-all focus:bg-slate-900"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="Message"
                value={formState.message}
                onChange={e => setFormState({...formState, message: e.target.value})}
                className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-600 transition-all focus:bg-slate-900"
              />
              <Button 
                type="submit" 
                disabled={status === 'loading' || status === 'success'}
                className="w-full md:w-auto min-w-[160px] shadow-indigo-900/20"
              >
                {status === 'loading' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
              </Button>
            </form>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
            <div>
              <h4 className="font-bold mb-6 text-lg text-white">Product</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg text-white">Company</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-indigo-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg text-white">Legal</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo className="text-white" />
          <p className="text-slate-500 text-sm">© 2025 ChatFlow Inc. All rights reserved.</p>
          <div className="flex gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-all cursor-pointer border border-slate-800 hover:border-indigo-500 group">
                <div className="w-4 h-4 bg-slate-600 rounded-sm group-hover:bg-white transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

const Landing = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden relative">
      <Background3D />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <Pricing />
      </main>
      <ContactFooter />
    </div>
  );
};

export default Landing;
