import React, { useState } from 'react';

/**
 * THE ALIGN TEAMS CO. - FULL WEBSITE UI
 * Brand Colors: #f2be59, #0099ff, #0066cb, #000034
 */

export default function AlignTeamsFullUI() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-[#000034] selection:bg-[#0099ff] selection:text-white overflow-x-hidden">
      
      {/* 1 & 2. COMPACT HEADER & NAVIGATION */}
<header className="fixed top-0 w-full z-[100] bg-white border-b border-gray-100">
  {/* Slim Top Bar */}
  <div className="bg-[#0b132a] text-white py-1 px-6 lg:px-16 flex justify-between items-center text-[10px] font-semibold tracking-wide">
    <div className="flex items-center gap-3 py-1">
  {/* Larger Paper Plane Icon */}
  <svg 
    width="28" 
    height="28" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#f2be59" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className="opacity-90"
  >
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>

  {/* Vertical Text Stack */}
  <div className="flex flex-col -space-y-0.5">
    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
      Email
    </span>
    <span className="text-[13px] font-medium text-[#f2be59] lowercase tracking-tight">
      info@thealignteams.co.ke
    </span>
  </div>
</div>
    <div className="hidden md:block">
      Design an Experience With Us! <span className="text-[#f2be59] font-bold ml-1 cursor-pointer hover:underline">Book Your Spot Today</span>
    </div>
    {/* SOCIAL ICONS - REFINED WHITE OUTLINE STYLE */}
<div className="flex gap-4 items-center">
  {/* Instagram */}
  <a href="#" className="text-white hover:text-[#f2be59] transition-colors">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  </a>

  {/* TikTok */}
  <a href="#" className="text-white hover:text-[#f2be59] transition-colors">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
    </svg>
  </a>

  {/* Facebook */}
  <a href="#" className="text-white hover:text-[#f2be59] transition-colors">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  </a>

  {/* LinkedIn */}
  <a href="#" className="text-white hover:text-[#f2be59] transition-colors">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  </a>
</div>
  </div>

  <nav className="flex justify-between items-center py-2 px-6 lg:px-16 bg-white">
    <div className="flex items-center gap-10">
      <img src="/Logo.png" alt="Logo" className="h-14 md:h-18 w-auto" />
      <div className="hidden lg:flex items-center space-x-6 text-[11px] font-bold text-gray-800 uppercase">
        <a href="#home" className="text-[#f2be59]">Home</a>
        <a href="#who" className="hover:text-[#f2be59]">Who We Are</a>
        <a href="#approach" className="hover:text-[#f2be59]">Our Approach</a>
        <a href="#what" className="hover:text-[#f2be59]">What We Do +</a>
        <a href="#insights" className="hover:text-[#f2be59]">Team Insights</a>
        <a href="#contact" className="hover:text-[#f2be59]">Contact</a>
      </div>
    </div>

    <div className="flex items-center gap-4 pl-6 border-l border-gray-100">
  {/* Phone Icon with Waves */}
  <div className="relative">
    <svg 
      width="32" 
      height="32" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="#f2be59" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M22 16.92V19a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 3 4.18 2 2 0 0 1 5 2h2.09a2 2 0 0 1 2 1.72c.12 1.05.37 2.07.73 3.03a2 2 0 0 1-.45 2.11L8.91 9.91a15.05 15.05 0 0 0 6 6l1.05-1.05a2 2 0 0 1 2.11-.45c.96.36 1.98.61 3.03.73A2 2 0 0 1 22 16.92z" />
      {/* Sound/Signal Waves */}
      <path d="M14.5 4.5c2 1 3.5 3 3.5 5.5" />
      <path d="M17.5 1.5c3.5 1.5 6 4.5 6 8.5" />
    </svg>
  </div>

  {/* Vertical Gray Divider */}
  <div className="w-[1px] h-8 bg-gray-300"></div>

  {/* Text Stack */}
  <div className="flex flex-col justify-center">
    <span className="text-[12px] font-bold text-gray-900 leading-none mb-1">
      For Inquiries
    </span>
    <span className="text-[18px] font-extrabold text-[#f2be59] leading-none tracking-tight">
      +254 798 689264
    </span>
  </div>
</div>
    
  </nav>
</header>

{/* 3. HERO SECTION - UPDATED TO SLIDER STYLE */}
<section id="home" className="relative h-screen w-full flex items-center bg-[#0b132a] overflow-hidden pt-20">
  {/* Images Layer - You can map through these or use state to switch */}
  <div className="absolute inset-0 flex">
    {/* First Image */}
    <img 
      src="/Hero-1.png" 
      className="w-full h-full object-cover object-top opacity-80" 
      alt="Team background 1" 
    />
    
    {/* Note: In a real React slider, you would switch the 'src' below */}
    {/* <img src="/Hero-2.png" className="..." alt="Team background 2" /> */}
    
    <div className="absolute inset-0 bg-gradient-to-r from-[#0b132a] via-[#0b132a]/70 to-transparent"></div>
  </div>

  {/* SIDE NAVIGATION ARROWS - PLACED ON SCREEN EDGES */}
  <button className="absolute left-6 z-30 w-12 h-12 border border-white/40 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all">
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
  </button>
  
  <button className="absolute right-6 z-30 w-12 h-12 border border-white/40 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all">
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
  </button>

  {/* Content Overlay */}
  <div className="relative z-10 px-6 lg:px-20 max-w-4xl">
    <h1 className="text-4xl lg:text-[60px] font-black text-[#f2be59] leading-tight mb-4 tracking-tight uppercase text-left">
      Built on people.<br />
      <span className="text-white">Strengthened by teams.</span>
    </h1>
    <p className="text-gray-100 text-sm lg:text-base max-w-xl mb-10 leading-relaxed font-medium italic opacity-95 text-left">
      We design intentional team-building experiences that build trust, strengthen collaboration, and create aligned, high-performing organizations.
    </p>
    <div className="flex items-center gap-6">
      <button className="bg-[#0099ff] hover:bg-[#007acc] text-white px-10 py-4 rounded-full font-bold text-[12px] uppercase tracking-widest shadow-xl transition-all">
        Explore Our Approach
      </button>
    </div>
  </div>
</section>

      {/* 4. WHAT WE DO */}
<section id="what" className="relative py-24 px-6 lg:px-20 bg-white">
  {/* Background Pattern */}
  <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle,_#0099ff_10%,_transparent_10%)] [background-size:40px_40px]"></div>
  
  <div className="relative z-10 max-w-7xl mx-auto text-center">
    <h2 className="text-5xl font-extrabold text-[#0066cb] mb-4">What We Do</h2>
    <p className="text-gray-600 text-lg mb-16 font-medium">Three core pillars of team building and organizational development</p>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Card 1: Corporate Team Building */}
      <div className="bg-[#000034] rounded-[2rem] overflow-hidden flex flex-col shadow-2xl text-left border border-white/5">
        <img src="/Hero-2.png" className="w-full h-60 object-cover" alt="Corporate Team Building" />
        <div className="p-8 flex flex-col flex-grow">
          <h3 className="text-[#f2be59] text-xl font-bold mb-4 leading-tight">Corporate Team Building & Facilitation</h3>
          <p className="text-white text-sm mb-6 opacity-85 leading-relaxed">
            We design and facilitate intentional team-building experiences that strengthen communication, trust, performance and thus alignment.
          </p>
          <div className="text-[#f2be59] text-[13px] space-y-1 mb-8 font-medium">
            <p>- Indoor & Outdoor Team Building Activities</p>
            <p>- Team Building Facilitation</p>
            <p>- Team Building Programs & Experiences</p>
          </div>
          <button className="mt-auto bg-[#f2be59] text-[#000034] px-7 py-2.5 rounded-full font-black text-[11px] uppercase w-fit hover:brightness-110 transition shadow-lg">Read More</button>
        </div>
      </div>

      {/* Card 2: Culture & Connection */}
      <div className="bg-[#000034] rounded-[2rem] overflow-hidden flex flex-col shadow-2xl text-left border border-white/5">
        <img src="/Hero-2.png" className="w-full h-60 object-cover" alt="Culture and Connection" />
        <div className="p-8 flex flex-col flex-grow">
          <h3 className="text-[#f2be59] text-xl font-bold mb-4 leading-tight">Culture & Connection Experiences</h3>
          <p className="text-white text-sm mb-6 opacity-85 leading-relaxed">
            Playfully designed experiences that strengthen belonging, trust, and identity.
          </p>
          <div className="text-sm space-y-2 mb-8">
            <p className="text-[#f2be59] font-bold">Family Fun Days: <span className="text-white/90 font-normal">Shared identity.</span></p>
            <p className="text-[#f2be59] font-bold">Sports Days: <span className="text-white/90 font-normal">Guided reflection & movement.</span></p>
            <p className="text-[#f2be59] font-bold">Game Nights: <span className="text-white/90 font-normal">Psychological safety play.</span></p>
          </div>
          <button className="mt-auto bg-[#f2be59] text-[#000034] px-7 py-2.5 rounded-full font-black text-[11px] uppercase w-fit hover:brightness-110 transition shadow-lg">Read More</button>
        </div>
      </div>

      {/* Card 3: Event Management */}
      <div className="bg-[#000034] rounded-[2rem] overflow-hidden flex flex-col shadow-2xl text-left border border-white/5">
        <img src="/Hero-2.png" className="w-full h-60 object-cover" alt="Event Management" />
        <div className="p-8 flex flex-col flex-grow">
          <h3 className="text-[#f2be59] text-xl font-bold mb-4 leading-tight">Event Management & Experience Design</h3>
          <p className="text-white text-sm mb-6 opacity-85 leading-relaxed">
            We handle execution so leaders and teams can stay present. Logistics: Sourcing, travel & accommodation.
          </p>
          <div className="text-sm space-y-2 mb-8">
            <p className="text-[#f2be59] font-bold text-[13px]">Logistics: <span className="text-white/90 font-normal">Sourcing, travel & accommodation.</span></p>
            <p className="text-[#f2be59] font-bold text-[13px]">Philosophy: <span className="text-white/90 font-normal">Empathy-led, detail-oriented.</span></p>
            <p className="text-[#f2be59] font-bold text-[13px]">Result: <span className="text-white/90 font-normal">Stress-free, professionally held.</span></p>
          </div>
          <button className="mt-auto bg-[#f2be59] text-[#000034] px-7 py-2.5 rounded-full font-black text-[11px] uppercase w-fit hover:brightness-110 transition shadow-lg">Read More</button>
        </div>
      </div>
    </div>
  </div>
</section>
{/* PAGE 3: WHO WE WORK WITH */}
      {/* Background: /BG (Who we work with).png | Brand Blue Title: #0099ff */}
      <section id="who" className="relative py-24 px-6 lg:px-20 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/BG (Who we work with).png" 
            className="w-full h-full object-cover" 
            alt="Who We Work With Background" 
          />
          <div className="absolute inset-0 bg-[#000034]/90"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-[#0099ff] uppercase italic mb-4 tracking-tighter">
            Who We Work With
          </h2>
          <p className="text-gray-300 text-lg mb-20 italic font-medium max-w-3xl mx-auto opacity-90">
            We partner with organizations at every level to strengthen teams and build alignment
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Board & Directors", text: "Strategic direction & governance aligned with organizational values and vision", img: "/Icon - Board & Directors.png" },
              { title: "Executive & Senior Management", text: "Vision, strategy & execution coordinated across leadership teams", img: "/Icon - Executive & Senior Management.png" },
              { title: "Staff & Teams", text: "Trust, collaboration & performance integrated into daily operations", img: "/Staff & Teams.png" },
              { title: "Organizations & Institutions", text: "NGOs, Government, Faith-based, Learning Institutions & more", img: "/Icon - Organisations & Institutions.png" }
            ].map((box, i) => (
              <div key={i} className="p-10 border border-[#0099ff]/30 rounded-[1.5rem] text-left bg-[#000034]/40 backdrop-blur-sm hover:border-[#f2be59]/50 transition-all duration-300 group">
                <div className="mb-6 h-16 w-16">
                  <img src={box.img} alt={box.title} className="h-full w-full object-contain filter brightness-110 group-hover:scale-110 transition-transform" />
                </div>
                <h4 className="text-[#f2be59] font-black text-2xl uppercase mb-3 italic tracking-tight">{box.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed font-medium">{box.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 4: OUR APPROACH */}
      {/* Background Image: /Hero-1.png | Content Box: Brand Gold #f2be59 */}
      <section id="approach" className="relative flex flex-col md:flex-row min-h-[550px] overflow-hidden">
        <div className="w-full md:w-1/2 relative min-h-[400px]">
          <img src="/Hero-1.png" className="w-full h-full object-cover" alt="Approach" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000034] via-transparent to-transparent opacity-80"></div>
        </div>
        <div className="w-full md:w-1/2 bg-[#f2be59] flex flex-col justify-center p-12 lg:p-24 text-left text-[#000034]">
          <h2 className="text-5xl font-black uppercase italic mb-6 tracking-tighter">Our Approach</h2>
          <p className="text-xl font-extrabold mb-2">Team Building is a designed, fun & learning experience.</p>
          <p className="text-lg italic font-semibold opacity-80 mb-10">A proven five-stage process that transforms teams</p>
          <button className="w-fit bg-[#000034] text-white px-12 py-3.5 rounded-full font-black uppercase text-[12px] tracking-widest shadow-2xl hover:bg-[#000034]/90 transition-all">
            View More
          </button>
        </div>
      </section>

    {/* PAGE 5: WHAT WE BELIEVE */}
<section className="relative py-24 bg-[#0a1128] flex flex-col items-center overflow-hidden">
  
  <div className="text-center mb-16 relative z-10">
    <h2 className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tight uppercase">
      What We Believe
    </h2>
    <h3 className="text-[#fdbd5a] font-bold text-xs uppercase tracking-[0.4em]">
      Our Core Values
    </h3>
  </div>
  
  {/* Added 'mx-auto' and ensured parent doesn't stretch */}
  <div className="relative w-full max-w-4xl aspect-square md:aspect-video flex items-center justify-center [isolation:isolate] mx-auto">
    
    {/* TOP LEFT */}
    <div 
      className="absolute w-[40%] md:w-[25%] aspect-square bg-[#3491d1] rounded-full flex flex-col justify-center items-center p-2 md:p-6 text-white text-center shadow-lg"
      style={{ top: '6%', left: '7%' }}
    >
      <h4 className="font-bold text-[10px] sm:text-lg md:text-3xl mb-1 md:mb-2 leading-tight">Alignment <br/> Before Action</h4>
      <p className="hidden md:block text-[13px] font-light opacity-90 leading-snug max-w-[80%]">
        True performance follows clarity, shared meaning, and trust.
      </p>
    </div>

    {/* TOP RIGHT */}
    <div 
      className="absolute w-[40%] md:w-[25%] aspect-square bg-[#1e4b8a] rounded-full flex flex-col justify-center items-center p-2 sm:p-5 md:p-6 text-white text-center shadow-lg"
      style={{ top: '6%', right: '7%' }}
    >
      <h4 className="font-bold text-[10px] sm:text-xl md:text-3xl mb-1 md:mb-3 leading-tight">Learning <br/> as a Way <br/> of Being</h4>
      <p className="hidden md:block text-[13px] font-light opacity-90 leading-snug max-w-[85%]">
        We believe organizations grow when teams learn how to learn together
      </p>
    </div>

    {/* BOTTOM LEFT */}
    <div 
      className="absolute w-[40%] md:w-[25%] aspect-square bg-[#1e4b8a] rounded-full flex flex-col justify-center items-center p-2 md:p-6 text-white text-center shadow-lg"
      style={{ bottom: '5%', left: '7%' }}
    >
      <h4 className="font-bold text-[10px] sm:text-lg md:text-3xl mb-1 md:mb-2 leading-tight">Depth Over <br/> Display</h4>
      <p className="hidden md:block text-[13px] font-light opacity-90 leading-snug max-w-[80%]">
        We prioritize meaningful engagement over surface-level activity
      </p>
    </div>

    {/* BOTTOM RIGHT */}
    <div 
      className="absolute w-[40%] md:w-[25%] aspect-square bg-[#3491d1] rounded-full flex flex-col justify-center items-center p-2 sm:p-5 md:p-6 text-white text-center shadow-lg overflow-hidden"
      style={{ bottom: '5%', right: '7%' }}
    >
      {/* Intersection div removed to allow mix-blend-mode to work naturally */}
      <h4 className="font-bold text-[10px] sm:text-xl md:text-3xl mb-1 md:mb-3 leading-tight">Collaboration <br/> as a <br/> Discipline</h4>
      <p className="hidden md:block text-[13px] font-light opacity-90 leading-snug max-w-[85%]">
        Collaboration does not happen by accident – it is designed, practiced, and reinforced.
      </p>
    </div>

    {/* CENTER CIRCLE: MIX BLEND MODE APPLIED HERE */}
    <div 
      className="relative z-20 w-[55%] md:w-[44%] aspect-square bg-[#fdbd5a] rounded-full flex flex-col justify-center items-center text-[#1a1a1a] p-4 md:p-8 text-center shadow-2xl"
      style={{ mixBlendMode: 'hard-light', opacity: '0.92' }}
    >
      <h4 className="font-black text-[12px] md:text-5xl mb-1 md:mb-4 tracking-tighter uppercase leading-none">
        People First
      </h4>
      <p className="text-[9px] md:text-[18px] font-bold leading-tight max-w-[85%]">
        We build Alignment by understanding people first because people are systems that thrive when understood.
      </p>
    </div>
  </div>

  <p className="mt-12 text-white/70 text-[12px] md:text-[16px] font-light italic tracking-tight max-w-4xl text-center px-6">
    These beliefs shape every experience we design, every program we facilitate, and every partnership we build.
  </p>
</section>

      {/* 8. UNIQUE TEAM (EXACT UI MATCH) */}
<section className="relative w-full py-32 flex items-center justify-center overflow-hidden">
  {/* The background image with the people in a circle against the sun/sky */}
  <img 
    src="/BG (Because your team is unique).png" 
    className="absolute inset-0 w-full h-full object-cover" 
    alt="Team circle sky background" 
  />
  
  {/* Light blue tint overlay to match the 'brightness' of your screenshot */}
  <div className="absolute inset-0 bg-[#0099ff]/10"></div>

  <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
    {/* Main Heading: White, Extra Bold, Large */}
    <h2 className="text-5xl lg:text-8xl font-black text-white mb-20 tracking-tighter">
      Because Your Team is Unique...
    </h2>
    
    <div className="flex flex-col md:flex-row items-center justify-center gap-0">
      {/* Column 1: Commitment */}
      <div className="flex-1 max-w-md px-10 flex flex-col items-center">
        <h4 className="text-[#f2be59] font-black text-2xl lg:text-3xl mb-4 tracking-tight">
          Our Commitment To Your Team
        </h4>
        <p className="text-white font-bold text-sm lg:text-base mb-10 leading-relaxed max-w-xs">
          We are committed to helping your team work better, together.
        </p>
        <button className="bg-[#0b132a] text-white px-12 py-4 rounded-full font-black uppercase text-[13px] tracking-widest shadow-2xl hover:scale-105 transition-transform">
          Read More
        </button>
      </div>

      {/* Vertical Divider: NOW GOLD to match the screenshot */}
      <div className="hidden md:block w-[2px] bg-[#f2be59] h-40 mx-4"></div>

      {/* Column 2: Advantage */}
      <div className="flex-1 max-w-md px-10 flex flex-col items-center mt-16 md:mt-0">
        <h4 className="text-[#f2be59] font-black text-2xl lg:text-3xl mb-4 tracking-tight">
          The Align Teams Advantage
        </h4>
        <p className="text-white font-bold text-sm lg:text-base mb-10 leading-relaxed max-w-xs">
          Built on People. Strengthened by Teams.
        </p>
        <button className="bg-[#0b132a] text-white px-12 py-4 rounded-full font-black uppercase text-[13px] tracking-widest shadow-2xl hover:scale-105 transition-transform">
          Read More
        </button>
      </div>
    </div>
  </div>
</section>
{/* INSIGHTS CTA SECTION - THE WHITE SPACE ABOVE FOOTER */}
<section className="bg-white py-24 px-6 lg:px-20 text-center">
  <div className="max-w-4xl mx-auto space-y-8">
    <h2 className="text-[#0066cb] text-4xl md:text-5xl font-extrabold tracking-tight">
      A Journey Into Building High Performing Workplace Teams
    </h2>
    
    <div className="text-gray-600 text-lg space-y-4 font-medium max-w-3xl mx-auto leading-relaxed">
      <p>
        Where we share proven team-building principles and perspectives, facilitation insights 
        and real-world lessons from working with teams.
      </p>
      <p>
        From strengthening collaboration and trust to improving leadership alignment 
        and group dynamics, each piece is designed to help teams build stronger ways of working.
      </p>
      <p className="pt-4 text-gray-800">
        Thoughtful ideas. Practical application. Teams that function better.
      </p>
    </div>

    <button className="bg-[#0b132a] text-[#f2be59] px-12 py-4 rounded-full font-black uppercase text-[13px] tracking-widest shadow-2xl hover:scale-105 transition-transform">
      Explore Team Insights
    </button>
  </div>
</section>

      {/* FOOTER SECTION - COMPLETE REPLICA */}
<footer id="contact" className="bg-[#0b132a] text-white pt-24 pb-8 px-6 lg:px-20 border-t border-white/5">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 mb-24 text-left">
    
    {/* Column 1: Brand */}
    <div className="space-y-6">
      <h4 className="text-[#f2be59] font-black text-2xl uppercase tracking-tighter">The Align Teams Co.</h4>
      <div className="space-y-4">
        <p className="text-gray-300 font-bold text-sm uppercase italic">Built on people. Strengthened by teams.</p>
        <p className="text-gray-400 text-[13px] leading-relaxed opacity-80 italic font-medium">
          We strengthen organizations by strengthening the human systems within them.
        </p>
      </div>
    </div>

    {/* Column 2: Navigation */}
    <div className="space-y-6">
      <h4 className="text-[#f2be59] font-black text-2xl uppercase tracking-tighter">Navigation</h4>
      <ul className="grid grid-cols-1 gap-4 text-gray-300 font-bold uppercase text-[13px] tracking-tight">
        {['Home', 'Who We Are', 'Our Approach', 'What We Do', 'Company', 'Team Insights', 'Contact'].map(link => (
          <li key={link} className="hover:text-[#f2be59] cursor-pointer transition-colors w-fit">{link}</li>
        ))}
      </ul>
    </div>

    {/* Column 3: Get In Touch */}
    <div className="space-y-8">
      <h4 className="text-[#f2be59] font-black text-2xl uppercase tracking-tighter">Get In Touch</h4>
      <div className="space-y-6 text-gray-300 font-bold uppercase text-[13px] tracking-tight">
        {/* Email */}
        <div className="flex items-center gap-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f2be59" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          <span>teambuilding@alignteams.co.ke</span>
        </div>
        {/* Phone */}
        <div className="flex items-center gap-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f2be59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92V19a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 3 4.18 2 2 0 0 1 5 2h2.09a2 2 0 0 1 2 1.72c.12 1.05.37 2.07.73 3.03a2 2 0 0 1-.45 2.11L8.91 9.91a15.05 15.05 0 0 0 6 6l1.05-1.05a2 2 0 0 1 2.11-.45c.96.36 1.98.61 3.03.73A2 2 0 0 1 22 16.92z"/></svg>
          <span>+254 798 689264</span>
        </div>
        {/* Location - NEW */}
        <div className="flex items-center gap-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f2be59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <span>Kenya</span>
        </div>
      </div>
    </div>
  </div>

  {/* BOTTOM BAR: DIVIDER, COPYRIGHT, AND SOCIALS */}
  <div className="max-w-7xl mx-auto border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
    <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] italic">
      © 2026 The Align Teams Company. All rights reserved.
    </p>
    
    <div className="flex gap-6 items-center">
  {/* Instagram - White Outline */}
  <a href="#" className="text-white hover:text-[#f2be59] transition-colors">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  </a>

  {/* TikTok - White Outline */}
  <a href="#" className="text-white hover:text-[#f2be59] transition-colors">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
    </svg>
  </a>

  {/* Facebook - White Outline */}
  <a href="#" className="text-white hover:text-[#f2be59] transition-colors">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  </a>

  {/* LinkedIn - White Outline */}
  <a href="#" className="text-white hover:text-[#f2be59] transition-colors">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  </a>
</div>
  </div>
</footer>
    </div>
  );
}