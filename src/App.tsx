/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import lightningBolt from './assets/images/regenerated_image_1778033303759.png';
import heroPortrait from './assets/images/regenerated_image_1777971017491.jpg';
import awardPortrait from './assets/images/regenerated_image_1778034244014.png';
import familyMember from './assets/images/regenerated_image_1778034240458.jpg';
import awardIcon from './assets/images/regenerated_image_1778034689015.png';
import sparkleIcon from './assets/images/regenerated_image_1778035293952.png';
import smileIcon from './assets/images/regenerated_image_1778036614726.png';
import contactGraphic from './assets/images/regenerated_image_1778036766497.png';
import projectImage1 from './assets/images/regenerated_image_1778061125892.png';
import projectImage2 from './assets/images/regenerated_image_1778082603774.png';
import projectImage3 from './assets/images/regenerated_image_1778084075747.png';
import projectImage4 from './assets/images/regenerated_image_1778084553799.png';
import { 
  ArrowUpRight, 
  Smile, 
  Star, 
  MapPin, 
  GraduationCap, 
  CheckCircle2, 
  Zap, 
  Github, 
  Linkedin, 
  Layout, 
  Code, 
  Smartphone,
  Sparkles,
  MousePointer2,
  X,
  ShieldCheck,
  Send,
  Search,
  PenTool,
  Lightbulb
} from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

const featuredWorks = [
  { id: "01", title: "Quantum", category: "Brand Strategy & Product Design", year: "2024", image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=800" },
  { id: "02", title: "Cubekit", category: "Brand Identity & Product Design", year: "2024", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800" },
  { id: "03", title: "Ephemeral", category: "Brand Identity & Product Design", year: "2024", image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=800" },
  { id: "04", title: "Warpspeed", category: "Brand Identity & Product Design", year: "2024", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800" },
  { id: "05", title: "Magnolia", category: "Brand Strategy & Web Design", year: "2024", image: "https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&q=80&w=800" },
  { id: "06", title: "Global Bank", category: "Digital Transformation & Design System", year: "2024", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800" },
];

const projects = [
  {
    id: 1,
    title: "Remittance mobile app",
    tag: "{Ant International}",
    availability: "Full time",
    description: "Led the design of the WorldFirst & Alipay app across multiple markets, balancing regional business requirements with seamless user experiences. Design to code for review and A/B testing.",
    image: projectImage1,
    extraProjects: "WorldFirst, Alipay CN, Alipay+ HK",
    availableOn: "iOS/Android"
  },
  {
    id: 2,
    title: "Bettr website",
    tag: "{Ant International}",
    availability: "Full time",
    description: "Financial services and technology website. In charge the entire website from concept - flow - design",
    image: projectImage2,
    extraProjects: "Bettr",
    availableOn: "Browser"
  },
  {
    id: 3,
    title: "Mortgage web and app",
    tag: "{RHB Bank}",
    availability: "Full time",
    description: "For customers and internal staff to ensure customers can smoothly proceed with their application while internal staff can complete their daily tasks",
    image: projectImage3,
    extraProjects: "RHB Mortgage",
    availableOn: "iOS/Android"
  },
  {
    id: 4,
    title: "Travel app and web",
    tag: "{BXC}",
    availability: "Freelance",
    description: "In charge of entire travel website and app from flow - final design",
    image: projectImage4,
    extraProjects: "Travel web and app",
  },
];

const workflowSteps = [
  {
    number: "01",
    title: "Research & Discovery",
    items: "Business requirements · Competitor analysis",
  },
  {
    number: "02",
    title: "Define & Analyse",
    items: "Problem definition · UX challenges · Design goals",
  },
  {
    number: "03",
    title: "User Flow",
    items: "User journey · Navigation · Edge cases",
  },
  {
    number: "04",
    title: "Review & Iteration",
    items: "Feedback · Validation · Refinement",
  },
  {
    number: "05",
    title: "Handoff & Support",
    items: "Specifications · Developer handoff · QA",
  },
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const itemsContainerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [translateXEnd, setTranslateXEnd] = useState("-45%");
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);

  useEffect(() => {
    if (activeProjectId === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProjectId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProjectId]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    
    const calculateTranslation = () => {
      if (itemsContainerRef.current) {
        const scrollWidth = itemsContainerRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        
        if (viewportWidth >= 1024) {
          // The container is centered within 1280px via px-[calc((100vw-1280px)/2)]
          const padding = Math.max(0, (viewportWidth - 1280) / 2);
          const contentWidth = scrollWidth - (2 * padding);
          
          // We want the scroll to end showing the 4th project reaching the right edge of the 1280px inner bounds
          const usableWidth = Math.min(viewportWidth, 1280);
          const scrollDistance = contentWidth - usableWidth;
          
          const percentage = (scrollDistance / scrollWidth) * 100;
          setTranslateXEnd(`-${percentage}%`);
        }
      }
    };

    checkMobile();
    calculateTranslation();
    
    const handleResize = () => {
      checkMobile();
      calculateTranslation();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const { scrollYProgress: horizontalScrollProgress } = useScroll({
    target: horizontalSectionRef,
    offset: ["start start", "end end"]
  });

  // Calculate the horizontal translation. 
  // Custom calculated percentage ensures visibility on 1280px and minimal space on 1920px.
  const x = useTransform(horizontalScrollProgress, [0, 1], ["0%", translateXEnd]);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100/50" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative pt-[14.5rem] pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center text-[#292929]">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative mb-24"
          >
            {/* UI/UX Figma Selection Box */}
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 md:translate-x-0 md:-left-8 rotate-[-12deg] z-20">
              <div className="relative border-2 border-[#1C47C6] px-6 py-2 bg-white">
                {/* Selection Handles */}
                <div className="absolute -top-[5px] -left-[5px] w-[10px] h-[10px] bg-white border-2 border-[#1C47C6]"></div>
                <div className="absolute -top-[5px] -right-[5px] w-[10px] h-[10px] bg-white border-2 border-[#1C47C6]"></div>
                <div className="absolute -bottom-[5px] -left-[5px] w-[10px] h-[10px] bg-white border-2 border-[#1C47C6]"></div>
                <div className="absolute -bottom-[5px] -right-[5px] w-[10px] h-[10px] bg-white border-2 border-[#1C47C6]"></div>
                <span className="text-3xl md:text-5xl font-display font-bold text-[#1C47C6] tracking-widest uppercase">UI/UX</span>
              </div>
            </div>
            
            <h1 className="text-[17vw] md:text-[180px] font-display font-bold tracking-tighter leading-[0.85] relative whitespace-nowrap">
              {/* Yellow label for 2026 - moved lower and more right to avoid blocking text */}
              <div className="absolute -bottom-12 left-12 md:-bottom-6 md:left-32 rotate-[12deg] bg-[#FFE600] px-4 md:px-8 py-3 rounded-full z-20">
                <span className="text-[18px] md:text-[22px] leading-none font-stylish text-black tracking-tighter block">2026</span>
              </div>
              
              <span className="relative z-10">P</span>
              <span className="relative z-10">ort</span>
              <span className="inline-block relative z-10">
                <span className="font-stylish font-normal lowercase">f</span>
              </span>
              <span className="relative z-10">olio</span>
            </h1>

            {/* Cursor and Name Label - repositioned further right to follow user request */}
            <div className="absolute -bottom-24 right-[10%] flex flex-col items-start z-30 pointer-events-none">
               <motion.div 
                 className="relative z-40"
                 animate={{ 
                   rotate: [0, -5, 5, -5, 5, 0],
                   scale: [1, 1.05, 1.05, 1]
                 }}
                 transition={{ 
                   duration: 2, 
                   repeat: Infinity, 
                   repeatDelay: 3,
                   ease: "easeInOut"
                 }}
               >
                 <MousePointer2 size={32} className="text-[#1C47C6] fill-[#1C47C6]" />
               </motion.div>
               <div className="bg-[#1C47C6] text-white px-5 py-2 rounded-full flex items-center justify-center shadow-lg ml-6 -mt-3 relative z-30 border-0">
                 <span className="text-lg md:text-xl font-display font-medium tracking-tight whitespace-nowrap">Isaac Tan *</span>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-32 flex flex-col items-center"
          >
            <p className="text-lg md:text-xl font-display font-medium">Independent designer from Malaysia</p>
          </motion.div>

          {/* Polaroid Image Stack */}
          <div className="mt-16 relative h-[500px] md:h-[700px] w-full max-w-5xl flex items-center justify-center z-20 -mb-40 md:-mb-80">
            {/* Left Polaroid */}
            <motion.div 
              style={{ x: isMobile ? -60 : -280, rotate: -6, y: isMobile ? 40 : 80 }}
              whileHover={{ y: isMobile ? 30 : 60, rotate: -2, scale: 1.05 }}
              className="absolute bg-white p-2 md:p-3 pb-6 md:pb-8 polaroid-shadow rounded-sm z-10 w-44 md:w-80"
              animate={{ 
                x: isMobile ? [-60, -65, -60] : [-280, -290, -280], 
                y: isMobile ? [40, 45, 40] : [80, 90, 80] 
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="bg-gray-100 aspect-square overflow-hidden mb-2">
                <div className="w-full h-full bg-[#E5E5E5] flex flex-col items-start justify-center p-4 md:p-8 text-left">
                  <div className="font-handwriting text-black leading-tight">
                    <div className="flex flex-col items-start scale-75 md:scale-90 origin-left mb-1">
                      <span className="text-xl md:text-2xl font-bold tracking-tight">NEW!</span>
                      <span className="text-lg md:text-xl ml-3 md:ml-4 -mt-2 inline-block rotate-180">^</span>
                    </div>
                    <p className="text-[10px] md:text-[14px] font-medium">Add a new photo!<br />But... do we <span className="italic underline underline-offset-4 font-bold">need</span> it?</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Center Polaroid */}
            <motion.div 
              style={{ zIndex: 30, y: 0 }}
              whileHover={{ y: -20, scale: 1.05 }}
              className="absolute bg-white p-2 md:p-4 pb-8 md:pb-12 polaroid-shadow rounded-sm w-56 md:w-[480px]"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <div className="bg-gray-100 aspect-square overflow-hidden mb-2 md:mb-4">
                <img src={heroPortrait} alt="Isaac holding his certificates at Ant International" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex justify-center -rotate-6 -mt-6 md:-mt-8 relative z-10">
                <p className="font-handwriting text-[#2D54E5] text-[24px] md:text-[48px] font-bold tracking-tight">Me, 2026</p>
              </div>
            </motion.div>

            {/* Right Polaroid */}
            <motion.div 
              style={{ x: isMobile ? 60 : 280, rotate: 8, y: isMobile ? 30 : 60 }}
              whileHover={{ y: isMobile ? 10 : 40, rotate: 4, scale: 1.05 }}
              className="absolute bg-white p-2 md:p-3 pb-4 md:pb-6 polaroid-shadow rounded-sm z-20 w-44 md:w-80"
              animate={{ 
                x: isMobile ? [60, 65, 60] : [280, 295, 280], 
                y: isMobile ? [30, 35, 30] : [60, 75, 60] 
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="bg-gray-100 aspect-square overflow-hidden mb-2 md:mb-4">
                <img src={familyMember} alt="Dog" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <p className="font-handwriting text-black text-[12px] md:text-[16px] text-right pr-2 mt-2">Family member</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="pt-40 pb-[120px] md:pt-72 px-6 bg-[#141414] text-white">
        <div className="max-w-7xl mx-auto">
          {/* Top Header Part */}
          <div className="mb-24 md:mb-[250px]">
            <p className="text-[18px] tracking-widest font-bold text-[#A1A1A1] mb-8">About me</p>
            <h2 className="text-6xl md:text-[120px] font-display font-bold leading-[0.9] tracking-tighter mb-12">
              <span className="font-handwriting font-normal italic">Hey</span>, I&apos;m Isaac <img 
                src={lightningBolt || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='%23FACC15' stroke='%23FACC15' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M13 2L3 14h9l-1 8 10-12h-9l1-8z'%3E%3C/path%3E%3C/svg%3E"} 
                alt="Lightning bolt" 
                className="inline-block w-12 h-12 md:w-20 md:h-20 object-contain ml-2 animate-pulse" 
                referrerPolicy="no-referrer" 
              />
            </h2>
            <div className="flex flex-wrap gap-6 text-xs md:text-sm font-bold tracking-widest uppercase opacity-100 mt-16">
              <span>Malaysia</span>
              <span className="opacity-20">/</span>
              <span>Segi University (2014-2016)</span>
            </div>
          </div>

          {/* Bottom Content Part */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-0 items-start">
            <div className="flex items-start max-w-sm w-full">
              <p className="text-xl md:text-2xl font-display font-medium leading-tight text-white opacity-100">Love solving problems.</p>
            </div>
            <div className="max-w-sm w-full">
              <p className="text-base md:text-lg leading-relaxed opacity-60">
                Passionate about balancing aesthetics and usability while delivering designs that align with both user needs and business goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Award Section */}
      <section className="pt-16 pb-32 px-6 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
          <div className="flex-1">
            <p className="text-[18px] tracking-widest font-bold text-[#7F7F7F] mb-4">Award</p>
            <div className="relative inline-flex items-center">
              <h2 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] text-[#292929]">Feature <span className="font-stylish">Award</span></h2>
              <img 
                src={sparkleIcon} 
                alt="Sparkle Icon" 
                className="w-12 h-12 md:w-16 md:h-16 rotate-12 object-contain -mt-6 ml-1" 
                referrerPolicy="no-referrer" 
              />
            </div>
            
            <div className="pt-12 space-y-6">
              <div className="flex items-center gap-8">
                <img 
                  src={awardIcon} 
                  alt="Award Icon" 
                  className="w-10 h-auto object-contain"
                  referrerPolicy="no-referrer" 
                />
                <div>
                    <p className="text-[18px] font-bold text-[#7F7F7F] tracking-tight leading-none">2025 Red Dot Design Award</p>
                   <p className="text-[32px] font-display font-bold text-[#292929]">Alipay+ Remittance</p>
                </div>
              </div>
              <p className="text-[18px] text-primary leading-relaxed">
                Alipay+ Remittance uses a localised design tailored to the language, symbols and customs of different cultures. 
                This allows users from abroad to send money easily and securely using familiar digital wallets, while flexible 
                options for receiving payments such as bank transfers or cash withdrawals make the service accessible to users of all ages.
              </p>
            </div>
          </div>
          
          <div className="flex-1 relative group flex justify-center md:justify-end">
            <img 
              src={awardPortrait} 
              alt="Isaac with Award" 
              className="max-w-full h-auto group-hover:scale-105 transition-transform duration-700" 
              referrerPolicy="no-referrer" 
            />
          </div>
        </div>
      </section>

      {/* Design Projects Section Header */}
      <section id="work" className="pt-32 pb-20 px-6 bg-[#000] text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-start items-start gap-10 md:gap-32">
          <div>
            <p className="text-[18px] tracking-widest font-bold text-[#A1A1A1] mb-4">My works</p>
            <div className="relative">
              <h2 className="text-6xl md:text-8xl font-display font-bold leading-[0.8]">
                <span className="block">Design</span>
                <span className="font-stylish block">projects</span>
              </h2>
              <img 
                src={smileIcon} 
                alt="Smile Icon" 
                className="absolute top-0 -right-8 md:-right-16 w-8 h-8 md:w-12 md:h-12 object-contain" 
                referrerPolicy="no-referrer" 
              />
            </div>
            <div className="flex gap-4 text-sm font-bold tracking-widest uppercase pt-20">
              <span className="text-white">Full time</span>
              <span className="text-white opacity-20">/</span>
              <span className="text-white">Freelance</span>
            </div>
          </div>
          <div className="max-w-2xl md:pt-[44px]">
            <p className="text-[18px] opacity-60 leading-relaxed font-normal">
              I enjoy turning complex ideas into seamless interfaces through a balance of creativity, strategy, and user-centered thinking.
              From research and wireframes to polished UI and interaction design — it&apos;s about understanding people, improving experiences, 
              and bringing ideas to life with clarity and purpose.
            </p>
          </div>
        </div>
      </section>



      {/* Projects Carousel - Linked to Scroll */}
      <section ref={horizontalSectionRef} className="relative h-auto lg:h-[300vh] bg-[#000]">
        <div className="relative lg:sticky top-0 h-auto lg:h-screen flex flex-col overflow-hidden px-6 pb-20 pt-12 lg:pt-16">
          {/* Global Progress Bar (Top of Screen) */}
          <div className="absolute top-0 left-0 right-0 h-[4px] bg-white/5 z-100 hidden lg:block" />
          <motion.div 
            style={{ scaleX: horizontalScrollProgress }}
            className="absolute top-0 left-0 right-0 h-[4px] bg-[#F8FF79] origin-left z-101 hidden lg:block"
          />

          <motion.div 
            ref={itemsContainerRef}
            style={{ x: isMobile ? 0 : x }}
            className="flex flex-col lg:flex-row gap-12 lg:px-[calc((100vw-1280px)/2)] lg:min-w-max"
          >
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx * 0.1 
                }}
                className="group flex-none w-full max-w-xl mx-auto lg:mx-0 lg:w-[550px] flex flex-col gap-6"
              >
                <div
                  onClick={() => {
                    if (project.id === 1 || project.id === 2 || project.id === 3) {
                      setActiveProjectId(project.id);
                    }
                  }}
                  onKeyDown={(e) => {
                    if ((project.id === 1 || project.id === 2 || project.id === 3) && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setActiveProjectId(project.id);
                    }
                  }}
                  role={(project.id === 1 || project.id === 2 || project.id === 3) ? 'button' : undefined}
                  tabIndex={(project.id === 1 || project.id === 2 || project.id === 3) ? 0 : undefined}
                  aria-label={(project.id === 1 || project.id === 2 || project.id === 3) ? `View ${project.title}` : undefined}
                  className={`relative aspect-[16/10] bg-[#111] overflow-hidden rounded-sm shadow-2xl ${(project.id === 1 || project.id === 2 || project.id === 3) ? 'cursor-pointer' : ''}`}
                >
                   <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out" 
                      referrerPolicy="no-referrer"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                   <div className="absolute bottom-8 left-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                       <ArrowUpRight size={18} className="text-white" />
                     </div>
                     <span className="text-xs font-bold uppercase tracking-widest text-white">
                       {(project.id === 1 || project.id === 2 || project.id === 3) ? 'VIEW PROJECT' : 'View project not unvailable'}
                     </span>
                   </div>
                </div>
                
                <div className="px-2 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center font-bold tracking-tight">
                      <span className="text-[#1C47C6]">{'{'}</span>
                      <span className="text-[18px] text-white mx-1">{project.tag.replace(/[{}]/g, '')}</span>
                      <span className="text-[#1C47C6]">{'}'}</span>
                    </div>
                    <div className="h-1 w-1 rounded-full bg-white/20" />
                    <span className="text-[16px] font-medium text-[#7F7F7F] tracking-widest">{project.availability}</span>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-[28px] font-display font-bold tracking-wide text-white transition-colors duration-500">
                      {project.title}
                    </h3>
                    <p className="text-white/40 text-lg leading-relaxed max-w-xl font-light">
                      {project.description}
                    </p>
                    <div className="space-y-1.5 pt-2">
                      <p className="text-[16px] leading-relaxed">
                        <span className="text-[#7F7F7F]">Projects</span>
                        <span className="text-white"> — {project.extraProjects}</span>
                      </p>
                      {project.availableOn && (
                        <p className="text-[16px] leading-relaxed">
                          <span className="text-[#7F7F7F]">Available on</span>
                          <span className="text-white"> {project.availableOn}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      
      {/* Skills Pill Row */}
      <div className="bg-[#F8FF79] py-12 overflow-hidden">
        <div className="flex w-max animate-infinite-scroll">
          {[1, 2, 3, 4].map((group) => (
            <div key={group} className="flex gap-20 px-10">
              {[
                { icon: Layout, label: "Wireframe" },
                { icon: Smartphone, label: "App & Web design" },
                { icon: Code, label: "Design to code" },
                { icon: Sparkles, label: "User research" },
              ].map((skill, i) => (
                <div key={`${group}-${i}`} className="flex items-center gap-4 group">
                  <skill.icon className="text-black w-6 h-6 group-hover:scale-125 transition-transform" />
                  <span className="text-2xl font-display font-bold text-black group-hover:scale-100 transition-transform inline-block">{skill.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>



      {/* Footer / CTA Section */}
      <section id="contact" className="w-full bg-white px-6 py-16 md:py-[130px] flex flex-col items-center">
        <div className="max-w-7xl w-full flex flex-col items-start gap-12 md:gap-[78px]">
          <div className="flex flex-col md:flex-row items-start justify-start gap-8 md:gap-4">
            <div className="flex flex-col items-start gap-4">
            <div className="text-[18px] tracking-widest font-bold font-sans text-[#7F7F7F]">
                Let&apos;s make an impact
              </div>
              <h2 className="text-5xl md:text-[80px] font-bold leading-tight md:leading-[80px] text-[#292929] font-sans tracking-tight">
                Let&apos;s create something <br />
                <span className="text-[#1C47C6] font-stylish">extraordinary</span> together.
              </h2>
            </div>
            
            {/* Decorative Graphic matched to portfolio.png */}
            <div className="w-[60px] h-[60px] md:w-[74px] md:h-[68px] mt-4 md:mt-10 shrink-0">
               <img 
                 src={contactGraphic} 
                 alt="Decorative Graphic" 
                 className="w-full h-full object-contain" 
                 referrerPolicy="no-referrer" 
               />
            </div>
          </div>

          <motion.button
            onClick={() => window.location.href = 'mailto:Isaacjm11@hotmail.com'}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-black text-white px-12 py-4 rounded-full flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span className="text-lg font-semibold font-sans">Email me is</span>
            <span className="text-3xl font-stylish lowercase mt-1">FREE</span>
          </motion.button>
        </div>
      </section>

      {/* Footer Bottom */}
      <footer className="py-12 px-8 border-t border-primary/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm font-medium text-[#7F7F7F]">© 2026 Isaac Tan. All rights preserved.</p>
          <p className="text-sm font-medium text-[#7F7F7F]">Created by Google AI Studio</p>
          <div className="flex items-center gap-6">
            <a href="https://github.com/isaacjm11" target="_blank" rel="noopener noreferrer" className="opacity-40 hover:opacity-100 transition-opacity"><Github size={20} /></a>
            <a href="https://my.linkedin.com/in/isaacjm11" target="_blank" rel="noopener noreferrer" className="opacity-40 hover:opacity-100 transition-opacity"><Linkedin size={20} /></a>
          </div>
        </div>
      </footer>

      {/* Mobbin-style Near-Fullscreen Modal */}
      <AnimatePresence>
        {activeProjectId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setActiveProjectId(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Project details"
          >
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full h-full max-w-[1440px] ${(activeProjectId === 2 || activeProjectId === 3) ? 'bg-[#111111]' : 'bg-[#08002E]'} border border-white/10 rounded-2xl md:rounded-3xl shadow-2xl overflow-y-auto`}
            >
              <div className="sticky top-5 md:top-6 z-20 flex justify-end px-5 md:px-6 h-0 overflow-visible pointer-events-none">
                <button
                  type="button"
                  onClick={() => setActiveProjectId(null)}
                  aria-label="Close modal"
                  className="pointer-events-auto w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-md border border-white/15 text-white/90 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {activeProjectId === 1 && (
                <>
              {/* Case Study Header */}
              <div className="relative w-full">
                <div className="relative w-full aspect-[16/10] max-h-[72vh] overflow-hidden bg-[#08002E]">
                  <img
                    src="./assets/aistudio/Desktop_-_1_6172809d.png"
                    alt="WorldFirst Remittance Mobile App"
                    className="w-full h-full object-cover object-[50%_35%]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08002E] via-[#08002E]/40 to-transparent pointer-events-none" />
                </div>

                {/* Intro Title & Subtitle */}
                <div className="max-w-4xl mx-auto px-6 sm:px-10 md:px-12 pt-12 pb-0 md:pt-[120px] md:pb-0 text-center">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight">
                    Send money abroad easily
                  </h2>
                  <p className="mt-4 text-base sm:text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-2xl mx-auto">
                    Add money, send and receive your money. Manage your account all in one place.
                  </p>
                </div>

                {/* Case Study Sections */}
                <div className="max-w-5xl mx-auto px-6 sm:px-10 md:px-12">
                  {/* Project Summary */}
                  <div className="mt-16 pt-16 md:mt-[60px] md:pt-[60px] border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start">
                    <div className="md:col-span-4">
                      <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-white leading-snug">
                        Project Summary
                      </h3>
                    </div>
                    <div className="md:col-span-8 space-y-5 text-base sm:text-lg text-white/65 font-light leading-relaxed">
                      <p>
                        The goal of this project was to design an intuitive international money transfer experience that enables users to send money abroad conveniently and securely.
                      </p>
                      <p>
                        The experience focuses on simplifying the transfer process, improving fee and exchange rate transparency, reducing user uncertainty, and providing clear transaction updates from the moment a transfer is initiated until the recipient receives the funds.
                      </p>
                    </div>
                  </div>

                  {/* Background & Business Context */}
                  <div className="mt-16 pt-16 md:mt-[60px] md:pt-[60px] border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start">
                    <div className="md:col-span-4">
                      <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-white leading-snug">
                        Background &amp; Business Context
                      </h3>
                    </div>
                    <div className="md:col-span-8 space-y-5 text-base sm:text-lg text-white/65 font-light leading-relaxed">
                      <p>
                        International money transfers are an important financial service for people who need to send money across borders.
                      </p>
                      <p>
                        However, traditional remittance experiences can involve complicated processes, unclear fees, unpredictable transfer times, and limited visibility into transaction progress.
                      </p>
                      <p>
                        To address these challenges, the app introduces an integrated remittance feature that allows users to initiate and manage international transfers directly from their mobile devices.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pay Send Track Visual - Full Width */}
                <div className="w-full mt-16 md:mt-[120px] bg-white">
                  <img
                    src="./assets/aistudio/image_1_714_25d7f86a.png"
                    alt="Pay, Send, and Track international money transfers"
                    className="w-full h-auto block"
                  />
                </div>

                {/* Design Workflow Section */}
                <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12 pt-16 pb-0 md:pt-[120px] md:pb-0">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start md:items-end">
                    <h3 className="md:col-span-9 text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight text-left">
                      Discovering Problems, Designing Possibilities.
                    </h3>
                    <p className="md:col-span-3 text-sm md:text-base text-white/60 font-light leading-relaxed text-left">
                      Connecting business goals with user needs through thoughtful design.
                    </p>
                  </div>
                </div>

                {/* Interlocking 5-Circle Orbital Roadmap on #08002E */}
                <div className="w-full overflow-x-clip mt-16 md:mt-[120px]">
                  {/* Desktop Open Orbital Canvas */}
                  <div className="hidden md:block relative w-full max-w-[1280px] mx-auto aspect-[1200/980]">
                    {/* Interlocking Large Fading Rings & #FF0051 Square Markers */}
                    <svg
                      viewBox="0 0 1200 980"
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                    >
                      <defs>
                        <linearGradient id="orbital-ring-1" x1="20%" y1="15%" x2="85%" y2="95%">
                          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="42%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="75%" stopColor="rgba(255,255,255,0.14)" />
                          <stop offset="100%" stopColor="rgba(255,255,255,0.28)" />
                        </linearGradient>
                        <linearGradient id="orbital-ring-2" x1="15%" y1="75%" x2="95%" y2="30%">
                          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="40%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="72%" stopColor="rgba(255,255,255,0.14)" />
                          <stop offset="100%" stopColor="rgba(255,255,255,0.28)" />
                        </linearGradient>
                        <linearGradient id="orbital-ring-3" x1="80%" y1="45%" x2="5%" y2="55%">
                          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="38%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="72%" stopColor="rgba(255,255,255,0.14)" />
                          <stop offset="100%" stopColor="rgba(255,255,255,0.28)" />
                        </linearGradient>
                        <linearGradient id="orbital-ring-4" x1="50%" y1="72%" x2="50%" y2="5%">
                          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="35%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="70%" stopColor="rgba(255,255,255,0.14)" />
                          <stop offset="100%" stopColor="rgba(255,255,255,0.28)" />
                        </linearGradient>
                        <linearGradient id="orbital-ring-5" x1="78%" y1="78%" x2="12%" y2="12%">
                          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="38%" stopColor="rgba(255,255,255,0)" />
                          <stop offset="72%" stopColor="rgba(255,255,255,0.14)" />
                          <stop offset="100%" stopColor="rgba(255,255,255,0.28)" />
                        </linearGradient>
                      </defs>

                      {/* 5 Large Interlocking Circular Rings */}
                      <circle cx="340" cy="140" r="320" fill="none" stroke="url(#orbital-ring-1)" strokeWidth="1.25" />
                      <circle cx="130" cy="620" r="290" fill="none" stroke="url(#orbital-ring-2)" strokeWidth="1.25" />
                      <circle cx="950" cy="330" r="340" fill="none" stroke="url(#orbital-ring-3)" strokeWidth="1.25" />
                      <circle cx="560" cy="840" r="295" fill="none" stroke="url(#orbital-ring-4)" strokeWidth="1.25" />
                      <circle cx="980" cy="830" r="250" fill="none" stroke="url(#orbital-ring-5)" strokeWidth="1.25" />

                      {/* Solid #FF0051 Square Markers Along Each Ring Circumference */}
                      {/* Circle 1 markers */}
                      <rect x="532.5" y="387.5" width="9" height="9" fill="#FF0051" />
                      <rect x="121.5" y="373.5" width="9" height="9" fill="#FF0051" fillOpacity="0.28" />
                      {/* Circle 2 markers */}
                      <rect x="401.5" y="525.5" width="9" height="9" fill="#FF0051" />
                      <rect x="215" y="340" width="9" height="9" fill="#FF0051" fillOpacity="0.28" />
                      {/* Circle 3 markers */}
                      <rect x="667.5" y="520.5" width="9" height="9" fill="#FF0051" />
                      <rect x="916" y="664" width="9" height="9" fill="#FF0051" fillOpacity="0.28" />
                      {/* Circle 4 markers */}
                      <rect x="445.5" y="562.5" width="9" height="9" fill="#FF0051" />
                      <rect x="774.5" y="638" width="9" height="9" fill="#FF0051" fillOpacity="0.28" />
                      {/* Circle 5 markers */}
                      <rect x="798.5" y="648.5" width="9" height="9" fill="#FF0051" />
                      <rect x="725.5" y="834" width="9" height="9" fill="#FF0051" fillOpacity="0.28" />
                    </svg>

                    {/* 5 Editorial Milestones Placed Inside the Rings */}
                    {[
                      { left: '24%', top: '10%', step: workflowSteps[0] },
                      { left: '67%', top: '27%', step: workflowSteps[1] },
                      { left: '8%', top: '53%', step: workflowSteps[2] },
                      { left: '40%', top: '68%', step: workflowSteps[3] },
                      { left: '73%', top: '71%', step: workflowSteps[4] },
                    ].map(({ left, top, step }) => (
                      <div
                        key={step.number}
                        style={{ left, top }}
                        className="absolute"
                      >
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/[0.06] border border-white/10">
                          <span className="w-1.5 h-1.5 bg-[#FF0051]" />
                          <span className="text-[11px] font-mono font-medium tracking-widest uppercase text-white/75">
                            STEP {step.number}
                          </span>
                        </div>
                        <h4 className="mt-9 lg:mt-11 text-xl lg:text-[26px] font-display font-medium tracking-tight text-white leading-tight max-w-[240px]">
                          {step.title}
                        </h4>
                        <p className="mt-2.5 text-xs lg:text-sm leading-relaxed text-white/55 font-light max-w-[230px]">
                          {step.items}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Mobile Stacked Orbital List */}
                  <div className="md:hidden px-6 space-y-12">
                    {workflowSteps.map((step) => (
                      <div key={step.number} className="relative pl-6 border-l border-white/15">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[4.5px] top-2.5 w-2 h-2 bg-[#FF0051]"
                        />
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/[0.06] border border-white/10">
                          <span className="w-1.5 h-1.5 bg-[#FF0051]" />
                          <span className="text-[11px] font-mono font-medium tracking-widest uppercase text-white/75">
                            STEP {step.number}
                          </span>
                        </div>
                        <h4 className="mt-5 text-xl font-display font-medium tracking-tight text-white">
                          {step.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-white/55 font-light">
                          {step.items}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Send Money Anywhere Full-Width Visual */}
                <div className="w-full mt-16 md:mt-[120px]">
                  <img
                    src="./assets/aistudio/Group_2_aba13988.png"
                    alt="WorldFirst — Send money anywhere. One account. More Control."
                    className="w-full h-auto block"
                  />
                </div>

                {/* Beyond Borders. Beyond Limits. Section */}
                <div className="w-full pt-16 pb-20 md:pt-[120px] md:pb-[120px]">
                  <div className="max-w-4xl mx-auto px-6 sm:px-10 md:px-12 text-center">
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight md:whitespace-nowrap">
                      Beyond Borders. Beyond Limits.
                    </h3>
                    <p className="mt-4 text-base sm:text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-2xl mx-auto">
                      Empowering people to move money globally with greater simplicity and confidence.
                    </p>
                  </div>

                  {/* Full-Width Showcase Image on #08002E */}
                  <div className="w-full mt-8 md:mt-12">
                    <img
                      src="./assets/aistudio/2Desktop_-_1_4e901d44.png"
                      alt="WorldFirst global business account, personal zero-fee transfer, and local wallet payouts"
                      className="w-full h-auto block"
                    />
                  </div>
                </div>

                {/* Problem & Solution Section on #08002E */}
                <div className="relative w-full text-white overflow-hidden pb-20 md:pb-[120px]">
                  {/* Header - Left-Right Split Matching Discovering Problems */}
                  <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start md:items-end">
                      <h3 className="md:col-span-9 text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight text-left">
                        Simplifying Complexity, One Experience at a Time
                      </h3>
                      <p className="md:col-span-3 text-sm md:text-base text-white/60 font-light leading-relaxed text-left">
                        Tackling usability challenges with thoughtful solutions that make sending money abroad easier and more intuitive.
                      </p>
                    </div>
                  </div>

                  {/* Connected Problem & Solution Architecture */}
                  <div className="relative w-full mt-16 md:mt-[120px]">
                    {/* Subtle Orbital Ring Background (Desktop) */}
                    <div
                      aria-hidden="true"
                      className="hidden md:block pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-[210px] w-[760px] lg:w-[960px] aspect-square z-0"
                    >
                      <svg viewBox="0 0 960 960" fill="none" className="w-full h-full">
                        <defs>
                          <linearGradient id="problemSolutionOrbitFade" x1="480" y1="0" x2="480" y2="860" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
                            <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.12" />
                            <stop offset="86%" stopColor="#FFFFFF" stopOpacity="0.04" />
                            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="480"
                          cy="480"
                          r="476"
                          stroke="url(#problemSolutionOrbitFade)"
                          strokeWidth="1.25"
                        />
                        {/* Top, Left, and Right Orbit Square Markers */}
                        <rect x="475" y="-1" width="10" height="10" rx="1.5" fill="rgba(255,255,255,0.16)" />
                        <rect x="0" y="438" width="10" height="10" rx="1.5" fill="rgba(255,255,255,0.16)" />
                        <rect x="950" y="438" width="10" height="10" rx="1.5" fill="rgba(255,255,255,0.16)" />
                      </svg>
                    </div>

                    {/* Desktop 3-Column Connected Architecture */}
                    <div className="hidden md:grid relative z-10 max-w-[1240px] mx-auto px-6 lg:px-12 grid-cols-3 gap-6 lg:gap-12 items-start">
                      {/* Left Column: PROBLEM 1 */}
                      <div className="flex flex-col items-center">
                        <div className="flex flex-col items-center">
                          <div className="h-[58px] border-l border-dashed border-white/20" />
                          <div className="w-1.5 h-1.5 rounded-full bg-white/30 -mt-[3px]" />
                        </div>

                        <div className="w-full max-w-[340px] h-[390px] lg:h-[420px] rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm p-7 lg:p-8 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 bg-[#FF0051] inline-block shrink-0" />
                              <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/55">
                                PROBLEM 1
                              </span>
                            </div>
                            <h4 className="mt-6 text-[22px] lg:text-[25px] font-normal tracking-[-0.02em] leading-[1.22] text-white">
                              Simplifying the Way People Send Money
                            </h4>
                          </div>
                          <p className="text-[13px] lg:text-[13.5px] leading-[1.6] text-white/65 font-normal">
                            Users may struggle with money transfers due to complex steps, unclear exchange rates, hidden fees, and uncertainty about when their money will arrive.
                          </p>
                        </div>
                      </div>

                      {/* Center Column: Dashed Line + SOLUTION */}
                      <div className="flex flex-col items-center relative">
                        <div className="relative flex flex-col items-center w-full">
                          <div className="h-[396px] border-l border-dashed border-white/20" />
                          <div className="w-1.5 h-1.5 rounded-full bg-white/30 -mt-[3px]" />
                        </div>

                        <div className="w-full max-w-[340px] rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm p-7 lg:p-8 flex flex-col justify-between min-h-[410px]">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 bg-[#4ADE80] inline-block shrink-0" />
                              <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/55">
                                SOLUTION
                              </span>
                            </div>
                            <h4 className="mt-6 text-[22px] lg:text-[25px] font-normal tracking-[-0.02em] leading-[1.22] text-white">
                              Less Complexity, More Confidence
                            </h4>
                          </div>

                          <div className="mt-10">
                            <div className="flex items-start gap-3.5 pb-5 border-b border-white/10">
                              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-white/85 mt-0.5">
                                <ShieldCheck className="w-[17px] h-[17px]" strokeWidth={1.6} />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[13.5px] font-medium text-white leading-snug">
                                  Guided Verification Journey
                                </div>
                                <p className="text-[12px] text-white/60 leading-relaxed mt-1">
                                  A guided verification journey with clear instructions and progress visibility.
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start gap-3.5 pt-5">
                              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-white/85 mt-0.5">
                                <Send className="w-[16px] h-[16px]" strokeWidth={1.6} />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[13.5px] font-medium text-white leading-snug">
                                  Streamlined Transfer Experience
                                </div>
                                <p className="text-[12px] text-white/60 leading-relaxed mt-1">
                                  A streamlined transfer experience with transparent pricing and clear transaction details.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Column: PROBLEM 2 */}
                      <div className="flex flex-col items-center">
                        <div className="flex flex-col items-center">
                          <div className="h-[58px] border-l border-dashed border-white/20" />
                          <div className="w-1.5 h-1.5 rounded-full bg-white/30 -mt-[3px]" />
                        </div>

                        <div className="w-full max-w-[340px] h-[390px] lg:h-[420px] rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm p-7 lg:p-8 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 bg-[#FF0051] inline-block shrink-0" />
                              <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/55">
                                PROBLEM 2
                              </span>
                            </div>
                            <h4 className="mt-6 text-[22px] lg:text-[25px] font-normal tracking-[-0.02em] leading-[1.22] text-white">
                              Making Verification Feel Effortless
                            </h4>
                          </div>
                          <p className="text-[13px] lg:text-[13.5px] leading-[1.6] text-white/65 font-normal">
                            Users may find the eKYC process confusing and time-consuming due to multiple verification steps, unclear instructions, and document submission requirements.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Stacked Layout */}
                    <div className="md:hidden relative z-10 px-6 space-y-6">
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-7 space-y-8">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#FF0051] inline-block shrink-0" />
                            <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/55">
                              PROBLEM 1
                            </span>
                          </div>
                          <h4 className="mt-4 text-[22px] font-normal tracking-[-0.02em] leading-[1.22] text-white">
                            Simplifying the Way People Send Money
                          </h4>
                        </div>
                        <p className="text-[13.5px] leading-[1.6] text-white/65">
                          Users may struggle with money transfers due to complex steps, unclear exchange rates, hidden fees, and uncertainty about when their money will arrive.
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-7 space-y-8">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#FF0051] inline-block shrink-0" />
                            <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/55">
                              PROBLEM 2
                            </span>
                          </div>
                          <h4 className="mt-4 text-[22px] font-normal tracking-[-0.02em] leading-[1.22] text-white">
                            Making Verification Feel Effortless
                          </h4>
                        </div>
                        <p className="text-[13.5px] leading-[1.6] text-white/65">
                          Users may find the eKYC process confusing and time-consuming due to multiple verification steps, unclear instructions, and document submission requirements.
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-7">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-[#4ADE80] inline-block shrink-0" />
                          <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/55">
                            SOLUTION
                          </span>
                        </div>
                        <h4 className="mt-4 text-[22px] font-normal tracking-[-0.02em] leading-[1.22] text-white">
                          Less Complexity, More Confidence
                        </h4>

                        <div className="mt-8">
                          <div className="flex items-start gap-3.5 pb-5 border-b border-white/10">
                            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-white/85 mt-0.5">
                              <ShieldCheck className="w-[17px] h-[17px]" strokeWidth={1.6} />
                            </div>
                            <div>
                              <div className="text-[13.5px] font-medium text-white">Guided Verification Journey</div>
                              <p className="text-[12px] text-white/60 leading-relaxed mt-1">
                                A guided verification journey with clear instructions and progress visibility.
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3.5 pt-5">
                            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-white/85 mt-0.5">
                              <Send className="w-[16px] h-[16px]" strokeWidth={1.6} />
                            </div>
                            <div>
                              <div className="text-[13.5px] font-medium text-white">Streamlined Transfer Experience</div>
                              <p className="text-[12px] text-white/60 leading-relaxed mt-1">
                                A streamlined transfer experience with transparent pricing and clear transaction details.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Understanding the Needs Behind Every Journey Section (#0E0539) */}
                <div className="w-full bg-[#0E0539] text-white py-20 md:py-[120px]">
                  <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                    {/* Left-Aligned Title */}
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight text-left max-w-3xl">
                      Understanding the Needs Behind Every Journey
                    </h3>

                    {/* Staggered 2-Card Insight Composition */}
                    <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-10 items-start">
                      {/* INSIGHT 01 (Top-Left) */}
                      <div className="md:col-span-5 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-sm p-7 sm:p-8 lg:p-9 min-h-[340px] lg:min-h-[370px] flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#FF0051] shadow-[0_0_10px_rgba(255,0,81,0.75)] inline-block shrink-0" />
                            <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/55">
                              INSIGHT 01
                            </span>
                          </div>
                          <h4 className="mt-6 text-[22px] lg:text-[26px] font-normal tracking-[-0.02em] leading-[1.24] text-white">
                            Speed and Reliability Matter
                          </h4>
                        </div>

                        <div className="mt-14">
                          <div className="flex items-baseline gap-2.5 flex-wrap">
                            <span className="text-5xl lg:text-[54px] font-light tracking-[-0.03em] text-white leading-none tabular-nums">
                              86%
                            </span>
                            <span className="text-[12px] lg:text-[13px] text-white/55 font-normal">
                              / fast and predictable transfers
                            </span>
                          </div>

                          {/* Luminous Gradient Progress Bar (86%) */}
                          <div className="mt-7 relative h-3 rounded-full bg-white/[0.07] border border-white/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] flex items-center">
                            {/* Soft Outer Bloom */}
                            <motion.div
                              initial={{ width: '0%' }}
                              whileInView={{ width: '86%' }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                              className="absolute left-0 top-1/2 -translate-y-1/2 h-5 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#C026D3] to-[#FF0051] blur-md opacity-65 pointer-events-none"
                            />
                            {/* Crisp Luminous Core Fill */}
                            <motion.div
                              initial={{ width: '0%' }}
                              whileInView={{ width: '86%' }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                              className="relative h-full rounded-full bg-gradient-to-r from-[#6D28D9] via-[#D946EF] to-[#FF0051] shadow-[0_0_16px_rgba(255,0,81,0.55),0_0_28px_rgba(168,85,247,0.35)] overflow-hidden"
                            >
                              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/40" />
                            </motion.div>
                            {/* Dark Glowing Badge with #FF0051 Ring */}
                            <motion.div
                              initial={{ left: '0%', opacity: 0.5, scale: 0.9 }}
                              whileInView={{ left: '86%', opacity: 1, scale: 1 }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                              className="absolute -translate-x-1/2 w-11 h-11 rounded-full bg-[#0E0539] text-white border-[1.5px] border-[#FF0051] ring-4 ring-[#FF0051]/15 shadow-[0_0_18px_rgba(255,0,81,0.6),0_6px_18px_rgba(0,0,0,0.65)] flex items-center justify-center text-[11px] font-semibold tracking-tight tabular-nums select-none z-10"
                            >
                              86%
                            </motion.div>
                          </div>
                        </div>
                      </div>

                      {/* INSIGHT 02 (Staggered Lower-Right) */}
                      <div className="md:col-span-6 md:col-start-7 md:mt-[180px] lg:mt-[210px] rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-sm p-7 sm:p-8 lg:p-9 min-h-[320px] lg:min-h-[345px] flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#FF0051] shadow-[0_0_10px_rgba(255,0,81,0.75)] inline-block shrink-0" />
                            <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/55">
                              INSIGHT 02
                            </span>
                          </div>
                          <h4 className="mt-6 text-[22px] lg:text-[26px] font-normal tracking-[-0.02em] leading-[1.24] text-white max-w-md">
                            Accessibility and Language Preferences
                          </h4>
                        </div>

                        <div className="mt-14">
                          <div className="flex items-baseline gap-2.5 flex-wrap">
                            <span className="text-5xl lg:text-[54px] font-light tracking-[-0.03em] text-white leading-none tabular-nums">
                              54%
                            </span>
                            <span className="text-[12px] lg:text-[13px] text-white/55 font-normal">
                              / familiar language
                            </span>
                          </div>

                          {/* Luminous Gradient Progress Bar (54%) */}
                          <div className="mt-7 relative h-3 rounded-full bg-white/[0.07] border border-white/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] flex items-center">
                            {/* Soft Outer Bloom */}
                            <motion.div
                              initial={{ width: '0%' }}
                              whileInView={{ width: '54%' }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                              className="absolute left-0 top-1/2 -translate-y-1/2 h-5 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#C026D3] to-[#FF0051] blur-md opacity-65 pointer-events-none"
                            />
                            {/* Crisp Luminous Core Fill */}
                            <motion.div
                              initial={{ width: '0%' }}
                              whileInView={{ width: '54%' }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                              className="relative h-full rounded-full bg-gradient-to-r from-[#6D28D9] via-[#D946EF] to-[#FF0051] shadow-[0_0_16px_rgba(255,0,81,0.55),0_0_28px_rgba(168,85,247,0.35)] overflow-hidden"
                            >
                              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/40" />
                            </motion.div>
                            {/* Dark Glowing Badge with #FF0051 Ring */}
                            <motion.div
                              initial={{ left: '0%', opacity: 0.5, scale: 0.9 }}
                              whileInView={{ left: '54%', opacity: 1, scale: 1 }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                              className="absolute -translate-x-1/2 w-11 h-11 rounded-full bg-[#0E0539] text-white border-[1.5px] border-[#FF0051] ring-4 ring-[#FF0051]/15 shadow-[0_0_18px_rgba(255,0,81,0.6),0_6px_18px_rgba(0,0,0,0.65)] flex items-center justify-center text-[11px] font-semibold tracking-tight tabular-nums select-none z-10"
                            >
                              54%
                            </motion.div>
                          </div>
                        </div>
                      </div>

                      {/* INSIGHT 03 (Left, Same Column Placement as INSIGHT 01) */}
                      <div className="md:col-span-5 md:col-start-1 md:-mt-[100px] lg:-mt-[120px] rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-sm p-7 sm:p-8 lg:p-9 min-h-[340px] lg:min-h-[370px] flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#FF0051] shadow-[0_0_10px_rgba(255,0,81,0.75)] inline-block shrink-0" />
                            <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-white/55">
                              INSIGHT 03
                            </span>
                          </div>
                          <h4 className="mt-6 text-[22px] lg:text-[26px] font-normal tracking-[-0.02em] leading-[1.24] text-white">
                            Frequent Monthly Transfers
                          </h4>
                        </div>

                        <div className="mt-14">
                          <div className="flex items-baseline gap-2.5 flex-wrap">
                            <span className="text-5xl lg:text-[54px] font-light tracking-[-0.03em] text-white leading-none tabular-nums">
                              76%
                            </span>
                            <span className="text-[12px] lg:text-[13px] text-white/55 font-normal">
                              / monthly remittances
                            </span>
                          </div>

                          {/* Luminous Gradient Progress Bar (76%) */}
                          <div className="mt-7 relative h-3 rounded-full bg-white/[0.07] border border-white/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] flex items-center">
                            {/* Soft Outer Bloom */}
                            <motion.div
                              initial={{ width: '0%' }}
                              whileInView={{ width: '76%' }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                              className="absolute left-0 top-1/2 -translate-y-1/2 h-5 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#C026D3] to-[#FF0051] blur-md opacity-65 pointer-events-none"
                            />
                            {/* Crisp Luminous Core Fill */}
                            <motion.div
                              initial={{ width: '0%' }}
                              whileInView={{ width: '76%' }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                              className="relative h-full rounded-full bg-gradient-to-r from-[#6D28D9] via-[#D946EF] to-[#FF0051] shadow-[0_0_16px_rgba(255,0,81,0.55),0_0_28px_rgba(168,85,247,0.35)] overflow-hidden"
                            >
                              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/40" />
                            </motion.div>
                            {/* Dark Glowing Badge with #FF0051 Ring */}
                            <motion.div
                              initial={{ left: '0%', opacity: 0.5, scale: 0.9 }}
                              whileInView={{ left: '76%', opacity: 1, scale: 1 }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                              className="absolute -translate-x-1/2 w-11 h-11 rounded-full bg-[#0E0539] text-white border-[1.5px] border-[#FF0051] ring-4 ring-[#FF0051]/15 shadow-[0_0_18px_rgba(255,0,81,0.6),0_6px_18px_rgba(0,0,0,0.65)] flex items-center justify-center text-[11px] font-semibold tracking-tight tabular-nums select-none z-10"
                            >
                              76%
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Closing Thank You Section */}
                <div className="w-full bg-white text-[#08002E] py-24 md:py-[140px]">
                  <div className="max-w-4xl mx-auto px-6 sm:px-10 md:px-12 text-center">
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-[#08002E] leading-tight">
                      Thank you.
                    </h3>
                  </div>
                </div>
              </div>
                </>
              )}

              {activeProjectId === 2 && (
                <div className="w-full text-white">
                  {/* Header Image (sc1 1) - Clean Hard Bottom Edge */}
                  <div className="w-full overflow-hidden bg-[#111111]">
                    <img
                      src="./assets/aistudio/sc1_1_fe6dc5ee.png"
                      alt="Bettr financial technology website header preview"
                      className="w-full h-auto block"
                    />
                  </div>

                  {/* Project Overview Section (sc2 Layout with Bettr Content) */}
                  <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12 py-16 md:py-[120px]">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
                      {/* Left Side: Heading + Summary */}
                      <div className="md:col-span-6">
                        <div className="inline-flex items-start gap-2">
                          <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-white leading-tight">
                            Project Overview
                          </h2>
                          <span className="inline-flex items-center gap-1.5 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#7C3AED] inline-block" />
                            <span className="w-2 h-2 rounded-full bg-white inline-block" />
                          </span>
                        </div>
                        <p className="mt-6 text-base sm:text-lg text-white/75 font-light leading-relaxed max-w-lg">
                          Bettr is a financial technology company that provides innovative financial solutions to businesses. The project focuses on creating a digital experience that communicates its services, strengthens its brand presence and makes financial solutions easier for businesses to understand.
                        </p>
                      </div>

                      {/* Right Side: Project Metadata Table */}
                      <div className="md:col-span-5 md:col-start-8 w-full">
                        <div className="flex items-baseline gap-6 pb-5 border-b border-white/10">
                          <span className="text-sm sm:text-base text-white/45 font-light w-32 sm:w-36 shrink-0">
                            Project name
                          </span>
                          <span className="text-sm sm:text-base text-white/90 font-normal">
                            Bettr
                          </span>
                        </div>
                        <div className="flex items-baseline gap-6 py-5 border-b border-white/10">
                          <span className="text-sm sm:text-base text-white/45 font-light w-32 sm:w-36 shrink-0">
                            Project type
                          </span>
                          <span className="text-sm sm:text-base text-white/90 font-normal">
                            Web/ responsive
                          </span>
                        </div>
                        <div className="flex items-baseline gap-6 py-5 border-b border-white/10">
                          <span className="text-sm sm:text-base text-white/45 font-light w-32 sm:w-36 shrink-0">
                            Scope
                          </span>
                          <span className="text-sm sm:text-base text-white/90 font-normal">
                            Entire website UI/UX
                          </span>
                        </div>
                        <div className="flex items-baseline gap-6 pt-5">
                          <span className="text-sm sm:text-base text-white/45 font-light w-32 sm:w-36 shrink-0">
                            Published
                          </span>
                          <span className="text-sm sm:text-base text-white/90 font-normal">
                            2026
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* sc3 Two-Card Visual - Transparent Full-Width on #111111 */}
                  <div className="w-full pb-20 md:pb-[120px]">
                    <img
                      src="./assets/aistudio/sc3_24dd0d21.png"
                      alt="Bettr brand mark and business owners photography"
                      className="w-full h-auto block"
                    />
                  </div>

                  {/* Design Process Section (sc4 Style with Bettr Purple) */}
                  <div className="w-full pb-20 md:pb-[120px]">
                    {/* Header: Design Process + Purple/White Dots + Extending Rule */}
                    <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                      <div className="flex items-center gap-6">
                        <div className="inline-flex items-start gap-2 shrink-0">
                          <h3 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-white leading-tight">
                            Design Process
                          </h3>
                          <span className="inline-flex items-center gap-1.5 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#7C3AED] inline-block" />
                            <span className="w-2 h-2 rounded-full bg-white inline-block" />
                          </span>
                        </div>
                        <div className="flex-1 h-[1px] bg-white/15" />
                      </div>
                    </div>

                    {/* Desktop 6-Column Checkerboard Process Grid */}
                    <div className="hidden md:block relative w-full mt-12">
                      {/* Full-bleed subtle horizontal rules aligned to grid rows */}
                      <div className="max-w-[1360px] mx-auto px-8 lg:px-14">
                        {/* Top Spacer Row with Fading Vertical Grid Lines */}
                        <div className="grid grid-cols-6 h-16 lg:h-20 border-b border-white/[0.07]">
                          {[0, 1, 2, 3, 4, 5].map((col) => (
                            <div
                              key={`top-${col}`}
                              className={`relative h-full border-l border-white/[0.05] ${col === 5 ? 'border-r border-white/[0.05]' : ''}`}
                            />
                          ))}
                        </div>

                        {/* Row 1 of Steps: 1, 2, 3 in columns 1, 3, 5 */}
                        <div className="grid grid-cols-6 border-b border-white/[0.07]">
                          {/* Col 1: 1 Discovery */}
                          <div className="group/cell relative aspect-square border-l border-white/[0.07] bg-white/[0.015] hover:bg-white/[0.06] transition-colors duration-300 p-4 lg:p-5 flex items-center justify-center">
                            <span className="absolute -top-[2px] -left-[2px] w-[4px] h-[4px] rounded-full bg-white/80" />
                            <span className="absolute -top-[2px] -right-[2px] w-[4px] h-[4px] rounded-full bg-white/80" />
                            <span className="absolute -bottom-[2px] -left-[2px] w-[4px] h-[4px] rounded-full bg-white/80" />
                            <span className="absolute -bottom-[2px] -right-[2px] w-[4px] h-[4px] rounded-full bg-white/80" />
                            <span className="absolute top-3.5 left-4 text-xs text-white/40 group-hover/cell:text-white/70 transition-colors font-light">
                              1
                            </span>
                            <span className="text-sm lg:text-base font-normal text-white/90 text-center leading-snug">
                              Discovery
                            </span>
                          </div>

                          {/* Col 2: Empty */}
                          <div className="relative aspect-square border-l border-white/[0.07]" />

                          {/* Col 3: 2 Information Architecture */}
                          <div className="group/cell relative aspect-square border-l border-white/[0.07] bg-white/[0.015] hover:bg-white/[0.06] transition-colors duration-300 p-4 lg:p-5 flex items-center justify-center">
                            <span className="absolute -top-[2px] -left-[2px] w-[4px] h-[4px] rounded-full bg-white/80" />
                            <span className="absolute -top-[2px] -right-[2px] w-[4px] h-[4px] rounded-full bg-white/80" />
                            <span className="absolute -bottom-[2px] -left-[2px] w-[4px] h-[4px] rounded-full bg-white/80" />
                            <span className="absolute -bottom-[2px] -right-[2px] w-[4px] h-[4px] rounded-full bg-white/80" />
                            <span className="absolute top-3.5 left-4 text-xs text-white/40 group-hover/cell:text-white/70 transition-colors font-light">
                              2
                            </span>
                            <span className="text-sm lg:text-base font-normal text-white/90 text-center leading-snug">
                              Information Architecture
                            </span>
                          </div>

                          {/* Col 4: Empty */}
                          <div className="relative aspect-square border-l border-white/[0.07]" />

                          {/* Col 5: 3 Ideation */}
                          <div className="group/cell relative aspect-square border-l border-white/[0.07] bg-white/[0.015] hover:bg-white/[0.06] transition-colors duration-300 p-4 lg:p-5 flex items-center justify-center">
                            <span className="absolute -top-[2px] -left-[2px] w-[4px] h-[4px] rounded-full bg-white/80" />
                            <span className="absolute top-3.5 left-4 text-xs text-white/40 group-hover/cell:text-white/70 transition-colors font-light">
                              3
                            </span>
                            <span className="text-sm lg:text-base font-normal text-white/90 text-center leading-snug">
                              Ideation
                            </span>
                          </div>

                          {/* Col 6: Empty */}
                          <div className="relative aspect-square border-l border-r border-white/[0.07]" />
                        </div>

                        {/* Row 2 of Steps: 4, 5 in columns 2, 4 */}
                        <div className="grid grid-cols-6 border-b border-white/[0.07]">
                          {/* Col 1: Empty */}
                          <div className="relative aspect-square border-l border-white/[0.07]" />

                          {/* Col 2: 4 UI Design & Prototyping */}
                          <div className="group/cell relative aspect-square border-l border-white/[0.07] bg-[#2D2D2F] hover:bg-[#3A3A3E] transition-colors duration-300 p-4 lg:p-5 flex items-center justify-center">
                            <span className="absolute top-3.5 left-4 text-xs text-white/50 group-hover/cell:text-white/80 transition-colors font-light">
                              4
                            </span>
                            <span className="text-sm lg:text-base font-normal text-white text-center leading-snug">
                              UI Design &amp; Prototyping
                            </span>
                          </div>

                          {/* Col 3: Empty */}
                          <div className="relative aspect-square border-l border-white/[0.07]" />

                          {/* Col 4: 5 Handover & Delivery (Bettr Purple Highlight) */}
                          <div className="group/cell relative aspect-square border-l border-white/[0.07] bg-[#7C3AED] hover:bg-[#8B5CF6] transition-colors duration-300 p-4 lg:p-5 flex items-center justify-center">
                            <span className="absolute -top-[2px] -left-[2px] w-[4px] h-[4px] rounded-full bg-white/90" />
                            <span className="absolute -top-[2px] -right-[2px] w-[4px] h-[4px] rounded-full bg-white/90" />
                            <span className="absolute top-3.5 left-4 text-xs text-white/75 group-hover/cell:text-white transition-colors font-light">
                              5
                            </span>
                            <span className="text-sm lg:text-base font-medium text-white text-center leading-snug">
                              Handover &amp; Delivery
                            </span>
                          </div>

                          {/* Col 5: Empty */}
                          <div className="relative aspect-square border-l border-white/[0.07]" />

                          {/* Col 6: Empty */}
                          <div className="relative aspect-square border-l border-r border-white/[0.07]" />
                        </div>

                        {/* Bottom Spacer Row */}
                        <div className="grid grid-cols-6 h-16 lg:h-20">
                          {[0, 1, 2, 3, 4, 5].map((col) => (
                            <div
                              key={`bottom-${col}`}
                              className={`relative h-full border-l border-white/[0.05] ${col === 5 ? 'border-r border-white/[0.05]' : ''}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Mobile Grid */}
                    <div className="md:hidden px-6 mt-10 grid grid-cols-2 gap-3">
                      <div className="aspect-square border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] transition-colors p-4 relative flex items-center justify-center">
                        <span className="absolute top-3 left-3.5 text-xs text-white/40">1</span>
                        <span className="text-sm text-white/90 text-center">Discovery</span>
                      </div>
                      <div className="aspect-square border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] transition-colors p-4 relative flex items-center justify-center">
                        <span className="absolute top-3 left-3.5 text-xs text-white/40">2</span>
                        <span className="text-sm text-white/90 text-center">Information Architecture</span>
                      </div>
                      <div className="aspect-square border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] transition-colors p-4 relative flex items-center justify-center">
                        <span className="absolute top-3 left-3.5 text-xs text-white/40">3</span>
                        <span className="text-sm text-white/90 text-center">Ideation</span>
                      </div>
                      <div className="aspect-square border border-white/10 bg-[#2D2D2F] hover:bg-[#3A3A3E] transition-colors p-4 relative flex items-center justify-center">
                        <span className="absolute top-3 left-3.5 text-xs text-white/50">4</span>
                        <span className="text-sm text-white text-center">UI Design &amp; Prototyping</span>
                      </div>
                      <div className="col-span-2 py-10 border border-[#7C3AED] bg-[#7C3AED] hover:bg-[#8B5CF6] transition-colors p-4 relative flex items-center justify-center">
                        <span className="absolute top-3 left-3.5 text-xs text-white/75">5</span>
                        <span className="text-sm font-medium text-white text-center">Handover &amp; Delivery</span>
                      </div>
                    </div>
                  </div>

                  {/* Colours Section (Same Header Style as Design Process + sc5 Image) */}
                  <div className="w-full pb-20 md:pb-[120px]">
                    <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                      <div className="flex items-center gap-6">
                        <div className="inline-flex items-start gap-2 shrink-0">
                          <h3 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-white leading-tight">
                            Colours
                          </h3>
                          <span className="inline-flex items-center gap-1.5 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#7C3AED] inline-block" />
                            <span className="w-2 h-2 rounded-full bg-white inline-block" />
                          </span>
                        </div>
                        <div className="flex-1 h-[1px] bg-white/15" />
                      </div>

                      <div className="mt-12 md:mt-16 w-full">
                        <img
                          src="./assets/aistudio/sc5_bc476275.png"
                          alt="Bettr colour system including Inclusive Purple, Bettr Blue, Bettr Indigo, Bettr Black, Accent Blue, Grey, and White"
                          className="w-full h-auto block"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Website Preview Section (Same Title Style as Colours + sc7 Image) */}
                  <div className="w-full pb-20 md:pb-[120px]">
                    <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                      <div className="flex items-center gap-6">
                        <div className="inline-flex items-start gap-2 shrink-0">
                          <h3 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-white leading-tight">
                            Website Preview
                          </h3>
                          <span className="inline-flex items-center gap-1.5 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#7C3AED] inline-block" />
                            <span className="w-2 h-2 rounded-full bg-white inline-block" />
                          </span>
                        </div>
                        <div className="flex-1 h-[1px] bg-white/15" />
                      </div>

                      <div className="mt-12 md:mt-16 w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
                        <img
                          src="./assets/aistudio/sc7_eaa7aa02.png"
                          alt="Bettr full desktop and mobile website preview"
                          className="w-full h-auto block"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Roadmap Section (Same Style + sc8 Image) */}
                  <div className="w-full pb-20 md:pb-[120px]">
                    <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                      <div className="flex items-center gap-6">
                        <div className="inline-flex items-start gap-2 shrink-0">
                          <h3 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-white leading-tight">
                            Roadmap
                          </h3>
                          <span className="inline-flex items-center gap-1.5 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#7C3AED] inline-block" />
                            <span className="w-2 h-2 rounded-full bg-white inline-block" />
                          </span>
                        </div>
                        <div className="flex-1 h-[1px] bg-white/15" />
                      </div>

                      <div className="mt-12 md:mt-16 w-full">
                        <img
                          src="./assets/aistudio/sc8_4a828ba0.png"
                          alt="Bettr website information architecture roadmap"
                          className="w-full h-auto block"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tablet Showcase Section (sc6 Image Only) */}
                  <div className="w-full overflow-hidden bg-[#090809]">
                    <img
                      src="./assets/aistudio/sc6_c01c4c5a.png"
                      alt="Bettr website displayed on a handheld tablet"
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              )}

              {activeProjectId === 3 && (
                <div className="w-full bg-white">
                  <div className="relative w-full overflow-hidden">
                    <img
                      src="./assets/aistudio/Group_14_9df311c9.png"
                      alt="RHB Bank MyHome App - Making Home Financing Simpler Through Digital Experiences"
                      className="w-full h-auto block"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-14 sm:h-20 bg-gradient-to-t from-white via-white/90 to-transparent pointer-events-none" />
                  </div>

                  {/* Project Timeline Section (White Background + #6CCEE6 Accent) */}
                  <div className="w-full bg-white text-[#111111] py-20 md:py-[120px]">
                    <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                      {/* Left-Right Header Matching Discovering Problems (75/25 Split) */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start md:items-end">
                        <h2 className="md:col-span-9 text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-[#111111] leading-tight text-left">
                          Project Timeline
                        </h2>
                        <p className="md:col-span-3 text-sm md:text-base text-[#6B7280] font-normal leading-relaxed text-left">
                          The timeline is structured into phases, with each phase highlighting the tasks involved, their duration, and the outcomes.
                        </p>
                      </div>

                      {/* 3-Column Timeline Phases */}
                      <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0">
                        {/* Column 1: Research */}
                        <div className="md:pr-8 lg:pr-10 md:border-r md:border-[#E5E7EB]">
                          <div className="flex items-center justify-between">
                            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#6CCEE6] to-[#0067B1] flex items-center justify-center text-white">
                              <Search className="w-4 h-4" strokeWidth={1.8} />
                            </div>
                            <span className="text-base sm:text-lg font-normal text-[#6CCEE6]">
                              3-4 weeks
                            </span>
                          </div>

                          <h3 className="mt-8 text-2xl sm:text-3xl font-normal tracking-tight text-[#111111]">
                            Research
                          </h3>

                          <div className="mt-6 flex flex-wrap gap-2.5">
                            <span className="px-4 py-2.5 rounded-full bg-[#F3F4F6] text-[#111111] text-xs sm:text-[13px] font-normal leading-none">
                              User research
                            </span>
                            <span className="px-4 py-2.5 rounded-full bg-[#6CCEE6] text-white text-xs sm:text-[13px] font-normal leading-none">
                              Competitive analysis
                            </span>
                            <span className="px-4 py-2.5 rounded-full bg-[#F3F4F6] text-[#111111] text-xs sm:text-[13px] font-normal leading-none">
                              Site map
                            </span>
                            <span className="px-4 py-2.5 rounded-full bg-[#F3F4F6] text-[#111111] text-xs sm:text-[13px] font-normal leading-none">
                              User flow
                            </span>
                          </div>
                        </div>

                        {/* Column 2: Discovery (Staggered Lower) */}
                        <div className="md:px-8 lg:px-10 md:border-r md:border-[#E5E7EB] flex flex-col justify-between pt-8 md:pt-0 border-t md:border-t-0 border-[#E5E7EB]">
                          <div className="flex items-center justify-between">
                            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#6CCEE6] to-[#0067B1] flex items-center justify-center text-white">
                              <PenTool className="w-4 h-4" strokeWidth={1.8} />
                            </div>
                            <span className="text-base sm:text-lg font-normal text-[#6CCEE6]">
                              2-3 weeks
                            </span>
                          </div>

                          <div className="mt-8 md:mt-40">
                            <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#111111]">
                              Discovery
                            </h3>

                            <div className="mt-6 flex flex-wrap gap-2.5">
                              <span className="px-4 py-2.5 rounded-full bg-[#F3F4F6] text-[#111111] text-xs sm:text-[13px] font-normal leading-none">
                                Low-Fidelity
                              </span>
                              <span className="px-4 py-2.5 rounded-full bg-[#6CCEE6] text-white text-xs sm:text-[13px] font-normal leading-none">
                                High-Fidelity Mockups
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Column 3: Solution */}
                        <div className="md:pl-8 lg:pl-10 pt-8 md:pt-0 border-t md:border-t-0 border-[#E5E7EB]">
                          <div className="flex items-center justify-between">
                            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#6CCEE6] to-[#0067B1] flex items-center justify-center text-white">
                              <Lightbulb className="w-4 h-4" strokeWidth={1.8} />
                            </div>
                            <span className="text-base sm:text-lg font-normal text-[#6CCEE6]">
                              2-3 weeks
                            </span>
                          </div>

                          <h3 className="mt-8 text-2xl sm:text-3xl font-normal tracking-tight text-[#111111]">
                            Solution
                          </h3>

                          <div className="mt-6 flex flex-wrap gap-2.5">
                            <span className="px-4 py-2.5 rounded-full bg-[#F3F4F6] text-[#111111] text-xs sm:text-[13px] font-normal leading-none">
                              Interactive Prototype
                            </span>
                            <span className="px-4 py-2.5 rounded-full bg-[#6CCEE6] text-white text-xs sm:text-[13px] font-normal leading-none">
                              Test with Users
                            </span>
                            <span className="px-4 py-2.5 rounded-full bg-[#F3F4F6] text-[#111111] text-xs sm:text-[13px] font-normal leading-none">
                              Gather Feedback
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Studio Display Showcase with RHB Mortgage Screen (cs1) */}
                  <div className="relative w-full overflow-hidden bg-white">
                    <img
                      src="./assets/aistudio/image_260cb082.png"
                      alt="Desktop display mockup"
                      className="w-full h-auto block"
                    />
                    <div className="absolute left-[7.14%] top-[5.26%] w-[85.56%] h-[62.95%] overflow-hidden bg-white">
                      <img
                        src="./assets/aistudio/cs1_3c8bd024.png"
                        alt="RHB Mortgage instant approval website interface"
                        className="w-full h-full object-cover object-top block"
                      />
                    </div>
                  </div>

                  {/* User Flow Section (White Background + Minimal Neutral Grey Diagram) */}
                  <div className="w-full bg-white text-[#111111] py-20 md:py-[120px]">
                    <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                      <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-[#111111] leading-tight text-left">
                        User Flow
                      </h2>

                      {/* Desktop Horizontal Branching Flow (1120x320 Coordinate Space) */}
                      <div className="hidden md:block mt-14 lg:mt-20">
                        <div className="relative w-full aspect-[1120/320]">
                          <svg
                            viewBox="0 0 1120 320"
                            fill="none"
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full pointer-events-none"
                          >
                            <g stroke="#D4D4D8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              {/* Home -> Login */}
                              <path d="M 64 160 L 130 160 Q 152 160 152 138 L 152 98 Q 152 76 174 76 L 248 76" />
                              {/* Home -> Register */}
                              <path d="M 64 160 L 130 160 Q 152 160 152 182 L 152 222 Q 152 244 174 244 L 248 244" />

                              {/* Login -> Hub */}
                              <path d="M 248 76 L 326 76 Q 348 76 348 98 L 348 138 Q 348 160 370 160 L 420 160" />
                              {/* Register -> Hub */}
                              <path d="M 248 244 L 326 244 Q 348 244 348 222 L 348 182 Q 348 160 370 160 L 420 160" />

                              {/* Hub -> Mortgage Details */}
                              <path d="M 420 160 L 476 160 Q 498 160 498 138 L 498 98 Q 498 76 520 76 L 622 76" />
                              {/* Hub -> Calculator */}
                              <path d="M 420 160 L 476 160 Q 498 160 498 182 L 498 222 Q 498 244 520 244 L 622 244" />

                              {/* Calculator -> Check Result */}
                              <path d="M 622 244 L 838 244" />

                              {/* Mortgage Details -> Apply Loan */}
                              <path d="M 622 76 L 926 76 Q 948 76 948 98 L 948 138 Q 948 160 970 160 L 1052 160" />
                              {/* Check Result -> Apply Loan */}
                              <path d="M 838 244 L 926 244 Q 948 244 948 222 L 948 182 Q 948 160 970 160 L 1052 160" />
                            </g>
                          </svg>

                          {/* Home */}
                          <div
                            style={{ left: '5.714%', top: '50%' }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs lg:text-sm font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            Home
                          </div>

                          {/* Login */}
                          <div
                            style={{ left: '22.143%', top: '23.75%' }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs lg:text-sm font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            Login
                          </div>

                          {/* Register */}
                          <div
                            style={{ left: '22.143%', top: '76.25%' }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs lg:text-sm font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            Register
                          </div>

                          {/* Center Merge/Split Hub */}
                          <div
                            style={{ left: '37.5%', top: '50%' }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 w-14 h-14 lg:w-16 lg:h-16 rounded-2xl overflow-hidden shadow-[0_8px_20px_-6px_rgba(24,24,27,0.22)]"
                          >
                            <img
                              src="./assets/aistudio/Mask_group_7242a4ba.png"
                              alt="RHB hub"
                              className="w-full h-full object-cover block"
                            />
                          </div>

                          {/* Mortgage Details */}
                          <div
                            style={{ left: '55.536%', top: '23.75%' }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs lg:text-sm font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            Mortgage Details
                          </div>

                          {/* Calculator */}
                          <div
                            style={{ left: '55.536%', top: '76.25%' }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs lg:text-sm font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            Calculator
                          </div>

                          {/* Check Result */}
                          <div
                            style={{ left: '74.821%', top: '76.25%' }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs lg:text-sm font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            Check Result
                          </div>

                          {/* Apply Loan */}
                          <div
                            style={{ left: '93.929%', top: '50%' }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs lg:text-sm font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            Apply Loan
                          </div>
                        </div>
                      </div>

                      {/* Mobile Vertical Branching Flow */}
                      <div className="md:hidden mt-10 flex flex-col items-center">
                        <div className="px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-sm font-medium">
                          Home
                        </div>

                        <div className="w-[1.5px] h-5 bg-[#D4D4D8]" />
                        <div className="w-44 h-[1.5px] bg-[#D4D4D8]" />
                        <div className="w-44 flex justify-between">
                          <div className="w-[1.5px] h-4 bg-[#D4D4D8]" />
                          <div className="w-[1.5px] h-4 bg-[#D4D4D8]" />
                        </div>

                        <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                          <div className="flex justify-center">
                            <span className="px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-sm font-medium">
                              Login
                            </span>
                          </div>
                          <div className="flex justify-center">
                            <span className="px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-sm font-medium">
                              Register
                            </span>
                          </div>
                        </div>

                        <div className="w-44 flex justify-between">
                          <div className="w-[1.5px] h-4 bg-[#D4D4D8]" />
                          <div className="w-[1.5px] h-4 bg-[#D4D4D8]" />
                        </div>
                        <div className="w-44 h-[1.5px] bg-[#D4D4D8]" />
                        <div className="w-[1.5px] h-5 bg-[#D4D4D8]" />

                        <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-[0_8px_20px_-6px_rgba(24,24,27,0.22)]">
                          <img
                            src="./assets/aistudio/Mask_group_7242a4ba.png"
                            alt="RHB hub"
                            className="w-full h-full object-cover block"
                          />
                        </div>

                        <div className="w-[1.5px] h-5 bg-[#D4D4D8]" />
                        <div className="w-48 h-[1.5px] bg-[#D4D4D8]" />
                        <div className="w-48 flex justify-between">
                          <div className="w-[1.5px] h-4 bg-[#D4D4D8]" />
                          <div className="w-[1.5px] h-4 bg-[#D4D4D8]" />
                        </div>

                        <div className="grid grid-cols-2 gap-3 w-full max-w-xs items-start">
                          <div className="flex flex-col items-center">
                            <span className="px-4 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs font-medium text-center">
                              Mortgage Details
                            </span>
                            <div className="w-[1.5px] h-[74px] bg-[#D4D4D8]" />
                          </div>
                          <div className="flex flex-col items-center">
                            <span className="px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs font-medium">
                              Calculator
                            </span>
                            <div className="w-[1.5px] h-5 bg-[#D4D4D8]" />
                            <span className="px-4 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-xs font-medium whitespace-nowrap">
                              Check Result
                            </span>
                            <div className="w-[1.5px] h-4 bg-[#D4D4D8]" />
                          </div>
                        </div>

                        <div className="w-48 h-[1.5px] bg-[#D4D4D8]" />
                        <div className="w-[1.5px] h-5 bg-[#D4D4D8]" />

                        <div className="px-5 py-2.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-sm font-medium">
                          Apply Loan
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Problem and Solution Section (Matte Dark #111111 Staggered Layout Matching Reference) */}
                  <div className="relative w-full bg-[#111111] text-white py-20 md:py-[120px] overflow-hidden">
                    <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                      <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-white leading-tight text-left">
                        Problem and Solution
                      </h2>

                      <div className="relative mt-16 md:mt-24">
                        {/* Subtle Faint Circular Ring in Background (Zero Glow) */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] lg:w-[640px] lg:h-[640px] rounded-full border-[38px] lg:border-[46px] border-white/[0.025]"
                        />

                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-y-0">
                          {/* Top-Right: Problem */}
                          <div className="md:col-start-6 md:col-span-7 lg:col-start-7 lg:col-span-6 flex flex-col items-start">
                            {/* Floating Two-Segment Capsule */}
                            <div className="inline-flex items-center p-1 rounded-2xl bg-[#FF3B2E] mb-3">
                              <span className="px-5 py-2 rounded-xl bg-white/35 text-white text-xs sm:text-[13px] font-medium leading-none">
                                Problem
                              </span>
                              <span className="px-5 py-2 rounded-xl text-white/90 text-xs sm:text-[13px] font-normal leading-none">
                                Solution
                              </span>
                            </div>

                            {/* Coral-Red Card (No Author Profile, No Glow) */}
                            <div className="w-full rounded-2xl sm:rounded-3xl bg-[#FF3B2E] p-7 sm:p-9">
                              <p className="text-sm sm:text-[15.5px] leading-[1.7] text-white/95 font-normal">
                                Applying for a mortgage loan can be complicated and overwhelming due to complex financing information, lengthy processes, and extensive documentation, making it difficult for customers to navigate the journey confidently.
                              </p>
                            </div>
                          </div>

                          {/* Bottom-Left: Solution */}
                          <div className="md:col-start-1 md:col-span-7 lg:col-start-1 lg:col-span-6 md:-mt-10 lg:-mt-14 flex flex-col items-start">
                            {/* Floating Two-Segment Capsule */}
                            <div className="inline-flex items-center p-1 rounded-2xl bg-[#1C1C1E] mb-3">
                              <span className="px-5 py-2 rounded-xl text-white text-xs sm:text-[13px] font-medium leading-none">
                                Problem
                              </span>
                              <span className="px-5 py-2 rounded-xl bg-white/[0.09] text-white/75 text-xs sm:text-[13px] font-normal leading-none">
                                Solution
                              </span>
                            </div>

                            {/* Matte Dark Card with Overlapping Neon Lime Numbered Badges (No Glow) */}
                            <div className="w-full rounded-2xl sm:rounded-3xl bg-[#18181A] p-7 sm:p-9 min-h-[240px] sm:min-h-[265px] flex flex-col justify-between">
                              <div className="flex items-center justify-end pr-4 sm:pr-6">
                                <span className="relative z-10 w-11 h-11 rounded-full bg-[#C4FF00] text-[#111111] flex items-center justify-center text-sm font-medium select-none">
                                  1
                                </span>
                                <span className="-ml-2.5 w-11 h-11 rounded-full bg-[#242427] text-white/90 flex items-center justify-center text-sm font-normal select-none">
                                  2
                                </span>
                              </div>

                              <p className="mt-10 text-sm sm:text-[15.5px] leading-[1.7] text-white/85 font-normal">
                                Simplify the mortgage application journey through a seamless digital experience that makes financing information, applications, document submissions, and progress tracking easier and more accessible.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Website Experience Section (#E9EDF0 Matching Image Background) */}
                  <div className="w-full bg-[#E9EDF0] text-[#111111] pt-20 md:pt-[120px]">
                    <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12 text-center">
                      <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-[#111111] leading-tight">
                        Website Experience
                      </h2>
                    </div>

                    <div className="w-full mt-6 md:mt-10">
                      <img
                        src="./assets/aistudio/Desktop_-_1_a83578f9.png"
                        alt="RHB Bank MyHome App website and application experience"
                        className="w-full h-auto block"
                      />
                    </div>
                  </div>

                  {/* Mobile App Experience Section (White Background + Faint Architectural Lines + 6 Staggered Phones) */}
                  <div className="relative w-full bg-white text-[#111111] py-20 md:py-[120px] overflow-hidden">
                    {/* Faint Architectural Hairline Grid Lines */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 1200 1800"
                      preserveAspectRatio="none"
                      className="pointer-events-none select-none absolute inset-0 w-full h-full"
                    >
                      <g stroke="#111111" strokeOpacity="0.045" strokeWidth="1" fill="none">
                        <line x1="600" y1="0" x2="600" y2="1800" />
                        <line x1="0" y1="420" x2="1200" y2="420" />
                        <line x1="0" y1="980" x2="1200" y2="980" />
                        <line x1="0" y1="1520" x2="1200" y2="1520" />
                        <line x1="0" y1="420" x2="960" y2="0" />
                        <line x1="1200" y1="220" x2="240" y2="1800" />
                        <line x1="0" y1="780" x2="1080" y2="1800" />
                        <line x1="600" y1="420" x2="1200" y2="980" />
                      </g>
                    </svg>

                    <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
                      <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-[#111111] leading-tight text-left">
                        Mobile App Experience
                      </h2>

                      <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-y-16 md:gap-x-16 lg:gap-x-24 md:gap-y-24 md:pb-36 items-start">
                        {[
                          {
                            src: "./assets/aistudio/b1_c91a1f3b.png",
                            alt: "RHB Application Assistant mobile screen",
                          },
                          {
                            src: "./assets/aistudio/b2_ffe024f8.png",
                            alt: "RHB MyHome home dashboard mobile screen",
                          },
                          {
                            src: "./assets/aistudio/b3_9aeb6eb1.png",
                            alt: "RHB Home Financing overview mobile screen",
                          },
                          {
                            src: "./assets/aistudio/b4_60cdc1cf.png",
                            alt: "RHB Apply for Home Financing checklist mobile screen",
                          },
                          {
                            src: "./assets/aistudio/b5_9ecff0d3.png",
                            alt: "RHB monthly instalment calculator mobile screen",
                          },
                          {
                            src: "./assets/aistudio/b6_45d9f273.png",
                            alt: "RHB Apply for Credit Card personal details mobile screen",
                          },
                        ].map((screen, idx) => (
                          <div
                            key={screen.src}
                            className={`flex justify-center ${
                              idx % 2 === 1 ? "md:translate-y-28 lg:translate-y-36" : ""
                            }`}
                          >
                            <div className="relative w-full max-w-[290px] sm:max-w-[320px] lg:max-w-[340px]">
                              {/* Side Hardware Buttons */}
                              <span
                                aria-hidden="true"
                                className="absolute -left-[2px] top-[18%] w-[2px] h-7 rounded-l-sm bg-[#B8BBC0]"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute -left-[2px] top-[25%] w-[2px] h-11 rounded-l-sm bg-[#B8BBC0]"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute -left-[2px] top-[34%] w-[2px] h-11 rounded-l-sm bg-[#B8BBC0]"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute -right-[2px] top-[27%] w-[2px] h-14 rounded-r-sm bg-[#B8BBC0]"
                              />

                              {/* Clean Metallic Bezel Frame (No Top Notch) */}
                              <div className="rounded-[2.85rem] sm:rounded-[3.05rem] p-[3px] bg-gradient-to-b from-[#D6D8DC] via-[#9EA3AA] to-[#C9CCD1] shadow-[0_30px_65px_-16px_rgba(17,24,39,0.22),0_12px_28px_-10px_rgba(17,24,39,0.14)]">
                                <div className="rounded-[2.68rem] sm:rounded-[2.88rem] bg-[#16171A] p-[9px] sm:p-[10px]">
                                  <div className="rounded-[2.15rem] sm:rounded-[2.3rem] overflow-hidden bg-white">
                                    <img
                                      src={screen.src}
                                      alt={screen.alt}
                                      className="w-full h-auto block"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
