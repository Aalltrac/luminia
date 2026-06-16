import { useMemo, useState, useEffect, useRef } from "react";
import { Search, Heart, ArrowUp, Sparkles, X, Menu } from "lucide-react";
import { sections, heroImage } from "@/data/reglement";

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function Highlight({ text, query }) {
  if (!query || !query.trim()) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={i} className="bg-[#FFD86E]/70 text-[#4A3241] rounded px-0.5" data-testid="search-highlight">
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function sectionText(section) {
  let acc = section.title + " ";
  for (const b of section.blocks) {
    if (b.t === "p" || b.t === "h3") acc += b.text + " ";
    if (b.t === "ul") acc += b.items.join(" ") + " ";
    if (b.t === "ol") acc += b.items.map((it) => it.join(" ")).join(" ") + " ";
  }
  return acc.toLowerCase();
}

const Block = ({ block, query }) => {
  if (block.t === "h3") {
    return (
      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#C75C8A] mt-10 mb-4 flex items-center gap-2.5">
        <Heart className="w-5 h-5 text-[#FF9EBB] fill-[#FFC2D4] shrink-0" />
        <Highlight text={block.text} query={query} />
      </h3>
    );
  }
  if (block.t === "p") {
    return (
      <p className="text-[#5E4654] text-[1.0625rem] sm:text-lg leading-[1.85] mb-5 max-w-3xl">
        <Highlight text={block.text} query={query} />
      </p>
    );
  }
  if (block.t === "ul") {
    return (
      <ul className="space-y-2.5 mb-6 max-w-3xl">
        {block.items.map((item, i) => (
          <li key={i} className="flex items-start gap-3.5 text-[#5E4654] text-[1.0625rem] leading-[1.75]">
            <Sparkles className="w-4 h-4 text-[#FF9EBB] mt-1.5 shrink-0" />
            <span>
              <Highlight text={item} query={query} />
            </span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.t === "ol") {
    return (
      <ol className="mb-2">
        {block.items.map((paras, i) => (
          <li
            key={i}
            className="relative pl-16 py-6 border-b border-[#FBE3EC] last:border-b-0"
            data-testid={`rule-item-${i + 1}`}
          >
            <span className="absolute left-0 top-6 flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF9EBB] to-[#C4A4D4] text-white font-heading text-lg font-semibold shadow-[0_6px_16px_rgba(255,158,187,0.4)]">
              {i + 1}
            </span>
            <div className="space-y-3 max-w-3xl">
              {paras.map((p, j) => (
                <p key={j} className="text-[#5E4654] text-[1.0625rem] sm:text-lg leading-[1.85]">
                  <Highlight text={p} query={query} />
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    );
  }
  return null;
};

export default function Reglement() {
  const [query, setQuery] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [activeId, setActiveId] = useState(sections[0].id);
  const [navOpen, setNavOpen] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter((s) => sectionText(s).includes(q));
  }, [query]);

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
    );
    const els = contentRef.current?.querySelectorAll("section[id]") ?? [];
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filtered]);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const goToSection = (id) => {
    setNavOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF5F8] relative overflow-x-hidden" data-testid="reglement-page">
      {/* Decorative sparkles */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <Sparkles className="absolute top-[30%] left-[4%] w-5 h-5 text-[#E7C9F0] opacity-50 animate-float-slow" />
        <Heart className="absolute top-[60%] right-[4%] w-5 h-5 text-[#FFC2D4] fill-[#FFC2D4] opacity-40 animate-float" />
        <Sparkles className="absolute top-[85%] left-[6%] w-4 h-4 text-[#FFC2D4] opacity-50 animate-float" />
      </div>

      {/* Hero Banner */}
      <header className="relative w-full h-[46vh] md:h-[58vh] min-h-[340px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="Bannière cosy Luminia"
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="hero-banner-image"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a1530]/45 via-[#3a1d40]/15 to-[#FFF5F8]" />
        <div className="relative z-10 text-center px-4">
          <p className="font-body text-white/90 text-sm sm:text-base tracking-[0.35em] uppercase mb-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
            Serveur Discord
          </p>
          <h1
            className="font-heading text-white text-4xl sm:text-6xl lg:text-7xl font-bold drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]"
            data-testid="hero-title"
          >
            ✧༺ Luminia ༻∞
          </h1>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/25 backdrop-blur-md px-5 py-2 border border-white/40">
            <Heart className="w-4 h-4 text-white fill-white" />
            <span className="font-heading text-white text-lg sm:text-xl font-medium drop-shadow">
              Règlement de la communauté
            </span>
            <Heart className="w-4 h-4 text-white fill-white" />
          </div>
        </div>
      </header>

      {/* Layout */}
      <div className="relative z-10 max-w-[1300px] mx-auto px-5 sm:px-8 lg:px-12 pb-24">
        <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
          {/* Sidebar TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-8">
              <p className="font-heading text-sm uppercase tracking-[0.2em] text-[#C4A4D4] mb-4 px-3">
                Sommaire
              </p>
              <nav className="flex flex-col gap-0.5" data-testid="toc-nav">
                {filtered.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => goToSection(s.id)}
                    data-testid={`toc-link-${s.id}`}
                    className={`text-left text-sm font-body leading-snug rounded-xl px-3 py-2.5 transition-colors ${
                      activeId === s.id
                        ? "bg-white text-[#C75C8A] font-semibold shadow-[0_4px_16px_rgba(255,158,187,0.18)]"
                        : "text-[#8A6E7E] hover:bg-white/60 hover:text-[#C75C8A]"
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="min-w-0">
            {/* Search */}
            <div className="sticky top-4 z-30 -mt-10 mb-12">
              <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md rounded-full shadow-[0_8px_30px_rgba(255,158,187,0.3)] border border-[#FFDEE8] px-5 py-3.5 focus-within:ring-2 focus-within:ring-[#FF9EBB] transition-all max-w-2xl">
                <Search className="w-5 h-5 text-[#FF9EBB] shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher une règle…"
                  className="w-full bg-transparent border-none outline-none text-[#4A3241] text-base font-body placeholder:text-[#E2A8BC]"
                  data-testid="search-rules-input"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="shrink-0 text-[#C4A4D4] hover:text-[#FF9EBB] transition-colors"
                    data-testid="clear-search-button"
                    aria-label="Effacer la recherche"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
                {/* Mobile TOC toggle */}
                <button
                  onClick={() => setNavOpen((v) => !v)}
                  className="lg:hidden shrink-0 text-[#C4A4D4] hover:text-[#FF9EBB]"
                  data-testid="mobile-toc-toggle"
                  aria-label="Sommaire"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
              {query && (
                <p className="text-sm text-[#A6839A] mt-3 ml-2 font-body" data-testid="search-result-count">
                  {filtered.length} section{filtered.length > 1 ? "s" : ""} trouvée
                  {filtered.length > 1 ? "s" : ""}
                </p>
              )}
              {/* Mobile TOC dropdown */}
              {navOpen && (
                <div className="lg:hidden mt-3 bg-white rounded-2xl shadow-[0_8px_30px_rgba(255,158,187,0.25)] border border-[#FFDEE8] p-2 max-h-[60vh] overflow-y-auto">
                  {filtered.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => goToSection(s.id)}
                      className="block w-full text-left text-sm font-body text-[#8A6E7E] hover:text-[#C75C8A] rounded-xl px-3 py-2.5 hover:bg-[#FFF0F6]"
                    >
                      {s.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sections */}
            <div ref={contentRef}>
              {filtered.length === 0 ? (
                <div className="text-center py-24" data-testid="no-results">
                  <Heart className="w-12 h-12 text-[#FFC2D4] fill-[#FFE0EA] mx-auto mb-4" />
                  <p className="font-heading text-2xl text-[#C75C8A] mb-2">Aucune règle trouvée</p>
                  <p className="font-body text-[#A6839A]">Essaie un autre mot-clé ♡</p>
                </div>
              ) : (
                filtered.map((section, idx) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 pb-4"
                    data-testid="rule-section"
                  >
                    {idx > 0 && (
                      <div className="flex items-center justify-center gap-3 my-14" aria-hidden="true">
                        <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#F3C6D7]" />
                        <span className="text-[#E2A8BC] text-lg">✧</span>
                        <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#F3C6D7]" />
                      </div>
                    )}
                    <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#4A3241] leading-tight mb-2">
                      <Highlight text={section.title} query={query} />
                    </h2>
                    <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#FF9EBB] to-[#C4A4D4] mb-7" />
                    {section.blocks.map((block, i) => (
                      <Block key={i} block={block} query={query} />
                    ))}
                  </section>
                ))
              )}
            </div>

            <footer className="mt-20 pt-10 border-t border-[#FBE3EC]">
              <div className="flex items-center gap-2 text-[#C4A4D4] font-body">
                <Heart className="w-4 h-4 fill-[#FFC2D4] text-[#FFC2D4]" />
                <span>Merci de garder Luminia douce et bienveillante</span>
                <Heart className="w-4 h-4 fill-[#FFC2D4] text-[#FFC2D4]" />
              </div>
              <p className="mt-3 font-heading text-lg text-[#E2A8BC]">✧༺ Luminia ༻∞</p>
            </footer>
          </div>
        </div>
      </div>

      {showTop && (
        <button
          onClick={scrollTop}
          className="fixed bottom-8 right-6 z-50 w-12 h-12 rounded-full bg-white shadow-[0_6px_24px_rgba(196,164,212,0.5)] text-[#C75C8A] flex items-center justify-center hover:bg-[#FFF0F6] hover:scale-105 active:scale-95 transition-transform border border-[#FFE0EA]"
          data-testid="back-to-top-button"
          aria-label="Remonter en haut"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
