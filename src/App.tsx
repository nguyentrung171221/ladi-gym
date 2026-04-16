import { motion, useScroll, useTransform } from "motion/react";
import { 
  ArrowRight, 
  Dumbbell, 
  Users, 
  Clock, 
  Trophy, 
  Activity, 
  Menu, 
  X,
  Instagram,
  Facebook,
  Youtube,
  Zap,
  MapPin,
  Phone
} from "lucide-react";
import { useState, useRef } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-sm flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-black" />
            </div>
            <span className="text-2xl font-display font-black tracking-tighter uppercase italic">Iron & Steel</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <a href="#about" className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors">About</a>
            <a href="#classes" className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors">Classes</a>
            <a href="#trainers" className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors">Trainers</a>
            <a href="#membership" className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors">Membership</a>
            <button className="px-6 py-2 bg-white text-black text-xs font-black uppercase tracking-widest hover:bg-white/90 transition-all">
              Join Now
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-b border-white/10 px-4 pt-2 pb-8 space-y-4"
        >
          <a href="#about" className="block text-sm font-bold uppercase tracking-widest text-white/70">About</a>
          <a href="#classes" className="block text-sm font-bold uppercase tracking-widest text-white/70">Classes</a>
          <a href="#trainers" className="block text-sm font-bold uppercase tracking-widest text-white/70">Trainers</a>
          <a href="#membership" className="block text-sm font-bold uppercase tracking-widest text-white/70">Membership</a>
          <button className="w-full py-4 bg-white text-black font-black uppercase tracking-widest">
            Join Now
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-50 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] mb-6">
            Est. 2024 • Premium Fitness
          </span>
          <h1 className="text-6xl md:text-9xl font-display font-black uppercase leading-[0.9] tracking-tighter mb-8">
            Pain is <br />
            <span className="outline-text">Temporary.</span><br />
            Pride is <br />
            Forever.
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl leading-relaxed font-medium">
            Push your limits at Iron & Steel. The most advanced equipment, world-class trainers, and a community that breeds excellence.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-black font-black uppercase tracking-widest hover:bg-white/90 transition-all flex items-center justify-center gap-3 group">
              Start Training
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-transparent text-white font-black uppercase tracking-widest border border-white/20 hover:bg-white/10 transition-all">
              View Classes
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="absolute bottom-10 right-10 hidden lg:block"
      >
        <div className="flex flex-col items-end gap-2">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Scroll to explore</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Modern Equipment", value: "200+" },
    { label: "Expert Trainers", value: "50+" },
    { label: "Monthly Classes", value: "120+" },
    { label: "Happy Members", value: "5k+" }
  ];

  return (
    <section className="py-20 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center lg:text-left">
              <h3 className="text-5xl md:text-6xl font-display font-black mb-2 tracking-tighter">{stat.value}</h3>
              <p className="text-xs font-bold uppercase tracking-widest text-black/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Dumbbell className="w-8 h-8" />,
      title: "Weight Lifting",
      desc: "Full range of free weights and machines for all levels."
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Cardio Zone",
      desc: "High-end treadmills, bikes, and rowers with tracking."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Group Classes",
      desc: "Yoga, HIIT, CrossFit, and more led by experts."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Personal Training",
      desc: "One-on-one coaching tailored to your specific goals."
    }
  ];

  return (
    <section id="about" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40 mb-6 block">Our Services</span>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-10 leading-none">
              Build your <br />
              <span className="outline-text">Ultimate</span> body.
            </h2>
            <p className="text-white/60 text-lg mb-12 leading-relaxed">
              We provide everything you need to transform your physique and mindset. Our facility is designed for those who take their fitness seriously.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={index} className="group">
                  <div className="mb-4 text-white group-hover:scale-110 transition-transform duration-300 origin-left">
                    {service.icon}
                  </div>
                  <h4 className="text-lg font-black uppercase tracking-tight mb-2">{service.title}</h4>
                  <p className="text-sm text-white/40 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Interior" 
                className="w-full h-full object-cover grayscale hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white p-6 hidden md:flex flex-col justify-center">
              <Trophy className="w-10 h-10 text-black mb-2" />
              <p className="text-black text-[10px] font-black uppercase tracking-widest leading-tight">Best Gym <br />Award 2023</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Classes = () => {
  const classes = [
    { name: "Power Lifting", time: "06:00 AM", level: "Advanced", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" },
    { name: "HIIT Training", time: "08:30 AM", level: "Intermediate", img: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=2070&auto=format&fit=crop" },
    { name: "Yoga Flow", time: "10:00 AM", level: "All Levels", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020&auto=format&fit=crop" },
    { name: "CrossFit", time: "05:30 PM", level: "Advanced", img: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop" }
  ];

  return (
    <section id="classes" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40 mb-6 block">Training Schedule</span>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-none">
              Join a <span className="outline-text">Class.</span>
            </h2>
          </div>
          <button className="text-xs font-black uppercase tracking-[0.3em] border-b-2 border-white pb-2 hover:text-white/60 hover:border-white/60 transition-all">
            View Full Schedule
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {classes.map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="relative aspect-[3/4] group overflow-hidden cursor-pointer"
            >
              <img 
                src={item.img} 
                alt={item.name} 
                className="w-full h-full object-cover grayscale group-hover:scale-110 group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <p className="text-[10px] font-black uppercase tracking-widest text-white/60 mb-2">{item.time} • {item.level}</p>
                <h3 className="text-2xl font-display font-black uppercase tracking-tight">{item.name}</h3>
                <div className="mt-4 h-[2px] w-0 bg-white group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="membership" className="py-32 bg-white text-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-9xl font-display font-black uppercase tracking-tighter mb-10 leading-[0.85]">
            Become <br />
            <span className="text-black/10">Unstoppable.</span>
          </h2>
          <p className="text-xl font-bold uppercase tracking-tight mb-12 text-black/60">
            First session is on us. No commitments, just results.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="w-full sm:w-auto px-12 py-6 bg-black text-white font-black uppercase tracking-widest hover:bg-black/80 transition-all shadow-2xl">
              Get 7-Day Free Pass
            </button>
            <button className="w-full sm:w-auto px-12 py-6 bg-transparent text-black font-black uppercase tracking-widest border-2 border-black hover:bg-black hover:text-white transition-all">
              View Memberships
            </button>
          </div>
        </div>
      </div>
      
      {/* Background large text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black uppercase text-black/[0.02] whitespace-nowrap pointer-events-none select-none">
        IRON & STEEL
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-display font-black tracking-tighter uppercase italic">Iron & Steel</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-xs">
              The ultimate destination for those who demand more from their training. Premium equipment, expert coaching, elite results.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8">Quick Links</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/40">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Training Programs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Class Schedule</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Personal Training</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8">Contact</h4>
            <ul className="space-y-6 text-xs font-bold uppercase tracking-widest text-white/40">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white shrink-0" />
                <span>123 Strength Ave, <br />Muscle District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span>+1 (555) 000-IRON</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-white shrink-0" />
                <span>Open 24/7 for Members</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8">Newsletter</h4>
            <p className="text-xs text-white/40 mb-6">Get training tips and gym updates.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-zinc-900 border-none text-[10px] font-bold uppercase tracking-widest px-4 py-4 w-full focus:ring-1 focus:ring-white transition-all"
              />
              <button className="bg-white text-black px-4 py-4 hover:bg-white/90 transition-all">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/20">
            © 2024 Iron & Steel Fitness. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-white/20">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-black selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Classes />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
