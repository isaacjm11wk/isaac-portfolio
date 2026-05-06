/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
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
  MousePointer2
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

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const itemsContainerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [translateXEnd, setTranslateXEnd] = useState("-45%");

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
                <div className="relative aspect-[16/10] bg-[#111] overflow-hidden rounded-sm shadow-2xl">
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
                     <span className="text-xs font-bold uppercase tracking-widest text-white">View project not unvailable</span>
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
            <a href="https://my.linkedin.com/in/isaacjm11" target="_blank" rel="noopener noreferrer" className="opacity-40 hover:opacity-100 transition-opacity"><Linkedin size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
