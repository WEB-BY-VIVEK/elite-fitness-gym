import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import TestimonialV2 from "@/src/components/ui/testimonial-v2";
import FAQsThree from "@/src/components/ui/faqs-three";
import { ImageComparisonSlider } from "@/src/components/ui/image-comparison-slider-horizontal";
import { 
  Dumbbell, 
  MessageCircle, 
  Menu, 
  X, 
  Award, 
  Users, 
  ShieldCheck, 
  Monitor, 
  HeartPulse, 
  Beef, 
  Zap, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ChevronDown,
  ChevronUp,
  Instagram,
  Facebook,
  Twitter,
  ArrowRight
} from "lucide-react";

// --- Components ---

const Banner = () => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 5, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      if (timeLeft.seconds > 0) {
        setTimeLeft(prev => ({ ...prev, seconds: prev.seconds - 1 }));
      } else if (timeLeft.minutes > 0) {
        setTimeLeft(prev => ({ minutes: prev.minutes - 1, seconds: 59 }));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  return (
    <div className="bg-[#CCFF00] text-black text-[10px] sm:text-xs font-black uppercase tracking-widest py-2 px-4 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-6 z-[60] sticky top-0 border-b border-black/10">
      <span className="text-center">⚡ Join Today & Get Free Personal Training Session</span>
      <div className="flex items-center gap-2">
        <span>Ends In:</span>
        <span className="font-mono bg-black text-white px-2 py-0.5 rounded">00:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}</span>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Plans", href: "#pricing" },
    { name: "Trainers", href: "#trainers" },
    { name: "Gallery", href: "#gallery" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "top-0 px-0" : "top-10 sm:top-12 px-4"}`}>
      <div className={`mx-auto max-w-7xl relative ${scrolled ? "rounded-none bg-black/90 backdrop-blur-md shadow-2xl border-b border-zinc-800" : "rounded-2xl bg-zinc-900/90 backdrop-blur-md border border-zinc-800 shadow-xl"}`}>
        <div className="flex justify-between items-center h-16 sm:h-20 px-4 sm:px-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-[#CCFF00] flex items-center justify-center rounded-sm">
              <div className="w-4 h-4 bg-black rotate-45"></div>
            </div>
            <div className="text-lg sm:text-xl font-black tracking-tighter italic">ELITE<span className="text-[#CCFF00]">FITNESS</span></div>
          </div>
          
          <div className="hidden lg:flex gap-6 text-[10px] font-black uppercase tracking-wider text-zinc-400">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="hover:text-[#CCFF00] transition-colors">{link.name}</a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
              className="hidden sm:block border-2 border-[#CCFF00] text-[#CCFF00] px-6 py-2 text-xs font-black uppercase hover:bg-[#CCFF00] hover:text-black transition-all"
            >
              Book Trial
            </button>
            <button className="lg:hidden text-[#CCFF00]" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-zinc-900 border-t border-zinc-800 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4 text-sm font-black uppercase tracking-widest text-zinc-400">
                {navLinks.map(link => (
                  <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="hover:text-[#CCFF00] py-2 border-b border-zinc-800 last:border-0">{link.name}</a>
                ))}
                <button 
                  onClick={() => { setIsOpen(false); document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-[#CCFF00] text-black py-4 mt-2 font-black uppercase rounded-sm"
                >
                  Book Free Trial
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

const BMICalculator = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (weight && height) {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      const bmi = w / (h * h);
      setResult(parseFloat(bmi.toFixed(1)));
      
      if (bmi < 18.5) setCategory("Underweight");
      else if (bmi < 25) setCategory("Healthy");
      else if (bmi < 30) setCategory("Overweight");
      else setCategory("Obese");
    }
  };

  return (
    <div className="bg-[#CCFF00] rounded-2xl p-8 text-black flex flex-col h-full shadow-lg">
      <h3 className="text-sm font-black uppercase tracking-widest mb-6 border-b border-black/10 pb-2">BMI Calculator</h3>
      <div className="space-y-4 mb-6">
        <div>
          <label className="text-[10px] font-black uppercase mb-1 block opacity-60">Weight (kg)</label>
          <input 
            type="number" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-black/5 border-b-2 border-black/20 p-2 text-xl font-black focus:outline-none focus:border-black transition-colors"
          />
        </div>
        <div>
          <label className="text-[10px] font-black uppercase mb-1 block opacity-60">Height (cm)</label>
          <input 
            type="number" 
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-black/5 border-b-2 border-black/20 p-2 text-xl font-black focus:outline-none focus:border-black transition-colors"
          />
        </div>
      </div>
      <button 
        onClick={calculateBMI}
        className="w-full bg-black text-white text-xs font-black uppercase py-4 rounded-sm hover:scale-[1.02] active:scale-95 transition-all mb-4"
      >
        Calculate Now
      </button>
      
      {result && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/10 p-4 rounded-lg text-center"
        >
          <div className="text-4xl font-black italic">{result}</div>
          <div className="text-xs font-bold uppercase tracking-widest">{category}</div>
        </motion.div>
      )}
      
      <div className="mt-auto pt-4 text-center opacity-40 text-[10px] font-bold">
        Healthy Range: 18.5 - 24.9
      </div>
    </div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    goal: "Weight Loss",
    time: "Morning",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*New Appointment Inquiry*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Goal:* ${formData.goal}%0A*Preferred Time:* ${formData.time}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/7840079264?text=${text}`, '_blank');
  };

  return (
    <div id="appointment" className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 h-full flex flex-col">
      <h3 className="text-white text-xs font-black uppercase tracking-widest mb-6 italic">Book Free Trial</h3>
      <form onSubmit={handleSubmit} className="space-y-4 flex-grow flex flex-col">
        <input 
          required
          placeholder="FULL NAME"
          className="w-full bg-black border-2 border-zinc-800 p-3 text-xs font-black focus:outline-none focus:border-[#CCFF00] transition-colors placeholder:text-zinc-600"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input 
          required
          placeholder="PHONE NUMBER"
          className="w-full bg-black border-2 border-zinc-800 p-3 text-xs font-black focus:outline-none focus:border-[#CCFF00] transition-colors placeholder:text-zinc-600"
          value={formData.phone}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
        />
        <div className="grid grid-cols-2 gap-4">
          <select 
            className="bg-black border-2 border-zinc-800 p-3 text-[10px] font-black focus:outline-none focus:border-[#CCFF00] transition-colors"
            value={formData.goal}
            onChange={(e) => setFormData({...formData, goal: e.target.value})}
          >
            <option>Weight Loss</option>
            <option>Muscle Gain</option>
            <option>General Fitness</option>
            <option>Body Building</option>
          </select>
          <select 
            className="bg-black border-2 border-zinc-800 p-3 text-[10px] font-black focus:outline-none focus:border-[#CCFF00] transition-colors"
            value={formData.time}
            onChange={(e) => setFormData({...formData, time: e.target.value})}
          >
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
        </div>
        <textarea 
          placeholder="YOUR MESSAGE (OPTIONAL)"
          rows={3}
          className="w-full bg-black border-2 border-zinc-800 p-3 text-xs font-black focus:outline-none focus:border-[#CCFF00] transition-colors placeholder:text-zinc-600 resize-none"
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        />
        <button type="submit" className="w-full bg-[#CCFF00] text-black p-4 text-sm font-black uppercase rounded-sm hover:scale-[1.02] active:scale-95 transition-all mt-auto flex items-center justify-center gap-2">
          Submit via WhatsApp <ArrowRight size={18} />
        </button>
      </form>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [showExitPopup, setShowExitPopup] = useState(false);

  useEffect(() => {
    const lastClosed = localStorage.getItem("popupLastClosed");
    const twentyThreeMinutes = 23 * 60 * 1000; // 1,380,000 ms
    const now = Date.now();

    let initialTimer: any;
    let repeatTimer: any;

    const triggerPopup = () => {
      setShowExitPopup(true);
    };

    if (!lastClosed || (now - parseInt(lastClosed, 10) >= twentyThreeMinutes)) {
      // Show offer popup after a short 1.5 second delay on page load
      initialTimer = setTimeout(triggerPopup, 1500);
    } else {
      // Schedule the next trigger for the remaining time of 23 minutes
      const timeElapsed = now - parseInt(lastClosed, 10);
      const timeRemaining = twentyThreeMinutes - timeElapsed;
      repeatTimer = setTimeout(triggerPopup, timeRemaining);
    }

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(repeatTimer);
    };
  }, []);

  const handleClosePopup = () => {
    setShowExitPopup(false);
    localStorage.setItem("popupLastClosed", Date.now().toString());

    // Schedule to trigger again after 23 minutes
    setTimeout(() => {
      setShowExitPopup(true);
    }, 23 * 60 * 1000);
  };

  return (
    <div id="home" className="min-h-screen bg-[#050505] text-white">
      <Banner />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-10">
        
        {/* Layout Pattern: Responsive Bento Grid */}
        <div className="grid grid-cols-12 gap-4 auto-rows-min">
          
          {/* HERO GRID ITEM */}
          <div className="col-span-12 lg:col-span-8 row-span-2 relative min-h-[350px] sm:min-h-[500px] rounded-3xl overflow-hidden border border-zinc-800 group shadow-2xl">
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/40 to-transparent p-6 sm:p-12 flex flex-col justify-end">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black italic uppercase leading-[0.85] mb-4">
                  Transform <span className="text-[#CCFF00]">Your Body</span>,<br/>Transform Your Life
                </h1>
                <p className="text-zinc-300 max-w-md text-sm sm:text-base font-medium mb-8 leading-relaxed">
                  Join Elite Fitness Gym - The best in your city with professional trainers and state-of-the-art infrastructure.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-[#CCFF00] text-black px-8 py-4 font-black uppercase text-sm rounded-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(204,255,0,0.3)]">Join Now</button>
                  <button onClick={() => window.open('https://wa.me/7840079264', '_blank')} className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 font-black uppercase text-sm rounded-sm hover:bg-white/20 transition-all">WhatsApp Us</button>
                </div>
              </motion.div>
            </div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center sm:scale-110 group-hover:scale-100 transition-transform duration-1000 opacity-60"></div>
          </div>

          {/* BMI CALCULATOR GRID ITEM */}
          <div className="col-span-12 md:col-span-6 lg:col-span-4 row-span-2">
            <BMICalculator />
          </div>

          {/* ABOUT SECTION (Spans 12 for Bento flow) */}
          <div id="about" className="col-span-12 lg:col-span-6 p-8 sm:p-12 bg-zinc-900 rounded-3xl border border-zinc-800 flex flex-col justify-center">
            <h2 className="text-[#CCFF00] text-sm font-black uppercase tracking-[0.2em] mb-6 italic">About Elite Fitness</h2>
            <div className="space-y-6">
              <p className="text-2xl sm:text-3xl font-black italic uppercase leading-none">5+ Years of <span className="text-zinc-600">Pure Fitness Excellence</span></p>
              <p className="text-sm text-zinc-400 font-medium leading-relaxed">
                Elite Fitness Gym is built on the foundation of results and hygiene. We provide separate timings for men & women, certified professional trainers, and modern imported machines for the ultimate workout experience.
              </p>
              <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Zap size={18} className="text-[#CCFF00]" />
                    <span className="text-[10px] font-black uppercase">Certified Coaches</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={18} className="text-[#CCFF00]" />
                    <span className="text-[10px] font-black uppercase">Hygienic Space</span>
                  </div>
              </div>
            </div>
          </div>

          {/* WHY CHOOSE US (GRID ICONS) */}
          <div className="col-span-12 lg:col-span-6 p-8 sm:p-12 bg-zinc-900 border border-zinc-800 rounded-3xl grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { icon: Users, label: "Trainers" },
              { icon: Zap, label: "Machines" },
              { icon: ShieldCheck, label: "Hygiene" },
              { icon: HeartPulse, label: "Support" },
              { icon: Beef, label: "Nutrition" },
              { icon: Award, label: "Results" },
              { icon: Clock, label: "Flexible" },
              { icon: Monitor, label: "Digital" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center justify-center gap-2 group cursor-default">
                <div className="p-4 rounded-2xl bg-black border border-zinc-800 group-hover:border-[#CCFF00] transition-colors shadow-lg">
                  <item.icon className="text-zinc-400 group-hover:text-[#CCFF00] transition-colors" size={24} />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-white transition-colors">{item.label}</span>
              </div>
            ))}
          </div>

          {/* SERVICES FULL WIDTH */}
          <div id="services" className="col-span-12 p-8 sm:p-12 bg-zinc-900 rounded-3xl border border-zinc-800">
             <div className="flex flex-col sm:flex-row justify-between items-end gap-6 mb-12">
               <div>
                  <h2 className="text-[#CCFF00] text-sm font-black uppercase tracking-[0.2em] mb-2 italic">Our Programs</h2>
                  <p className="text-4xl sm:text-5xl font-black italic uppercase leading-none">Unleash <span className="text-zinc-600">Potential</span></p>
               </div>
               <div className="hidden sm:block text-[10px] font-bold text-zinc-500 max-w-xs text-right">Comprehensive fitness solutions tailored to your specific goals and body type.</div>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                {[
                  'Aerobics', 'CrossFit', 'Cycling', 'Zumba', 'Yoga', 'HIIT', 
                  'Kickboxing', 'Boxing', 'MMA', 'Strength', 'Cardio', 'Diet Coaching'
                ].map((service) => (
                   <div key={service} className="p-4 sm:p-6 bg-black rounded-2xl border border-zinc-800 hover:border-[#CCFF00] transition-all group flex flex-col items-center justify-center text-center gap-2 hover:-translate-y-1">
                      <Dumbbell className="text-zinc-800 group-hover:text-[#CCFF00] mb-2 transition-colors" size={20} />
                      <span className="text-[10px] font-black uppercase tracking-tighter sm:tracking-tight group-hover:text-[#CCFF00]">{service}</span>
                   </div>
                ))}
             </div>
          </div>

          {/* PRICING SECTION */}
          <div id="pricing" className="col-span-12 lg:col-span-8 p-8 sm:p-12 bg-zinc-900 rounded-3xl border border-zinc-800 h-full">
            <h3 className="text-[#CCFF00] text-xs font-black uppercase tracking-widest mb-8 italic">Choose Your Plan</h3>
            <div className="grid sm:grid-cols-2 gap-4">
               {[
                 { name: 'Basic (1M)', price: '₹1499', color: 'zinc-700' },
                 { name: 'Standard (3M)', price: '₹3999', color: 'zinc-700' },
                 { name: 'Popular (6M)', price: '₹6999', color: '[#CCFF00]', highlight: true },
                 { name: 'Premium (1Y)', price: '₹11999', color: 'zinc-700' }
               ].map((plan, i) => (
                 <div key={i} className={`p-6 rounded-2xl border ${plan.highlight ? 'bg-[#CCFF00] border-transparent text-black' : 'bg-black/40 border-zinc-800 text-white'} flex justify-between items-center group transition-all hover:scale-[1.01]`}>
                    <div>
                      <div className={`text-[10px] font-black uppercase ${plan.highlight ? 'text-black/60' : 'text-zinc-500'}`}>{plan.name}</div>
                      <div className="text-3xl font-black italic">{plan.price}</div>
                    </div>
                    <button className={`px-4 py-2 text-[10px] font-black uppercase rounded shadow-sm ${plan.highlight ? 'bg-black text-white' : 'bg-[#CCFF00] text-black'} hover:scale-105 active:scale-95 transition-all`}>
                      Join
                    </button>
                 </div>
               ))}
            </div>
            <div className="mt-8 pt-8 border-t border-zinc-800/50 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {['FREE DIET GUIDE', 'GROUP CLASSES', 'LOCKER ACCESS', 'TRAINER SUPPORT'].map(feat => (
                  <div key={feat} className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[#CCFF00]" />
                    <span className="text-[8px] font-black uppercase text-zinc-500">{feat}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* TRAINERS MINI GRID */}
          <div id="trainers" className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-4">
             <div className="col-span-2 bg-zinc-900 border border-zinc-800 p-6 rounded-3xl flex flex-col justify-center">
                <h3 className="text-white text-xs font-black uppercase italic mb-2 tracking-widest">Our Pros</h3>
                <p className="text-sm text-zinc-500 font-bold">Elite trainers to guide your journey with precision.</p>
             </div>
             {[
               { name: 'ARUN KUMAR', role: 'Strength', img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop' },
               { name: 'SHILPA S.', role: 'Wellness', img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop' }
             ].map((trainer, i) => (
                <div key={i} className="relative aspect-square rounded-3xl overflow-hidden border border-zinc-800 group">
                   <img src={trainer.img} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 grayscale" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent p-4 flex flex-col justify-end">
                      <div className="text-xs font-black italic">{trainer.name}</div>
                      <div className="text-[10px] font-bold text-[#CCFF00] uppercase tracking-tighter">{trainer.role}</div>
                   </div>
                </div>
             ))}
          </div>

          {/* TRANSFORMATION SPOTLIGHT (BENTO ITEM) */}
          <div className="col-span-12 lg:col-span-12 p-8 sm:p-12 bg-zinc-900 rounded-3xl border border-zinc-800 relative overflow-hidden group">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="z-10">
                <h2 className="text-[#CCFF00] text-sm font-black uppercase tracking-[0.2em] mb-4 italic">Transformation Spotlight</h2>
                <h3 className="text-4xl sm:text-5xl font-black italic uppercase leading-[0.9] mb-6">
                  FROM <span className="text-zinc-600">DREAMER</span> <br/>
                  TO <span className="text-white underline decoration-[#CCFF00] underline-offset-8">ACHIEVER</span>
                </h3>
                <p className="text-zinc-400 text-sm font-medium leading-relaxed mb-8 max-w-sm">
                  Our members don't just workout — they transform. Slide to see how precision training and dedication results in pure power.
                </p>
                <div className="flex items-center gap-6">
                  <div>
                    <div className="text-2xl font-black italic">12KG</div>
                    <div className="text-[10px] font-black uppercase text-zinc-500">Weight Lost</div>
                  </div>
                  <div className="w-px h-10 bg-zinc-800"></div>
                  <div>
                    <div className="text-2xl font-black italic">6 MONTHS</div>
                    <div className="text-[10px] font-black uppercase text-zinc-500">Duration</div>
                  </div>
                </div>
              </div>
              <div className="aspect-[4/5] sm:aspect-video rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl relative shadow-[#CCFF00]/5">
                <ImageComparisonSlider 
                   leftImage="https://images.unsplash.com/photo-1573879541250-58ae8b322b40?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                   rightImage="https://images.unsplash.com/flagged/photo-1568650247635-0e4af0ea4968?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                   altLeft="Before Transformation"
                   altRight="After Transformation"
                   initialPosition={40}
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded text-[8px] font-black uppercase text-white pointer-events-none">Before</div>
                <div className="absolute top-4 right-4 bg-[#CCFF00] px-3 py-1 rounded text-[8px] font-black uppercase text-black pointer-events-none">After</div>
              </div>
            </div>
          </div>

          {/* GALLERY MESH */}
          <div id="gallery" className="col-span-12 lg:col-span-4 h-full"> 
             <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl h-full flex flex-col gap-4 overflow-hidden relative">
                <h3 className="text-[#CCFF00] text-xs font-black uppercase tracking-widest mb-2 italic">Gallery</h3>
                <div className="grid grid-cols-2 gap-2 flex-grow overflow-hidden rounded-2xl relative">
                  <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 cursor-zoom-in" />
                  <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 cursor-zoom-in" />
                  <img src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 cursor-zoom-in" />
                  <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 cursor-zoom-in" />
                </div>
                <button className="text-[10px] font-black uppercase text-center mt-2 group flex items-center justify-center gap-2">View 50+ Photos <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></button>
             </div>
          </div>

          {/* TESTIMONIALS (ANIMATED V2) */}
          <div className="col-span-12 rounded-3xl overflow-hidden border border-zinc-800 bg-black/20">
            <TestimonialV2 />
          </div>

          {/* CONTACT & MAP */}
          <div id="contact" className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-center">
                <h3 className="text-[#CCFF00] text-xs font-black uppercase tracking-widest mb-6 italic">Visit Us</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-black rounded-xl border border-zinc-800 flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-zinc-400" />
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest mb-1">Location</div>
                      <div className="text-xs text-zinc-500 font-medium leading-relaxed">Elite Fitness, 123 Power Street, Fit City, Delhi 110001</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-black rounded-xl border border-zinc-800 flex items-center justify-center flex-shrink-0">
                      <Clock size={18} className="text-zinc-400" />
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest mb-1">Hours</div>
                      <div className="text-xs text-zinc-500 font-medium">Mon-Sat: 5AM–11PM<br/>Sun: 7AM–5PM</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-black rounded-xl border border-zinc-800 flex items-center justify-center flex-shrink-0">
                      <Phone size={18} className="text-zinc-400" />
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest mb-1">Call/Support</div>
                      <div className="text-xs text-zinc-500 font-medium">+91 78400 79264<br/>yougym@gmail.com</div>
                    </div>
                  </div>
                </div>
             </div>
             <div className="h-full min-h-[300px] border border-zinc-800 rounded-3xl overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.9126297380!2d77.2065!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x3720524581c6615d!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  loading="lazy"
                ></iframe>
             </div>
          </div>

          {/* FAQ SECTION (ADVANCED ACCORDION) */}
          <div id="faq" className="col-span-12">
              <FAQsThree />
          </div>

          <div className="col-span-12 p-1 border-t border-zinc-900"></div>

          <div className="col-span-12 lg:col-span-12">
            <ContactForm />
          </div>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-900 border-t border-zinc-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#CCFF00] flex items-center justify-center rounded-sm">
                <div className="w-4 h-4 bg-black rotate-45"></div>
              </div>
              <div className="text-xl font-black tracking-tighter italic uppercase text-white">Elite<span className="text-[#CCFF00]">Fitness</span></div>
            </div>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-zinc-500">
               <a href="#" className="hover:text-white transition-colors">Privacy</a>
               <a href="#" className="hover:text-white transition-colors">Terms</a>
               <a href="#" className="hover:text-white transition-colors">Careers</a>
               <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
            <div className="flex gap-4">
               {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors cursor-pointer">
                    <Icon size={16} />
                  </div>
               ))}
            </div>
          </div>
          <div className="text-center text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em]">
             © 2026 ELITE FITNESS GYM. BUILT FOR CHAMPIONS. DESIGNED TO TRANSFORM.
          </div>
        </div>
      </footer>

      {/* FLOATING ACTION BUTTONS */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
         <motion.a 
           whileHover={{ scale: 1.1 }}
           whileTap={{ scale: 0.9 }}
           href="https://wa.me/7840079264" 
           target="_blank" 
           className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl animate-pulse"
         >
           <MessageCircle size={28} />
         </motion.a>
      </div>

      {/* EXIT POPUP */}
      <AnimatePresence>
        {showExitPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#CCFF00] p-10 rounded-3xl max-w-md w-full relative text-black text-center shadow-[0_0_50px_rgba(204,255,0,0.4)]"
            >
              <button 
                onClick={handleClosePopup}
                className="absolute top-4 right-4 p-2 hover:bg-black/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
              <h2 className="text-4xl sm:text-5xl font-black italic uppercase leading-none mb-4">EXCLUSIVE OFFER! <span className="opacity-40">⚡</span></h2>
              <p className="text-sm font-bold uppercase tracking-tight mb-8">Get Your Free 1-Day Trial Pass Instantly. Enter Your Details Now!</p>
              <button 
                onClick={() => { handleClosePopup(); document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="w-full bg-black text-white p-4 font-black uppercase text-sm rounded hover:scale-105 active:scale-95 transition-all shadow-xl"
              >
                Claim Free Trial
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
