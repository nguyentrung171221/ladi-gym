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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight lowercase">trungntgym</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <a href="#about" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">About</a>
            <a href="#classes" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">Classes</a>
            <a href="#schedule" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">Schedule</a>
            <a href="#trainers" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">Trainers</a>
            <a href="#membership" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">Membership</a>
            <button className="px-6 py-2.5 bg-brand text-white text-[11px] font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-all">
              Join Now
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-brand">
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
          className="md:hidden bg-white border-b border-zinc-100 px-4 pt-2 pb-8 space-y-4"
        >
          <a href="#about" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">About</a>
          <a href="#classes" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Classes</a>
          <a href="#schedule" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Schedule</a>
          <a href="#trainers" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Trainers</a>
          <a href="#membership" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Membership</a>
          <button className="w-full py-4 bg-brand text-white font-bold uppercase tracking-widest rounded-xl">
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

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#fcfcf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 bg-zinc-100 text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-8">
              Premium Fitness Studio
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-brand leading-[1.05] tracking-tight mb-8">
              Elevate your <br />
              <span className="text-zinc-300 italic">Movement.</span>
            </h1>
            <p className="text-lg text-zinc-500 mb-10 max-w-lg leading-relaxed">
              trungntgym is a minimalist space dedicated to high-performance training and holistic wellness. Experience fitness refined.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto px-10 py-4 bg-brand text-white font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-all flex items-center justify-center gap-3 group">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-10 py-4 bg-white text-brand font-bold uppercase tracking-widest border border-zinc-200 rounded-full hover:bg-zinc-50 transition-all">
                Explore Classes
              </button>
            </div>
          </motion.div>

          <motion.div 
            style={{ y, opacity }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-zinc-200">
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Aesthetic" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 hidden lg:block p-8 bg-white rounded-3xl shadow-xl border border-zinc-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-beige rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 text-brand" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Active Members</p>
                  <p className="text-xl font-bold text-brand">1,200+</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-beige/50 -z-10" />
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Modern Equipment", value: "150+" },
    { label: "Expert Coaches", value: "25+" },
    { label: "Weekly Classes", value: "80+" },
    { label: "Studio Space", value: "2k m²" }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-2 tracking-tight text-brand">{stat.value}</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{stat.label}</p>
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
      icon: <Dumbbell className="w-6 h-6" />,
      title: "Strength Training",
      desc: "Curated equipment for functional and traditional lifting."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Cardio & Flow",
      desc: "Premium machines and dedicated space for yoga and mobility."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Community Sessions",
      desc: "Small group classes designed for connection and results."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Personal Coaching",
      desc: "Data-driven approach to help you reach your peak potential."
    }
  ];

  return (
    <section id="about" className="py-32 bg-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2075&auto=format&fit=crop" 
                alt="Studio Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">The Studio</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-brand tracking-tight mb-10 leading-tight">
              Minimalist space. <br />
              Maximum <span className="text-zinc-300 italic">Results.</span>
            </h2>
            <p className="text-zinc-500 text-lg mb-12 leading-relaxed">
              At trungntgym, we believe in removing the noise. Our studio is designed to provide a focused environment where you can connect with your body and push your limits.
            </p>
            <div className="grid sm:grid-cols-2 gap-10">
              {services.map((service, index) => (
                <div key={index} className="group">
                  <div className="mb-4 text-brand group-hover:text-zinc-400 transition-colors">
                    {service.icon}
                  </div>
                  <h4 className="text-sm font-bold uppercase tracking-tight mb-2">{service.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Classes = () => {
  const classes = [
    { name: "Power Hour", time: "07:00 AM", level: "Advanced", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" },
    { name: "Zen Flow", time: "09:00 AM", level: "All Levels", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020&auto=format&fit=crop" },
    { name: "HIIT Core", time: "05:00 PM", level: "Intermediate", img: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=2070&auto=format&fit=crop" },
    { name: "Strength Lab", time: "06:30 PM", level: "Advanced", img: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop" }
  ];

  return (
    <section id="classes" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">Our Classes</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-brand tracking-tight leading-tight">
              Curated <span className="text-zinc-300 italic">Sessions.</span>
            </h2>
          </div>
          <button className="text-[10px] font-bold uppercase tracking-[0.2em] border-b border-brand pb-2 hover:text-zinc-400 hover:border-zinc-400 transition-all">
            Full Schedule
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -8 }}
              className="relative aspect-[3/4] group overflow-hidden rounded-3xl"
            >
              <img 
                src={item.img} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">{item.time} • {item.level}</p>
                <h3 className="text-xl font-display font-bold uppercase tracking-tight text-white">{item.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WorkoutSchedule = () => {
  const [activeDay, setActiveDay] = useState(0);

  const schedule = [
    {
      day: "Monday",
      focus: "Chest & Triceps",
      exercises: [
        { name: "Flat Bench Press", sets: "4", reps: "8-10" },
        { name: "Incline Dumbbell Press", sets: "3", reps: "10-12" },
        { name: "Cable Chest Flys", sets: "3", reps: "15" },
        { name: "Tricep Rope Pushdowns", sets: "4", reps: "12-15" },
        { name: "Dips (Weighted)", sets: "3", reps: "Failure" }
      ]
    },
    {
      day: "Tuesday",
      focus: "Back & Biceps",
      exercises: [
        { name: "Deadlifts", sets: "3", reps: "5" },
        { name: "Pull-Ups", sets: "4", reps: "8-10" },
        { name: "Bent Over Rows", sets: "3", reps: "10-12" },
        { name: "Barbell Curls", sets: "4", reps: "10" },
        { name: "Hammer Curls", sets: "3", reps: "12" }
      ]
    },
    {
      day: "Wednesday",
      focus: "Legs & Calves",
      exercises: [
        { name: "Barbell Squats", sets: "4", reps: "6-8" },
        { name: "Leg Press", sets: "3", reps: "12-15" },
        { name: "Leg Extensions", sets: "3", reps: "15" },
        { name: "Hamstring Curls", sets: "3", reps: "15" },
        { name: "Standing Calf Raises", sets: "4", reps: "20" }
      ]
    },
    {
      day: "Thursday",
      focus: "Shoulders & Abs",
      exercises: [
        { name: "Overhead Press", sets: "4", reps: "8-10" },
        { name: "Lateral Raises", sets: "4", reps: "15-20" },
        { name: "Front Raises", sets: "3", reps: "12" },
        { name: "Hanging Leg Raises", sets: "4", reps: "15" },
        { name: "Plank", sets: "3", reps: "60s" }
      ]
    },
    {
      day: "Friday",
      focus: "Arms & Cardio",
      exercises: [
        { name: "Close Grip Bench", sets: "3", reps: "10" },
        { name: "Preacher Curls", sets: "3", reps: "12" },
        { name: "Overhead Extension", sets: "3", reps: "12" },
        { name: "Concentration Curls", sets: "3", reps: "12" },
        { name: "HIIT Sprinting", sets: "1", reps: "15 min" }
      ]
    },
    {
      day: "Saturday",
      focus: "Full Body / Weak Points",
      exercises: [
        { name: "Clean & Press", sets: "3", reps: "8" },
        { name: "Lunges", sets: "3", reps: "12 per leg" },
        { name: "Face Pulls", sets: "4", reps: "15" },
        { name: "Farmer's Walk", sets: "3", reps: "40m" },
        { name: "Battle Ropes", sets: "3", reps: "45s" }
      ]
    },
    {
      day: "Sunday",
      focus: "Rest & Recovery",
      exercises: [
        { name: "Light Stretching", sets: "-", reps: "20 min" },
        { name: "Foam Rolling", sets: "-", reps: "10 min" },
        { name: "Walking", sets: "-", reps: "30 min" },
        { name: "Hydration Focus", sets: "-", reps: "All Day" },
        { name: "Sleep", sets: "-", reps: "8-10 Hours" }
      ]
    }
  ];

  return (
    <section id="schedule" className="py-32 bg-beige/20 border-y border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">Training Program</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-brand tracking-tight leading-tight mb-6">
            Weekly <span className="text-zinc-300 italic">Routine.</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-[10px] uppercase tracking-[0.2em] font-bold">
            A professional split designed for maximum hypertrophy and strength gains.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {schedule.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveDay(index)}
              className={`px-8 py-3 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${
                activeDay === index 
                  ? "bg-brand text-white shadow-lg shadow-brand/10" 
                  : "bg-white text-zinc-400 border border-zinc-100 hover:text-brand hover:border-brand"
              }`}
            >
              {item.day.substring(0, 3)}
            </button>
          ))}
        </div>

        <motion.div
          key={activeDay}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-zinc-50">
            <h3 className="text-2xl font-display font-bold text-brand tracking-tight mb-2">{schedule[activeDay].day}</h3>
            <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-12">{schedule[activeDay].focus}</p>
            
            <div className="space-y-8">
              {schedule[activeDay].exercises.map((ex, i) => (
                <div key={i} className="flex justify-between items-center border-b border-zinc-50 pb-6 group">
                  <div>
                    <h4 className="text-sm font-bold text-brand group-hover:text-zinc-400 transition-colors">{ex.name}</h4>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">{ex.sets} Sets</p>
                    <p className="text-xs font-bold text-brand">{ex.reps} Reps</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block relative aspect-square">
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden">
              <img 
                src={`https://images.unsplash.com/photo-${[
                  "1534438327276-14e5300c3a48",
                  "1526506118085-60ce8714f8c5",
                  "1534367507873-d2d7e24c797f",
                  "1541534741688-6078c6bfb5c5",
                  "1581009146145-b5ef050c2e1e",
                  "1517836357463-d25dfeac3438",
                  "1544367567-0f2fcb009e0b"
                ][activeDay]}?q=80&w=1000&auto=format&fit=crop`}
                alt={schedule[activeDay].focus}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-white/10" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="membership" className="py-32 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-display font-bold text-brand tracking-tight mb-10 leading-tight">
            Start your <br />
            <span className="text-zinc-200 italic">Journey.</span>
          </h2>
          <p className="text-lg font-medium text-zinc-400 mb-12">
            Join trungntgym today and experience a new standard of fitness.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-12 py-5 bg-brand text-white font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-all shadow-xl shadow-brand/10">
              Get 7-Day Free Pass
            </button>
            <button className="w-full sm:w-auto px-12 py-5 bg-white text-brand font-bold uppercase tracking-widest border border-zinc-200 rounded-full hover:bg-zinc-50 transition-all">
              View Memberships
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#fcfcf9] border-t border-zinc-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center">
                <Dumbbell className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-display font-bold tracking-tight lowercase">trungntgym</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-xs">
              A minimalist fitness studio dedicated to refined movement and peak performance.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-300 hover:text-brand transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-300 hover:text-brand transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-300 hover:text-brand transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand mb-8">Quick Links</h4>
            <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
              <li><a href="#" className="hover:text-brand transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Programs</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Schedule</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Coaching</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand mb-8">Contact</h4>
            <ul className="space-y-6 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand shrink-0" />
                <span>123 Wellness Way, <br />Studio District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand shrink-0" />
                <span>+1 (555) TRUNG-NT</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand shrink-0" />
                <span>Open 24/7 for Members</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand mb-8">Newsletter</h4>
            <p className="text-[11px] text-zinc-400 mb-6">Join our community for wellness tips.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="EMAIL" 
                className="bg-white border border-zinc-100 text-[10px] font-bold uppercase tracking-widest px-4 py-4 w-full focus:outline-none focus:border-brand transition-all rounded-l-xl"
              />
              <button className="bg-brand text-white px-6 py-4 hover:opacity-90 transition-all rounded-r-xl">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
            © 2024 trungntgym. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-zinc-300">
            <a href="#" className="hover:text-brand transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-[#fcfcf9] selection:bg-brand selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Classes />
        <WorkoutSchedule />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
