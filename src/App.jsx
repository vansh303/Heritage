import { useState } from "react";
import {
  Search, MapPin, Compass, Bookmark, User, Map,
  Star, Headphones, MessageCircle, X, Send, ChevronRight,
  Globe, Navigation, Mic, Sparkles, ArrowRight, Clock
} from "lucide-react";

const monuments = [
  {
    id: 1,
    name: "Taj Mahal",
    location: "Agra, UP",
    distance: "2.4 km",
    rating: 4.9,
    reviews: 12483,
    category: "Mughal",
    era: "1632 CE",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&q=80",
    gradient: "from-amber-900/60 to-stone-900/80",
  },
  {
    id: 2,
    name: "Qutub Minar",
    location: "New Delhi",
    distance: "5.1 km",
    rating: 4.7,
    reviews: 9821,
    category: "Sultanate",
    era: "1193 CE",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&q=80",
    gradient: "from-red-900/60 to-stone-900/80",
  },
  {
    id: 3,
    name: "Hawa Mahal",
    location: "Jaipur, RJ",
    distance: "8.3 km",
    rating: 4.8,
    reviews: 7654,
    category: "Rajput",
    era: "1799 CE",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&q=80",
    gradient: "from-pink-900/60 to-stone-900/80",
  },
  {
    id: 4,
    name: "Hampi Ruins",
    location: "Karnataka",
    distance: "12.7 km",
    rating: 4.6,
    reviews: 5430,
    category: "Vijayanagara",
    era: "1336 CE",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&q=80",
    gradient: "from-orange-900/60 to-stone-900/80",
  },
  {
    id: 5,
    name: "Konark Sun Temple",
    location: "Odisha",
    distance: "18.2 km",
    rating: 4.8,
    reviews: 6112,
    category: "Ganga Dynasty",
    era: "1250 CE",
    image: "https://images.unsplash.com/photo-1601921004897-b7d582836990?w=400&q=80",
    gradient: "from-yellow-900/60 to-stone-900/80",
  },
  {
    id: 6,
    name: "Ellora Caves",
    location: "Aurangabad, MH",
    distance: "22.5 km",
    rating: 4.9,
    reviews: 8799,
    category: "Rock-Cut",
    era: "600 CE",
    image: "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=400&q=80",
    gradient: "from-stone-800/60 to-zinc-900/80",
  },
];

const chatMessages = [
  { role: "ai", text: "Namaste! 🙏 I'm your Virasat AI Guide. Ask me anything about India's heritage sites, history, or plan your visit!" },
];

export default function VirasatPath() {
  const [lang, setLang] = useState("EN");
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");
  const [activeNav, setActiveNav] = useState("explore");
  const [searchFocused, setSearchFocused] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");
    setTimeout(() => {
      setMessages([...newMessages, {
        role: "ai",
        text: "That's a wonderful question about our heritage! The site you're asking about has a rich history spanning over 800 years. Would you like me to narrate the full audio guide? 🎙️",
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F8F9FA] font-sans relative overflow-x-hidden">
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; }
        body { margin: 0; }

        .font-display { font-family: 'Cormorant Garamond', serif; }
        .font-body { font-family: 'DM Sans', sans-serif; }

        :root {
          --gold: #D4AF37;
          --gold-light: #F0D060;
          --charcoal: #1A1A1A;
          --off-white: #F8F9FA;
          --glass: rgba(255,255,255,0.05);
          --glass-border: rgba(212,175,55,0.2);
        }

        .glass {
          background: rgba(26, 26, 26, 0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(212, 175, 55, 0.15);
        }

        .glass-card {
          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(212,175,55,0.12);
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .glass-card:hover {
          background: rgba(212,175,55,0.06);
          border-color: rgba(212,175,55,0.35);
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(212,175,55,0.1);
        }

        .gold-text { color: #D4AF37; }
        .gold-gradient { background: linear-gradient(135deg, #D4AF37, #F0D060, #B8942A); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

        .btn-gold {
          background: linear-gradient(135deg, #D4AF37, #B8942A);
          color: #1A1A1A;
          font-weight: 600;
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
        }
        .btn-gold::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #F0D060, #D4AF37);
          opacity: 0;
          transition: opacity 0.25s;
        }
        .btn-gold:hover::after { opacity: 1; }
        .btn-gold:hover { transform: translateY(-1px); box-shadow: 0 8px 25px rgba(212,175,55,0.4); }
        .btn-gold span { position: relative; z-index: 1; }

        .search-glow:focus-within {
          box-shadow: 0 0 0 2px rgba(212,175,55,0.4), 0 8px 40px rgba(212,175,55,0.15);
        }

        .listen-btn {
          background: rgba(212,175,55,0.1);
          border: 1px solid rgba(212,175,55,0.3);
          color: #D4AF37;
          transition: all 0.25s;
        }
        .listen-btn:hover {
          background: rgba(212,175,55,0.2);
          border-color: #D4AF37;
          transform: scale(1.02);
        }

        .chat-btn-pulse::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          background: rgba(212,175,55,0.3);
          animation: pulse-ring 2s ease-out infinite;
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.9); opacity: 0.8; }
          100% { transform: scale(1.4); opacity: 0; }
        }

        .hero-bg {
          background-image: 
            radial-gradient(ellipse at 20% 50%, rgba(212,175,55,0.08) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(180,120,30,0.06) 0%, transparent 50%),
            url('https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1400&q=80');
          background-size: cover;
          background-position: center;
        }

        .shimmer {
          background: linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.05) 50%, transparent 100%);
          background-size: 200% 100%;
          animation: shimmer 3s infinite;
        }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }

        .scroll-fade-in {
          animation: fadeUp 0.6s ease both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .nav-dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background: #D4AF37;
          margin: 0 auto;
          transition: all 0.2s;
        }

        .category-pill {
          background: rgba(212,175,55,0.08);
          border: 1px solid rgba(212,175,55,0.2);
          color: rgba(248,249,250,0.7);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 20px;
        }

        .bottom-nav-safe { padding-bottom: env(safe-area-inset-bottom); }

        .chat-window {
          box-shadow: 0 25px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.15);
        }

        .message-bubble-ai {
          background: rgba(212,175,55,0.08);
          border: 1px solid rgba(212,175,55,0.15);
          border-radius: 0 16px 16px 16px;
        }
        .message-bubble-user {
          background: linear-gradient(135deg, #D4AF37, #B8942A);
          color: #1A1A1A;
          border-radius: 16px 0 16px 16px;
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(212,175,55,0.3); border-radius: 4px; }
      `}</style>

      {/* ═══════════════════════════════════════════
          STICKY NAVBAR
      ═══════════════════════════════════════════ */}
      <nav className="glass fixed top-0 left-0 right-0 z-50 font-body">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg btn-gold flex items-center justify-center">
              <span className="text-[#1A1A1A] font-display font-bold text-sm">V</span>
            </div>
            <span className="font-display text-xl font-bold tracking-wide gold-gradient">
              VirasatPath
            </span>
          </div>

          {/* Center tagline - hidden on mobile */}
          <div className="hidden md:flex items-center gap-1 text-xs text-[#F8F9FA]/40 font-body tracking-widest uppercase">
            <Sparkles size={10} className="gold-text" />
            <span>Heritage Navigation</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === "EN" ? "हि" : "EN")}
              className="glass rounded-full px-3 py-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F8F9FA]/70 hover:text-[#D4AF37] transition-colors"
            >
              <Globe size={12} className="gold-text" />
              <span>{lang === "EN" ? "हिंदी" : "English"}</span>
            </button>

            {/* Near Me */}
            <button className="btn-gold rounded-full px-4 py-1.5 flex items-center gap-1.5 text-xs">
              <Navigation size={12} />
              <span>Near Me</span>
            </button>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════ */}
      <section className="hero-bg relative min-h-[100svh] flex flex-col items-center justify-center pt-16">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/70 via-[#0D0D0D]/40 to-[#0D0D0D]" />

        {/* Decorative lines */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />
          <div className="absolute bottom-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/8 to-transparent" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto w-full scroll-fade-in">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-xs text-[#D4AF37] font-body font-medium tracking-widest uppercase">
              5000+ Heritage Sites Mapped
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold leading-[0.95] mb-4">
            <span className="gold-gradient">Discover</span><br />
            <span className="text-[#F8F9FA]">Your Roots.</span>
          </h1>

          <p className="font-body text-[#F8F9FA]/50 text-base sm:text-lg mb-10 max-w-md mx-auto leading-relaxed">
            Navigate India's living heritage with AI-powered guides, immersive audio, and real-time discovery.
          </p>

          {/* Search Bar */}
          <div className="search-glow glass rounded-2xl flex items-center gap-3 px-4 py-3.5 max-w-xl mx-auto transition-all duration-300">
            <Search size={18} className="text-[#D4AF37] shrink-0" />
            <input
              type="text"
              placeholder={lang === "EN" ? "Search your history..." : "अपना इतिहास खोजें..."}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="flex-1 bg-transparent text-[#F8F9FA] placeholder-[#F8F9FA]/30 font-body text-sm outline-none"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button className="text-[#F8F9FA]/30 hover:text-[#D4AF37] transition-colors">
                <Mic size={16} />
              </button>
              <button className="btn-gold rounded-xl px-4 py-2 text-sm flex items-center gap-1.5">
                <span>Search</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Quick filters */}
          <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
            {["Mughal", "Dravidian", "Buddhist", "Colonial", "Rajput"].map((tag) => (
              <button key={tag} className="category-pill hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors cursor-pointer">
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[10px] text-[#F8F9FA]/30 font-body tracking-widest uppercase">Explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#D4AF37]/40 to-transparent" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION LABEL
      ═══════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-8 font-body">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] text-[#D4AF37] font-medium tracking-[0.2em] uppercase mb-2">
              ◆ Discovery
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#F8F9FA]">
              Monuments<br />
              <span className="gold-gradient">Near You</span>
            </h2>
          </div>
          <button className="flex items-center gap-1.5 text-sm text-[#F8F9FA]/50 hover:text-[#D4AF37] transition-colors pb-1">
            View All <ChevronRight size={14} />
          </button>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MONUMENT DISCOVERY GRID
      ═══════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-24 font-body">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {monuments.map((m, i) => (
            <div
              key={m.id}
              className="glass-card rounded-2xl overflow-hidden cursor-pointer scroll-fade-in"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentElement.style.background = "linear-gradient(135deg, #1A1A1A, #2A2A1A)";
                  }}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${m.gradient}`} />

                {/* Top badges */}
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                  <span className="category-pill">{m.category}</span>
                  <button className="w-8 h-8 glass rounded-full flex items-center justify-center text-[#F8F9FA]/60 hover:text-[#D4AF37] transition-colors">
                    <Bookmark size={13} />
                  </button>
                </div>

                {/* Era badge */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[10px] text-[#F8F9FA]/60">
                  <Clock size={9} />
                  <span>{m.era}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-display text-xl font-semibold text-[#F8F9FA] leading-tight">
                    {m.name}
                  </h3>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1 text-xs text-[#F8F9FA]/50">
                    <MapPin size={10} className="gold-text" />
                    <span>{m.location}</span>
                  </div>
                  <span className="text-[#F8F9FA]/20">·</span>
                  <div className="flex items-center gap-1 text-xs text-[#F8F9FA]/50">
                    <Navigation size={10} className="text-blue-400" />
                    <span>{m.distance}</span>
                  </div>
                </div>

                {/* Rating row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          size={11}
                          className={idx < Math.floor(m.rating) ? "text-[#D4AF37] fill-[#D4AF37]" : "text-[#F8F9FA]/20"}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#D4AF37]">{m.rating}</span>
                    <span className="text-[10px] text-[#F8F9FA]/30">({(m.reviews / 1000).toFixed(1)}k)</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex items-center gap-2">
                  <button className="listen-btn rounded-xl flex items-center gap-2 px-3 py-2 text-xs font-medium flex-1 justify-center">
                    <Headphones size={13} />
                    <span>Listen Guide</span>
                  </button>
                  <button className="btn-gold rounded-xl px-3 py-2 text-xs flex items-center gap-1">
                    <Map size={12} />
                    <span>Navigate</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          AI FLOATING CHATBOT
      ═══════════════════════════════════════════ */}
      {/* Chat Window */}
      {chatOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 w-[340px] max-w-[calc(100vw-32px)] z-50 chat-window rounded-2xl overflow-hidden font-body"
          style={{ background: "rgba(13,13,13,0.95)", backdropFilter: "blur(20px)", border: "1px solid rgba(212,175,55,0.2)" }}
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#D4AF37]/10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 btn-gold rounded-full flex items-center justify-center">
                <Sparkles size={14} className="text-[#1A1A1A]" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#F8F9FA]">Virasat AI Guide</div>
                <div className="flex items-center gap-1 text-[10px] text-[#D4AF37]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  Online · Powered by AI
                </div>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)}
              className="w-7 h-7 glass rounded-full flex items-center justify-center text-[#F8F9FA]/50 hover:text-[#F8F9FA] transition-colors">
              <X size={13} />
            </button>
          </div>

          {/* Messages */}
          <div className="h-56 overflow-y-auto p-3 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] px-3 py-2.5 text-xs leading-relaxed ${msg.role === "ai" ? "message-bubble-ai text-[#F8F9FA]/80" : "message-bubble-user font-medium"}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-[#D4AF37]/10">
            <div className="glass rounded-xl flex items-center gap-2 px-3 py-2.5">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask about any monument..."
                className="flex-1 bg-transparent text-xs text-[#F8F9FA] placeholder-[#F8F9FA]/30 outline-none"
              />
              <button onClick={sendMessage} className="btn-gold w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                <Send size={12} className="text-[#1A1A1A]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Trigger Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-20 right-4 sm:right-6 z-50 w-14 h-14 btn-gold rounded-full flex items-center justify-center shadow-2xl relative chat-btn-pulse"
        style={{ boxShadow: "0 8px 32px rgba(212,175,55,0.4)" }}
      >
        {chatOpen ? <X size={20} className="text-[#1A1A1A] relative z-10" /> : <MessageCircle size={20} className="text-[#1A1A1A] relative z-10" />}
      </button>

      {/* ═══════════════════════════════════════════
          BOTTOM NAVIGATION (MOBILE)
      ═══════════════════════════════════════════ */}
      <nav className="glass fixed bottom-0 left-0 right-0 z-40 bottom-nav-safe font-body sm:hidden">
        <div className="flex items-center justify-around px-4 h-16">
          {[
            { id: "explore", icon: Compass, label: "Explore" },
            { id: "map", icon: Map, label: "Map" },
            { id: "bookmarks", icon: Bookmark, label: "Saved" },
            { id: "profile", icon: User, label: "Profile" },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveNav(id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200 ${
                activeNav === id ? "text-[#D4AF37]" : "text-[#F8F9FA]/40"
              }`}
            >
              <Icon size={20} strokeWidth={activeNav === id ? 2.5 : 1.5} />
              <span className="text-[9px] font-medium tracking-wide uppercase">{label}</span>
              {activeNav === id && <div className="nav-dot" />}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}