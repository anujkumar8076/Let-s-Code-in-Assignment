import { useState, useEffect } from 'react';

// Icons as SVG components
const CodeIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

const RocketIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const BrainIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

const UsersIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const DocumentIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const StarIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const SunIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const PlayIcon = () => (
  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['tools', 'roadmap', 'community', 'testimonials'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const tools = [
    {
      icon: <BrainIcon />,
      title: "Job Ready Score",
      description: "Brutally honest AI score on your resume, LinkedIn & GitHub — with a personalised 90-day action plan.",
      badge: "New",
      color: "from-violet-500 to-purple-600"
    },
    {
      icon: <CodeIcon />,
      title: "Mock Interview",
      description: "AI-generated MCQ tests across 35+ topics — DSA, CS fundamentals, aptitude & more.",
      popular: true,
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: <DocumentIcon />,
      title: "AI Resume Studio",
      description: "Score, edit & AI-improve your resume in one flow — download as PDF or DOC. 95% ATS pass rate.",
      color: "from-emerald-500 to-teal-600"
    },
    {
      icon: <UsersIcon />,
      title: "LinkedIn Optimizer",
      description: "AI suggestions to improve headline, summary & skills so recruiters find you first. 3.5x more views.",
      color: "from-orange-500 to-red-600"
    },
    {
      icon: <RocketIcon />,
      title: "AI Job Finder",
      description: "AI searches 5+ live job boards, scores every job by fit, and tells you whether to apply.",
      badge: "New",
      color: "from-pink-500 to-rose-600"
    },
    {
      icon: <DocumentIcon />,
      title: "Cover Letter AI",
      description: "Paste resume & JD — AI writes an ATS-optimised cover letter with keywords in seconds.",
      badge: "New",
      color: "from-indigo-500 to-blue-600"
    },
    {
      icon: <CheckIcon />,
      title: "Job Tracker",
      description: "Track every application in one Kanban board — status updates, interview prep links, and more.",
      color: "from-amber-500 to-yellow-600"
    },
    {
      icon: <CodeIcon />,
      title: "GitHub Optimizer",
      description: "Full AI review of your GitHub — profile score, README feedback, repo analysis & action plan.",
      badge: "New",
      color: "from-slate-600 to-gray-700"
    }
  ];

  const communities = [
    { emoji: "👥", title: "DSA Masters", description: "Master Data Structures & Algorithms" },
    { emoji: "⚛️", title: "Full Stack Hub", description: "Modern web development" },
    { emoji: "☁️", title: "Cloud Computing", description: "AWS, Azure, GCP" },
    { emoji: "🐱", title: "Open Source", description: "Contribute & grow portfolio" },
    { emoji: "🧠", title: "AI/ML Engineers", description: "AI & Deep Learning" },
    { emoji: "🗄️", title: "Data Science", description: "Data analysis & visualization" },
    { emoji: "🛡️", title: "Cyber Security", description: "Ethical hacking & security" },
    { emoji: "🧪", title: "QA Community", description: "Testing methodologies" }
  ];

  const testimonials = [
    {
      quote: "I just wanted to thank you for your material. It really helped me land a job at TCS. I'm very thankful for it.",
      name: "Jinal Mehta",
      college: "DJ Sanghvi College of Engineering",
      batch: "2025",
      achievement: "Landed a job at TCS"
    },
    {
      quote: "I want to express my deepest gratitude to the Let's Code community. The abundance of technical resources here is astounding.",
      name: "Kuldeep Panwar",
      college: "Indore Institute of Science and Technology",
      batch: "2025",
      achievement: "Accelerated learning journey"
    },
    {
      quote: "I wanted to extend a heartfelt thank you for the valuable information you share. Your contributions have a positive impact on our education.",
      name: "Megha Chhapre",
      college: "Medicaps University Indore",
      batch: "2024",
      achievement: "Career development support"
    }
  ];

  const stats = [
    { number: "1,00,000+", label: "Engineers" },
    { number: "8", label: "Free AI Tools" },
    { number: "35+", label: "Interview Topics" },
    { number: "25+", label: "Company Guides" }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-white via-gray-50 to-white'}`}>
      {/* Custom Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
          50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
        }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? (darkMode ? 'bg-gray-900/95 backdrop-blur-md shadow-lg' : 'bg-white/95 backdrop-blur-md shadow-lg') : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                <CodeIcon />
              </div>
              <span className={`text-xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent`}>
                Let's Code
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['Tools', 'Roadmap', 'Community', 'Stories'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`font-medium transition-all duration-300 hover:text-indigo-600 ${activeSection === item.toLowerCase() ? 'text-indigo-600' : (darkMode ? 'text-gray-300' : 'text-gray-600')}`}
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full transition-all duration-300 ${darkMode ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? <SunIcon /> : <MoonIcon />}
              </button>
              <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-0.5 animate-pulse-glow">
                Get Started Free
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 md:hidden">
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full ${darkMode ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-gray-700'}`}
              >
                {darkMode ? <SunIcon /> : <MoonIcon />}
              </button>
              <button 
                className={`p-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-t animate-fadeIn`}>
            <div className="px-4 py-4 space-y-4">
              {['Tools', 'Roadmap', 'Community', 'Stories'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`block font-medium ${darkMode ? 'text-gray-300 hover:text-indigo-400' : 'text-gray-600 hover:text-indigo-600'}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-full font-semibold">
                Get Started Free
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-indigo-400/30 to-purple-400/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-pink-400/30 to-rose-400/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-fadeIn ${darkMode ? 'bg-indigo-900/50 text-indigo-300' : 'bg-indigo-100 text-indigo-700'}`}>
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Trusted by 1,00,000+ Engineers
          </div>
          
          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight animate-fadeInUp ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Everything You Need to
            <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
              Land Your Dream Job
            </span>
          </h1>
          
          <p className={`text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed animate-fadeIn ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} style={{ animationDelay: '200ms' }}>
            8 free AI career tools, 1000+ interview resources, company prep guides, job tracker, 
            and a community of 1 lakh+ engineers — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fadeIn" style={{ animationDelay: '400ms' }}>
            <button className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
              Check Job Ready Score — Free
              <ArrowRightIcon />
            </button>
            <button className={`group px-8 py-4 rounded-full font-bold text-lg border-2 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2 ${darkMode ? 'bg-gray-800 text-white border-gray-600 hover:border-indigo-500' : 'bg-white text-gray-800 border-gray-200 hover:border-indigo-300'}`}>
              <PlayIcon /> Start Mock Interview
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 animate-fadeInUp" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className={`py-20 md:py-32 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${darkMode ? 'bg-indigo-900/50 text-indigo-300' : 'bg-indigo-100 text-indigo-700'}`}>
              🚀 AI-Powered · Always Free
            </span>
            <h2 className={`text-3xl md:text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Prepare Smarter, Get Hired Faster
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Eight free tools built to crack placements — resume builder, mock tests, ATS scanner, 
              job finder, cover letter, job tracker and more.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <div 
                key={index}
                className={`group relative rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border overflow-hidden animate-fadeIn`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                {tool.popular && (
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
                    ⭐ Most Popular
                  </span>
                )}
                {tool.badge && (
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
                    ✨ {tool.badge}
                  </span>
                )}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                  {tool.icon}
                </div>
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{tool.title}</h3>
                <p className={`mb-4 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{tool.description}</p>
                <button className={`font-semibold flex items-center gap-2 group-hover:gap-3 transition-all duration-300 ${darkMode ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'}`}>
                  Get Started <ArrowRightIcon />
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fadeIn">
            <button className="bg-gradient-to-r from-gray-900 to-gray-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              Open Full AI Toolkit →
            </button>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="py-20 md:py-32 bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
              📍 Your Placement Roadmap
            </span>
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              From Student to Employed
            </h2>
            <p className="text-lg text-indigo-200 max-w-2xl mx-auto">
              Every stage of your placement journey — covered in one platform.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-2xl mb-4 shadow-lg">
                📚
              </div>
              <h3 className="text-xl font-bold mb-3">Roadmaps</h3>
              <p className="text-indigo-200">Step-by-step learning paths for DSA, System Design, React, Backend, DevOps, ML & AI.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-2xl mb-4 shadow-lg">
                💼
              </div>
              <h3 className="text-xl font-bold mb-3">Company PYQs</h3>
              <p className="text-indigo-200">Previous year questions from TCS, Wipro, Infosys, Amazon, Microsoft, Cognizant & more.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white text-2xl mb-4 shadow-lg">
                🏆
              </div>
              <h3 className="text-xl font-bold mb-3">100 Days DSA</h3>
              <p className="text-indigo-200">Community DSA contest series — compete, learn, and win prizes. Free T-shirts for top 5 winners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Opportunities Section */}
      <section className={`py-20 md:py-32 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${darkMode ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-700'}`}>
              💼 Opportunities
            </span>
            <h2 className={`text-3xl md:text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Trusted by 10,000+ Job Seekers
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Get daily job updates, premium batch-wise alerts & startup opportunities across India.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className={`rounded-2xl p-8 border hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${darkMode ? 'bg-green-900/20 border-green-800' : 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200'}`}>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-2xl mb-4 shadow-lg">
                📢
              </div>
              <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Free Job Updates</h3>
              <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Daily job alerts on WhatsApp, Telegram & LinkedIn — free, no spam, direct apply links.</p>
              <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300">
                Join Free →
              </button>
            </div>

            <div className={`rounded-2xl p-8 border hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${darkMode ? 'bg-purple-900/20 border-purple-800' : 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200'}`}>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-2xl mb-4 shadow-lg">
                🚀
              </div>
              <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Startup Opportunities</h3>
              <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Curated startup jobs from Bangalore, Hyderabad, Pune & more — including 100% remote & unicorns.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${darkMode ? 'bg-gray-800 text-purple-300' : 'bg-white text-purple-700'}`}>Bangalore</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${darkMode ? 'bg-gray-800 text-purple-300' : 'bg-white text-purple-700'}`}>Remote</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${darkMode ? 'bg-gray-800 text-purple-300' : 'bg-white text-purple-700'}`}>Unicorns</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${darkMode ? 'bg-gray-800 text-purple-300' : 'bg-white text-purple-700'}`}>Product</span>
              </div>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300">
                Explore Startups →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className={`py-20 md:py-32 ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-b from-gray-50 to-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${darkMode ? 'bg-amber-900/50 text-amber-300' : 'bg-amber-100 text-amber-700'}`}>
              ⭐ Student Success Stories
            </span>
            <h2 className={`text-3xl md:text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              What Our Community Says
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Join thousands of students who have transformed their careers with Let's Code.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className={`rounded-2xl p-8 shadow-lg border hover:shadow-xl transition-all duration-300 animate-fadeIn`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className={`italic mb-6 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {testimonial.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <div className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{testimonial.name}</div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{testimonial.college}</div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Batch {testimonial.batch}</div>
                  </div>
                </div>
                <div className={`mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${darkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'}`}>
                  <CheckIcon /> {testimonial.achievement}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className={`py-20 md:py-32 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'}`}>
              🤝 Join Our Tech Communities
            </span>
            <h2 className={`text-3xl md:text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Connect with Like-Minded Developers
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Free to join · 24/7 Support · Instant Access
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {communities.map((community, index) => (
              <div 
                key={index}
                className={`rounded-xl p-6 border hover:shadow-lg transition-all duration-300 cursor-pointer group animate-fadeIn`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="text-4xl mb-3 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">{community.emoji}</div>
                <h4 className={`font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{community.title}</h4>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{community.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 animate-fadeInUp">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto animate-fadeIn" style={{ animationDelay: '200ms' }}>
            Join 1,00,000+ engineers who are already preparing smarter with Let's Code. 
            It's completely free — no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeIn" style={{ animationDelay: '400ms' }}>
            <button className="bg-white text-indigo-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              Get Started Free
            </button>
            <button className="bg-transparent text-white px-8 py-4 rounded-full font-bold text-lg border-2 border-white/50 hover:bg-white/10 transition-all duration-300">
              Explore Resources
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-black' : 'bg-gray-900'} text-white py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <CodeIcon />
                </div>
                <span className="text-xl font-black">Let's Code</span>
              </div>
              <p className="text-gray-400">
                Free placement prep & DSA roadmaps trusted by 1,00,000+ engineers across India.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">DSA Roadmaps</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Interview Questions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Company PYQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Placement Kit</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">AI Tools</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Job Ready Score</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mock Interview</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resume Studio</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Job Finder</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">WhatsApp Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Telegram Channel</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Let's Code. Made with ❤️ for Indian students.
            </p>
            <div className="flex gap-6 text-gray-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
