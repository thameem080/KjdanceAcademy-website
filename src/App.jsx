import React, { useState } from 'react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Helper function to handle section scrolling
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Regular Dance Classes data
  const regularClasses = [
    {
      title: "Adult Classes",
      desc: "Hip-Hop, Contemporary, Jazz, Freestyle & more batches for teens & adults. Flexible timings, expert trainers — absolute beginners welcome.",
      tag: "→ Most Popular",
      img: "services/regular_class.png",
      link: "https://wa.me/919080676020?text=Hi%20KJ%20Dance%20Academy!%20I%27d%20like%20to%20know%20more%20about%20joining%20the%20Adult%20Classes.",
      btnText: "Join Now"
    },
    {
      title: "Child Classes",
      desc: "Beginner-friendly western routines, rhythm training, and coordination development. Dedicated batches for kids (ages 5 to 12).",
      tag: "→ Active Batches",
      img: "services/child_dance_class.png",
      link: "https://wa.me/919080676020?text=Hi%20KJ%20Dance%20Academy!%20I%27d%20like%20to%20know%20more%20about%20joining%20the%20Child%20Classes.",
      btnText: "Join Now"
    }
  ];

  // Dance Events data
  const danceEvents = [
    {
      title: "Wedding Choreography",
      desc: "Custom sangeet concepts, family medleys and beginner-friendly couple routines. We make your wedding the one everyone talks about.",
      tag: "→ Book 2 Months Early",
      img: "services/wedding_choreography.jpg",
      link: "https://wa.me/919080676020?text=Hi%20KJ%20Dance%20Academy!%20I%27d%20like%20to%20know%20more%20about%20booking%20Wedding%20Choreography.",
      btnText: "Book Now"
    },
    {
      title: "Corporate Events",
      desc: "Flash mobs, team-building workshops, brand launch performances. High energy, zero hassle.",
      tag: "→ Custom Concepts",
      img: "services/corporate_events.jpg",
      link: "https://wa.me/919080676020?text=Hi%20KJ%20Dance%20Academy!%20I%27d%20like%20to%20know%20more%20about%20booking%20a%20Corporate%20Event.",
      btnText: "Book Now"
    },
    {
      title: "School & College Shows",
      desc: "Annual day, cultural fest, inter-school competition choreography. 5+ years of legacy at Gokulam School.",
      tag: "→ Annual Day Specialists",
      img: "services/school_shows.png",
      link: "https://wa.me/919080676020?text=Hi%20KJ%20Dance%20Academy!%20I%27d%20like%20to%20know%20more%20about%20School%20or%20College%20Show%20choreography.",
      btnText: "Book Now"
    },
    {
      title: "Stage & Cultural Shows",
      desc: "Mega-scale stage productions, background dancer setups and large cultural event choreography.",
      tag: "→ Competition Ready",
      img: "services/stage_shows.jpg",
      link: "https://wa.me/919080676020?text=Hi%20KJ%20Dance%20Academy!%20I%27d%20like%20to%20know%20more%20about%20Stage%20or%20Cultural%20Shows.",
      btnText: "Book Now"
    },
    {
      title: "Private 1-on-1 Training",
      desc: "Elite individual coaching focused on technique, style and solo stage confidence. Limited slots available.",
      tag: "→ Limited Slots",
      img: "services/private_training.png",
      link: "https://wa.me/919080676020?text=Hi%20KJ%20Dance%20Academy!%20I%27d%20like%20to%20know%20more%20about%20Private%201-on-1%20Training%20availability.",
      btnText: "Join Now"
    }
  ];

  // Video reels data
  const reels = [
    {
      id: "reel-0",
      src: "Performance in action/instagram_video_2026-06-01_11-24-42.mp4",
      label: "Performance Highlight 1",
      landscape: true
    },
    {
      id: "reel-1",
      src: "Performance in action/instagram_video_2026-06-01_11-42-28.mp4",
      label: "Performance Highlight 2",
      landscape: true
    },
    {
      id: "reel-2",
      src: "Performance in action/instagram_video_2026-06-01_11-30-58.mp4",
      label: "Performance Highlight 3",
      landscape: false
    }
  ];

  // Video play controls on hover
  const handleVideoHover = (e, play) => {
    const video = e.currentTarget.querySelector('video');
    if (video) {
      if (play) {
        video.play().catch(err => console.log("Autoplay blocked", err));
      } else {
        video.pause();
      }
    }
  };



  return (
    <div className="min-h-screen bg-brand-black text-white relative font-sans">
      {/* NAVBAR */}
      <nav id="navbar" className="fixed top-0 left-0 right-0 z-50 px-[5%] h-[76px] flex items-center justify-between bg-brand-black/60 backdrop-blur-md border-b border-brand-red/10 transition-all duration-300">
        <a href="#hero" className="flex items-center gap-[14px] no-underline">
          <div className="w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center overflow-hidden p-[2px] shadow-[0_0_0_1px_rgba(180,0,0,0.3),0_0_24px_rgba(180,0,0,0.2)] shrink-0">
            <img src="logo.jpeg" alt="Logo" className="w-full h-full object-contain rounded-full" />
          </div>
          <div className="leading-tight">
            <strong className="block font-syne font-extrabold text-[15px] text-white tracking-wide uppercase">KJ Dance Academy</strong>
            <span className="text-[10px] font-light text-white/40 tracking-[0.22em] uppercase">CHENGALPATTU - EST. 2012</span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-9 list-none">
          {['ABOUT', 'SERVICES', 'GALLERY', 'REVIEWS', 'CONTACT'].map((sect) => (
            <li key={sect}>
              <a href={sect === 'GALLERY' ? '#reels' : sect === 'REVIEWS' ? '#testimonials' : sect === 'ABOUT' ? '#story' : `#${sect.toLowerCase()}`} className="text-white/60 text-[12px] font-medium tracking-wider uppercase transition-colors duration-300 hover:text-white relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[1px] after:bg-brand-red after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300">
                {sect}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <div className="hidden md:block">
          <a href="#contact" className="bg-brand-red hover:bg-brand-red2 text-white px-6 py-2.5 rounded text-[12px] font-semibold tracking-wider uppercase cursor-pointer no-underline shadow-[0_4px_20px_rgba(180,0,0,0.4)] transition-all duration-300 hover:translate-y-[-1px] hover:shadow-[0_8px_28px_rgba(217,0,0,0.5)]">
            JOIN NOW
          </a>
        </div>

        {/* Mobile Burger */}
        <button 
          className="flex md:hidden flex-col gap-1.5 cursor-pointer p-1"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <span className="block w-[22px] h-[1.5px] bg-white"></span>
          <span className="block w-[22px] h-[1.5px] bg-white"></span>
          <span className="block w-[22px] h-[1.5px] bg-white"></span>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div className={`fixed inset-0 bg-brand-black/98 z-[100] flex flex-col items-center justify-center gap-6 transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button 
          className="absolute top-7 right-7 text-[28px] font-light text-white cursor-pointer bg-transparent border-none"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          ✕ CLOSE
        </button>
        {['ABOUT', 'SERVICES', 'GALLERY', 'REVIEWS', 'CONTACT'].map((sect) => (
          <a 
            key={sect}
            href={sect === 'GALLERY' ? '#reels' : sect === 'REVIEWS' ? '#testimonials' : sect === 'ABOUT' ? '#story' : `#${sect.toLowerCase()}`}
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-bebas text-5xl tracking-widest text-white hover:text-brand-red transition-colors duration-300 uppercase"
          >
            {sect}
          </a>
        ))}
      </div>

      {/* HERO SECTION */}
      <section id="hero" className="min-h-screen relative flex items-center overflow-hidden">
        {/* Background Image - Desktop */}
        <div 
          className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.85] filter brightness-[1.1] contrast-[1.05]"
          style={{ 
            backgroundImage: `linear-gradient(to bottom, rgba(6,6,6,0.1) 0%, rgba(6,6,6,0.5) 60%, #060606 100%), url('crpped hero background.png')` 
          }}
        ></div>
        {/* Background Image - Mobile */}
        <div 
          className="block md:hidden absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.85] filter brightness-[1.1] contrast-[1.05]"
          style={{ 
            backgroundImage: `linear-gradient(to bottom, rgba(6,6,6,0.1) 0%, rgba(6,6,6,0.5) 60%, #060606 100%), url('Mobileherobackground.png')` 
          }}
        ></div>
        
        {/* Line Grid Accent */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(180,0,0,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(180,0,0,0.035)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
        
        {/* Diagonal Accent */}
        <div className="absolute right-0 top-0 bottom-0 w-[48%] bg-gradient-to-tr from-transparent via-transparent to-brand-red/[0.04] pointer-events-none"></div>

        <div className="relative z-10 px-[5%] py-20 max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-[14px] mb-4">
              <div className="w-9 h-[1px] bg-gradient-to-r from-brand-red to-transparent"></div>
              <span className="font-sans text-[13px] font-normal italic text-[#707070] tracking-[0.25em] uppercase">CHENGALPATTU'S PREMIER DANCE ACADEMY</span>
            </div>

            <span className="since-royal text-[clamp(15px,1.6vw,20px)] font-cormorant font-light italic tracking-[0.35em] text-transparent bg-clip-text bg-gradient-to-r from-white/85 via-orange-100 to-white/85 uppercase block relative pb-3 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-3/5 after:h-[1px] after:bg-gradient-to-r after:from-brand-red/60 after:to-transparent">
              — &nbsp;Since &nbsp;2012 &nbsp;—
            </span>

            <h1 className="font-bebas text-[clamp(80px,10.5vw,152px)] leading-[0.88] tracking-wider mb-6">
              <span className="block text-white">LEARN.</span>
              <span className="block text-white">PERFORM.</span>
              <span className="block text-brand-red text-shadow-red">SHINE.</span>
            </h1>

            <p className="text-[clamp(14px,1.2vw,17px)] text-white/50 max-w-lg mb-8 leading-relaxed font-light">
              From your very first step to the championship stage — KJ has been crafting dancers, building confidence, and winning trophies for 13 years.
            </p>

            <div className="flex gap-3.5 flex-wrap mb-9">
              <button 
                onClick={() => scrollToSection('regular-classes')} 
                className="bg-brand-red hover:bg-brand-red2 text-white px-9 py-4 rounded text-[13px] font-semibold tracking-widest uppercase cursor-pointer no-underline shadow-[0_6px_28px_rgba(180,0,0,0.45)] transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_12px_36px_rgba(217,0,0,0.5)]"
              >
                Regular dance classes
              </button>
              <button 
                onClick={() => scrollToSection('dance-events')} 
                className="bg-transparent border border-white/20 hover:border-brand-red text-white hover:text-brand-red/90 px-9 py-4 rounded text-[13px] font-semibold tracking-widest uppercase cursor-pointer no-underline transition-all duration-300"
              >
                Dance events
              </button>
            </div>

            <div className="flex gap-11 flex-wrap pt-10 border-t border-white/10">
              <div>
                <span className="font-bebas text-[46px] leading-none text-brand-red block">13</span>
                <span className="text-[11px] font-medium text-brand-muted tracking-wider mt-1 block uppercase">Years Legacy</span>
              </div>
              <div>
                <span className="font-bebas text-[46px] leading-none text-brand-red block">5000</span>
                <span className="text-[11px] font-medium text-brand-muted tracking-wider mt-1 block uppercase">Students Trained</span>
              </div>
              <div>
                <span className="font-bebas text-[46px] leading-none text-brand-red block">200</span>
                <span className="text-[11px] font-medium text-brand-muted tracking-wider mt-1 block uppercase">Stage Shows</span>
              </div>
              <div>
                <span className="font-bebas text-[46px] leading-none text-brand-red block">10</span>
                <span className="text-[11px] font-medium text-brand-muted tracking-wider mt-1 block uppercase">Titles Won</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIRE DIVIDER */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent"></div>

      {/* ACHIEVEMENTS (CHAMPIONSHIPS) */}
      <section id="achievements" className="bg-brand-dark px-[5%] py-[100px]">
        <div className="max-w-[1300px] mx-auto">
          <div className="mb-12 text-center">
            <h2 className="font-syne font-extrabold text-[clamp(30px,4vw,52px)] leading-none text-white uppercase">
              Championship <span className="text-brand-red text-shadow-red">Winners</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
            {[
              { src: "championship winners/instagram_image_2026-06-01_11-50-16.jpg", alt: "Spritza 2K23 Champion Trophy Lift" },
              { src: "championship winners/instagram_image_2026-06-01_11-51-48.jpg", alt: "KOB Auditions Group Victory Photo" },
              { src: "championship winners/instagram_image_2026-06-01_11-52-39_1.jpg", alt: "Thathim Competitive Stage Performance" },
              { src: "championship winners/instagram_image_2026-06-01_11-52-41_2.jpg", alt: "Regional Western Dance Championship Awards Ceremony" }
            ].map((win, idx) => (
              <div key={idx} className="bg-brand-card border border-brand-red/20 rounded-xl overflow-hidden aspect-square shadow-lg hover:-translate-y-1.5 hover:border-brand-red/45 hover:shadow-[0_20px_60px_rgba(180,0,0,0.15)] transition-all duration-500 group">
                <img src={win.src} alt={win.alt} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIRE DIVIDER */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent"></div>

      {/* SERVICES */}
      <div id="services" className="bg-brand-black">
        {/* REGULAR CLASSES SECTION */}
        <section id="regular-classes" className="px-[5%] pt-[100px] pb-[50px]">
          <div className="max-w-[1300px] mx-auto">
            <div className="mb-12">
              <span className="text-brand-red text-[11px] font-medium tracking-[0.3em] uppercase block mb-3">What We Offer</span>
              <h2 className="font-syne font-extrabold text-[clamp(30px,4vw,52px)] leading-none uppercase text-white">
                Regular <span className="text-brand-red text-shadow-red">Dance</span> Classes
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularClasses.map((svc, idx) => (
                <div 
                  key={idx} 
                  className="bg-brand-card border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 hover:border-brand-red/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-400"
                >
                  <div className="w-full aspect-[16/10] overflow-hidden bg-brand-card2">
                    <img src={svc.img} alt={svc.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.06]" />
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-syne font-extrabold text-xl text-white mb-2">{svc.title}</h3>
                      <p className="text-sm text-brand-muted font-light leading-relaxed">{svc.desc}</p>
                    </div>
                    <div>
                      <span className="inline-block text-[11px] font-semibold tracking-wider text-red-500 uppercase mb-3">
                        {svc.tag}
                      </span>
                      <a 
                        href={svc.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="block w-full text-center bg-brand-red hover:bg-brand-red2 text-white py-3 rounded-lg text-xs font-semibold tracking-widest uppercase shadow-[0_4px_15px_rgba(180,0,0,0.35)] transition-all duration-300 hover:translate-y-[-1px]"
                      >
                        {svc.btnText}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DANCE EVENTS SECTION */}
        <section id="dance-events" className="px-[5%] pt-[50px] pb-[100px]">
          <div className="max-w-[1300px] mx-auto">
            <div className="mb-12">
              <span className="text-brand-red text-[11px] font-medium tracking-[0.3em] uppercase block mb-3">Special Bookings</span>
              <h2 className="font-syne font-extrabold text-[clamp(30px,4vw,52px)] leading-none uppercase text-white">
                Dance <span className="text-brand-red text-shadow-red">Events</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {danceEvents.map((svc, idx) => (
                <div 
                  key={idx} 
                  className="bg-brand-card border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 hover:border-brand-red/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-400"
                >
                  <div className="w-full aspect-[16/10] overflow-hidden bg-brand-card2">
                    <img src={svc.img} alt={svc.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.06]" />
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-syne font-extrabold text-xl text-white mb-2">{svc.title}</h3>
                      <p className="text-sm text-brand-muted font-light leading-relaxed">{svc.desc}</p>
                    </div>
                    <div>
                      <span className="inline-block text-[11px] font-semibold tracking-wider text-red-500 uppercase mb-3">
                        {svc.tag}
                      </span>
                      <a 
                        href={svc.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="block w-full text-center bg-brand-red hover:bg-brand-red2 text-white py-3 rounded-lg text-xs font-semibold tracking-widest uppercase shadow-[0_4px_15px_rgba(180,0,0,0.35)] transition-all duration-300 hover:translate-y-[-1px]"
                      >
                        {svc.btnText}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* FIRE DIVIDER */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent"></div>

      {/* STATS SECTION */}
      <section id="stats" className="bg-brand-black p-0">
        <div className="max-w-[1300px] mx-auto grid grid-cols-2 lg:grid-cols-4 border-l border-white/5">
          {[
            { num: "12+", label: "YEARS OF EXCELLENCE" },
            { num: "5K+", label: "ACTIVE STUDENTS" },
            { num: "151+", label: "5-STAR RATINGS" },
            { num: "100%", label: "STAGE CONFIDENCE" }
          ].map((stat, idx) => (
            <div key={idx} className="bg-brand-card p-10 sm:p-12 text-center border-r border-t border-b border-white/5 hover:bg-brand-card2 transition-colors duration-300">
              <span className="font-bebas text-[54px] sm:text-[72px] leading-none text-brand-red text-shadow-red block">{stat.num}</span>
              <span className="text-[11px] font-medium text-brand-muted tracking-widest mt-2 block uppercase">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FIRE DIVIDER */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent"></div>

      {/* VIDEO REELS */}
      <section id="reels" className="bg-brand-dark px-[5%] py-[100px]">
        <div className="max-w-[1300px] mx-auto">
          <div className="mb-12">
            <span className="text-brand-red text-[11px] font-medium tracking-[0.3em] uppercase block mb-3">Watch the Magic</span>
            <h2 className="font-syne font-extrabold text-[clamp(30px,4vw,52px)] leading-none uppercase text-white">
              Performances <span className="text-brand-red text-shadow-red">In</span> Action
            </h2>
          </div>
          
          <div className="grid grid-cols-12 gap-[18px]">
            {reels.map((reel) => (
              <div 
                key={reel.id}
                onMouseEnter={(e) => handleVideoHover(e, true)}
                onMouseLeave={(e) => handleVideoHover(e, false)}
                onTouchStart={(e) => handleVideoHover(e, true)}
                className={`relative rounded-2xl overflow-hidden bg-brand-card border border-white/5 cursor-pointer shadow-lg hover:border-brand-red/40 hover:shadow-2xl transition-all duration-400 ${reel.landscape ? 'col-span-12 md:col-span-5 aspect-video' : 'col-span-12 md:col-span-2 aspect-[9/16]'}`}
              >
                <video src={reel.src} loop muted playsInline className="absolute inset-0 w-full h-full object-cover rounded-[13px] pointer-events-none"></video>
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 p-6 text-center transition-opacity duration-300 hover:opacity-0">
                  <div className="w-[52px] h-[52px] rounded-full bg-brand-red/90 flex items-center justify-center text-lg text-white shadow-[0_0_30px_rgba(180,0,0,0.5)] transition-all duration-300 hover:scale-110">
                    ▶
                  </div>
                  <span className="text-xs text-brand-muted font-cormorant italic">{reel.label}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-[8] opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span className="absolute bottom-4 left-4 right-4 text-xs font-semibold text-white/80 tracking-wider uppercase">
                    Play Video
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIRE DIVIDER */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent"></div>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="bg-brand-black px-[5%] py-[100px]">
        <div className="max-w-[1300px] mx-auto">
          <div className="mb-12">
            <span className="text-brand-red text-[11px] font-medium tracking-[0.3em] uppercase block mb-3">What They Say</span>
            <h2 className="font-syne font-extrabold text-[clamp(30px,4vw,52px)] leading-none uppercase text-white">
              Real <span className="text-brand-red text-shadow-red">Stories</span>, Real <span className="text-brand-red text-shadow-red">Results</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
            {[
              {
                stars: "★★★★★",
                text: "My daughter was extremely shy before joining KJ. Within 6 months she performed on a proper stage in front of hundreds. The trainers genuinely care about every student.",
                av: "PR", name: "Priya Rajan", role: "Parent of Student · Chengalpattu"
              },
              {
                stars: "★★★★★",
                text: "KJ choreographed our entire sangeet and our guests are still talking about it a year later. Concepts, practice scheduling, everything — absolute professionals.",
                av: "MK", name: "Meena & Karthik", role: "Bride & Groom · Chennai"
              },
              {
                stars: "★★★★★",
                text: "We hired KJ for our company annual day flash mob. It blew everyone away — high energy, perfectly timed, zero hassle on our end. Will absolutely book again.",
                av: "SR", name: "Suresh Ramakrishnan", role: "HR Manager · Corporate Event"
              }
            ].map((testi, idx) => (
              <div key={idx} className="bg-brand-card border border-white/5 rounded-2xl p-8 relative overflow-hidden hover:border-brand-red/10 transition-colors duration-300 after:content-['”'] after:absolute after:top-0 after:right-6 after:font-cormorant after:text-[100px] after:text-brand-red/5 after:pointer-events-none">
                <div className="text-yellow-400 text-sm tracking-[3px] mb-4">{testi.stars}</div>
                <p className="text-sm text-white/60 font-light leading-relaxed mb-6 italic">"{testi.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-[42px] h-[42px] rounded-full bg-gradient-to-br from-brand-crimson to-brand-red flex items-center justify-center font-syne font-extrabold text-sm text-white shrink-0">{testi.av}</div>
                  <div>
                    <h4 className="font-semibold text-sm text-white leading-none">{testi.name}</h4>
                    <span className="text-[11px] text-brand-muted mt-1 block">{testi.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-10">
            <div className="inline-flex items-center gap-3 bg-brand-card border border-yellow-500/10 rounded-full px-7 py-3">
              <span className="text-yellow-400 text-xl leading-none">★</span>
              <span className="font-syne font-extrabold text-xl text-white">4.8</span>
              <span className="text-xs text-brand-muted">from 151+ verified reviews · JustDial</span>
            </div>
          </div>
        </div>
      </section>

      {/* FIRE DIVIDER */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent"></div>

      {/* OUR STORY (ABOUT - DEMOTED / MOVED RIGHT BEFORE FAQ) */}
      <section id="story" className="bg-brand-dark px-[5%] py-[100px]">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[88px] items-center">
          <div className="relative h-[320px] sm:h-[450px] lg:h-[540px]">
            {/* Rounded white card wrapper */}
            <div className="absolute inset-0 bg-white rounded-3xl overflow-hidden flex flex-col items-center justify-center p-8 shadow-lg">
              <img src="logo.jpeg" alt="KJ Logo" className="w-[80%] h-[80%] object-contain z-0" />
              
              {/* Grey banner at the bottom */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#707070] text-[#f5f5f5] text-[10px] tracking-[0.2em] font-semibold uppercase text-center py-2.5 rounded-md border border-white/10">
                ESTABLISHED . CHENGALPATTU . 2012
              </div>
            </div>
            
            {/* Red 4.8 star badge overlay in bottom right corner */}
            <div className="absolute bottom-[-15px] right-[10px] bg-brand-red text-white rounded-xl px-5 py-3 shadow-[0_12px_40px_rgba(180,0,0,0.45)] z-10 font-syne font-extrabold text-2xl flex items-center justify-center">
              4.8★
            </div>
          </div>

          <div>
            <span className="text-brand-red text-[11px] font-medium tracking-[0.3em] uppercase block mb-3">About the Academy</span>
            <h2 className="font-syne font-extrabold text-[clamp(40px,4.5vw,60px)] leading-[1.05] mb-6 uppercase text-white">
              Not <span className="text-brand-red">Just</span> a<br />
              <span className="text-brand-red">Class</span>.<br />
              A <span className="text-brand-red text-shadow-red-sm">Legacy</span>.
            </h2>
            <p className="text-brand-muted leading-relaxed font-light mb-4">
              KJ Dance Academy was born in 2012 on Devadoss Street, Chengalpattu with one mission — to give every student, from age 5 to 50, the stage they deserve.
            </p>
            <p className="text-brand-muted leading-relaxed font-light mb-6">
              We train all western styles: Hip-Hop, Contemporary, Jazz and Freestyle. Whether you're stepping on a dance floor for the first time or going for the next championship trophy, KJ is home.
            </p>
            <div className="flex flex-col gap-4">
              {[
                { year: "2012", title: "Founded", desc: "Academy opens on Devadoss Street, Chengalpattu" },
                { year: "2023", title: "Spritza 2K23 Champions", desc: "Students win top title at competitive stage event" },
                { year: "2023", title: "Thathim Title + KOB Audition Win", desc: "Double championship year — Tamil Nadu stage dominance" },
                { year: "2025", title: "5+ Years at Gokulam School", desc: "Celebrated legacy annual day partnership continues" }
              ].map((milestone, idx) => (
                <div key={idx} className="flex gap-5 py-4 border-b border-white/5">
                  <span className="font-bebas text-2xl text-brand-red shrink-0 w-14 leading-none">{milestone.year}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-0.5">{milestone.title}</h4>
                    <span className="text-xs text-brand-muted font-light">{milestone.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FIRE DIVIDER */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent"></div>

      {/* CONTACT */}
      <section id="contact" className="bg-brand-black px-[5%] py-[100px]">
        <div className="max-w-[1300px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* LEFT COLUMN: Why Choose Us & WhatsApp Card */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {/* Trust Building Card */}
              <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-brand-red/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-all duration-300">
                <span className="text-brand-red text-[11px] font-medium tracking-[0.3em] uppercase block mb-3">Why Us</span>
                <h3 className="font-syne font-extrabold text-2xl text-white mb-6 uppercase">
                  Why Choose <span className="text-brand-red">KJ</span> Dance Academy?
                </h3>
                <ul className="list-none p-0 flex flex-col gap-4">
                  {[
                    "Established Since 2012",
                    "Professional Choreographers",
                    "Wedding & Event Specialists",
                    "Flexible Batch Timings",
                    "Performance Opportunities",
                    "Hundreds of Happy Students"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-white/70 font-light">
                      <span className="w-5 h-5 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red text-xs shrink-0">✔</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-8 relative overflow-hidden hover:border-green-500/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-all duration-300 after:content-['💬'] after:absolute after:top-[-10px] after:right-4 after:text-[100px] after:opacity-[0.03] after:pointer-events-none">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">💬</span>
                  <h4 className="font-syne font-extrabold text-lg text-white">Have Questions?</h4>
                </div>
                <p className="text-sm text-brand-muted font-light leading-relaxed mb-6">
                  Our team is available to help with class schedules, batch timings, event bookings, and enrollment information.
                </p>
                <div className="bg-green-500/5 border border-green-500/15 rounded-lg px-4 py-2 text-xs text-green-500 font-medium tracking-wide uppercase text-center mb-6">
                  Average Response Time: Under 10 Minutes
                </div>
                <a 
                  href="https://wa.me/919080676020?text=Hi%20KJ%20Dance%20Academy!%20I%27d%20like%20to%20ask%20a%20question%20about%20classes%20or%20events." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-[#25D366] hover:bg-[#20ba59] text-white py-3.5 rounded-lg text-xs font-semibold tracking-widest uppercase shadow-[0_4px_15px_rgba(37,211,102,0.25)] transition-all duration-300 hover:translate-y-[-1px]"
                >
                  CHAT ON WHATSAPP
                </a>
              </div>

              {/* Address / Contact Info */}
              <div className="flex flex-col gap-4">
                {[
                  { icon: "📍", label: "Address", val: "Devadoss Street, Vedachalam Nagar, Chengalpattu, Tamil Nadu – 603 001" },
                  { icon: "📞", label: "Phone", val: "+91 98653 57670 / +91 81222 66887", phoneLink: true }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-5 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-xl hover:border-brand-red/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-colors duration-300">
                    <span className="text-xl shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <span className="text-[10px] font-semibold tracking-widest uppercase text-brand-red block mb-1">{item.label}</span>
                      {item.phoneLink ? (
                        <div className="text-sm text-white">
                          <a href="tel:+919865357670" className="hover:text-red-400">+91 98653 57670</a>
                          <br />
                          <a href="tel:+918122266887" className="hover:text-red-400">+91 81222 66887</a>
                        </div>
                      ) : (
                        <span className="text-sm text-white">{item.val}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Start Your Dance Journey Form */}
            <div className="lg:col-span-7 bg-white/[0.02] backdrop-blur-lg border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl hover:border-brand-red/20 transition-all duration-300">
              <span className="text-brand-red text-[11px] font-medium tracking-[0.3em] uppercase block mb-3">Enquiry Form</span>
              <h2 className="font-syne font-extrabold text-[clamp(28px,3vw,44px)] leading-[1.1] uppercase text-white mb-4">
                Start <span className="text-brand-red text-shadow-red">Your</span> Dance <span className="text-brand-red text-shadow-red">Journey</span>
              </h2>
              <p className="text-sm text-brand-muted font-light leading-relaxed mb-8">
                Tell us about your goals, preferred class, or event requirements and our team will get back to you.
              </p>

              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-semibold tracking-widest text-brand-muted uppercase">Full Name</label>
                    <input type="text" placeholder="Arjun Kumar" className="bg-brand-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red focus:ring-1 focus:ring-brand-red/50 focus:bg-brand-red/5 transition-all outline-none" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-semibold tracking-widest text-brand-muted uppercase">Phone Number</label>
                    <input type="tel" placeholder="+91 98765 43210" className="bg-brand-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red focus:ring-1 focus:ring-brand-red/50 focus:bg-brand-red/5 transition-all outline-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-semibold tracking-widest text-brand-muted uppercase">Email Address</label>
                    <input type="email" placeholder="arjun@email.com" className="bg-brand-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red focus:ring-1 focus:ring-brand-red/50 focus:bg-brand-red/5 transition-all outline-none" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-semibold tracking-widest text-brand-muted uppercase">Select Service</label>
                    <div className="relative">
                      <select className="w-full bg-brand-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red focus:ring-1 focus:ring-brand-red/50 focus:bg-brand-red/5 transition-all outline-none appearance-none cursor-pointer">
                        <option value="" className="bg-[#0e0e0e] text-white">Select a service...</option>
                        {[
                          "Kids Dance Classes",
                          "Adults Dance Classes",
                          "Wedding Choreography",
                          "Corporate Events",
                          "Stage Performances",
                          "Private Training"
                        ].map((opt, i) => (
                          <option key={i} className="bg-[#0e0e0e] text-white">{opt}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-xs text-brand-muted">▼</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-semibold tracking-widest text-brand-muted uppercase">Preferred Batch Timing</label>
                    <input type="text" placeholder="e.g. Weekends Evening" className="bg-brand-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red focus:ring-1 focus:ring-brand-red/50 focus:bg-brand-red/5 transition-all outline-none" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-semibold tracking-widest text-brand-muted uppercase">Event Date (optional)</label>
                    <input type="text" placeholder="e.g. Oct 2026" className="bg-brand-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red focus:ring-1 focus:ring-brand-red/50 focus:bg-brand-red/5 transition-all outline-none" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-semibold tracking-widest text-brand-muted uppercase">Message</label>
                  <textarea placeholder="Tell us about your goals, preferred styles, event requirements..." className="bg-brand-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-brand-red focus:ring-1 focus:ring-brand-red/50 focus:bg-brand-red/5 transition-all outline-none resize-y min-h-[110px]"></textarea>
                </div>

                <button className="w-full bg-brand-red hover:bg-brand-red2 text-white py-4 rounded-lg text-sm font-semibold tracking-widest uppercase transition-all duration-300 shadow-[0_6px_24px_rgba(180,0,0,0.35)] hover:-translate-y-0.5 flex items-center justify-center gap-2">
                  ENQUIRE NOW →
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#040404] px-[5%] py-20 border-t border-brand-red/10">
        <div className="max-w-[1300px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 pb-14 border-b border-white/5 mb-9">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-full bg-white overflow-hidden p-[2px] shadow-[0_0_0_1px_rgba(180,0,0,0.25)]">
                  <img src="logo.jpeg" alt="Logo" className="w-full h-full object-contain rounded-full" />
                </div>
                <span className="font-syne font-extrabold text-sm tracking-wider uppercase text-white">KJ Dance Academy</span>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed max-w-xs mb-4 font-light">Elevating western dance in Chengalpattu since 2012. Join us to transform your passion into stage performance.</p>
              <span className="text-[11px] text-brand-red/60 tracking-wider font-semibold block uppercase">Spritza & KOB Winners</span>
            </div>

            <div>
              <h4 className="font-syne font-bold text-xs tracking-widest text-white uppercase mb-4.5">Quick Links</h4>
              <ul className="list-none flex flex-col gap-2.5 p-0">
                {['hero', 'achievements', 'services', 'reels', 'testimonials', 'story'].map((sect) => (
                  <li key={sect}>
                    <a href={`#${sect}`} className="text-xs text-brand-muted hover:text-brand-red/80 transition-colors font-light uppercase">
                      {sect === 'achievements' ? 'Wins' : sect === 'story' ? 'Our Story' : sect}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-syne font-bold text-xs tracking-widest text-white uppercase mb-4.5">Contact Us</h4>
              <p className="text-xs text-brand-muted mb-2 font-light leading-relaxed">Devadoss Street, Vedachalam Nagar, Chengalpattu, Tamil Nadu – 603 001</p>
              <p className="text-xs text-brand-muted mb-2 font-light"><a href="tel:+919865357670" className="hover:text-red-400">+91 98653 57670</a></p>
              <p className="text-xs text-brand-muted font-light"><a href="mailto:info@kjdanceacademy.com" className="hover:text-red-400">info@kjdanceacademy.com</a></p>
            </div>

            <div>
              <h4 className="font-syne font-bold text-xs tracking-widest text-white uppercase mb-4.5">Social Media</h4>
              <ul className="list-none flex flex-col gap-2.5 p-0">
                <li><a href="https://www.instagram.com/kjdanceacademy" target="_blank" rel="noopener noreferrer" className="text-xs text-brand-muted hover:text-red-400 transition-colors font-light uppercase">Instagram</a></li>
                <li><a href="https://wa.me/919865357670" target="_blank" rel="noopener noreferrer" className="text-xs text-brand-muted hover:text-red-400 transition-colors font-light uppercase">WhatsApp</a></li>
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-3">
            <span className="text-[12px] text-white/20">© {new Date().getFullYear()} KJ Dance Academy. All rights reserved.</span>
            <span className="text-[12px] text-white/20">Made with <span className="text-brand-red/60 font-semibold">♥</span> in India</span>
          </div>
        </div>
      </footer>

      {/* WHATSAPP FLOAT BUTTON */}
      <a 
        href="https://wa.me/919865357670?text=Hi%20KJ%20Dance%20Academy!%20I%27d%20like%20to%20know%20more." 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-7 right-7 z-[99] w-[54px] h-[54px] rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_6px_24px_rgba(37,211,102,0.45)] hover:scale-110 transition-transform duration-300 group"
      >
        <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] text-white fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span className="absolute w-full h-full rounded-full bg-[#25D366]/40 group-hover:animate-ping -z-10"></span>
      </a>
    </div>
  );
}
