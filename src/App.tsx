import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Fish, Moon, Sun,
  Instagram, Leaf, MapPin, Menu, MessageCircle, Play, Search,
  ShieldCheck, Sparkles, Waves, X, Youtube,
} from "lucide-react";
import { fishCategories, fishCollection, type Fish as FishType } from "./data/fish";

const WHATSAPP_NUMBER = "918129120437";
const INSTAGRAM_URL = "https://www.instagram.com/midhula_farm_hut/";
const YOUTUBE_URL = "https://www.youtube.com/@Midhula_Farm_Hut";

const image = {
  hero: "https://midhulafarmhut.rifad.site/fish-poster.webp",
  farm: "https://midhulafarmhut.rifad.site/media/img/farm-neon-800.webp",
  plants: "https://images.unsplash.com/photo-1520052205864-92d242b3a76b?auto=format&fit=crop&w=1200&q=85",
  aquarium: "https://midhulafarmhut.rifad.site/media/img/ponds-800.webp",
};

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function FishPhoto({ fish, className = "", src, language = "en" }: { fish: FishType; className?: string; src?: string; language?: "en" | "ml" }) {
  const [failed, setFailed] = useState(false);
  const photoSrc = src ?? fish.image;
  useEffect(() => setFailed(false), [photoSrc]);
  return (
    <div className={`fish-photo ${className}`} data-illustrative={fish.imageIsIllustrative}>
      {failed ? (
        <div className="fish-photo-fallback" role="img" aria-label={language === "ml" ? `${fish.name} ചിത്ര ലഭ്യമല്ല` : `Photo unavailable for ${fish.name}`}>
          <Fish size={34} strokeWidth={1.3} /><span>{language === "ml" ? "ഫോട്ടോ ഉടൻ ലഭ്യമാകും" : "Photo coming soon"}</span>
        </div>
      ) : (
        <img src={photoSrc} alt={`${fish.name} — ${language === "ml" ? (fish.imageIsIllustrative ? "മാതൃകാ ചിത്രം" : "ഫാം ചിത്രം") : (fish.imageIsIllustrative ? "representative" : "farm")} photo`} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      )}
      {fish.imageIsIllustrative && <span className="photo-disclaimer">{language === "ml" ? "മാതൃകാ ചിത്രം" : "Representative image"}</span>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"en" | "ml">(() => {
    try { return window.localStorage.getItem("midhula-language") === "ml" ? "ml" : "en"; }
    catch { return "en"; }
  });
  const tr = (en: string, ml: string) => language === "ml" ? ml : en;
  const categoryLabel = (value: string) => tr(value, ({ "All fish": "എല്ലാ മത്സ്യങ്ങളും", Guppies: "ഗപ്പികൾ", Bettas: "ബെറ്റകൾ", Livebearers: "ലൈവ്‌ബെയറുകൾ", Shrimps: "ചെമ്മീനുകൾ", Crayfish: "ക്രേഫിഷ്" } as Record<string, string>)[value] ?? value);
  const availabilityLabel = (value: string) => tr(value, ({ "All status": "എല്ലാം", Enquire: "അന്വേഷിക്കുക", Limited: "പരിമിതമായ ലഭ്യത", "Currently unavailable": "നിലവിൽ ലഭ്യമല്ല" } as Record<string, string>)[value] ?? value);
  const tagLabel = (value: string) => tr(value, ({ "Farm favourite": "ഫാമിന്റെ പ്രിയ ഇനം", "Fancy guppy": "ഫാൻസി ഗപ്പി", "Farm bred": "ഫാമിൽ വളർത്തിയത്", "Collector grade": "ശേഖരണ നിലവാരം", "Show piece": "പ്രദർശന ഇനം", "Peaceful livebearer": "ശാന്ത സ്വഭാവമുള്ള ലൈവ്‌ബെയർ", "Exotic invertebrate": "വിശേഷ അകശേരുകി", "Planted tank": "സസ്യ അക്വേറിയത്തിന്" } as Record<string, string>)[value] ?? value);
  const descriptionLabel = (fish: FishType) => language === "en" ? fish.description : ({
    "Pandora Blue Mosaic Guppy": "മിധുല ഫാം ഹട്ടിന്റെ പട്ടികയിലുള്ള വർണ്ണാഭമായ ഫാൻസി ഗപ്പി ഇനം. പ്രദർശിപ്പിച്ച വില സൂചന മാത്രമാണ്; നിലവിലെ ബാച്ചും ജോഡി ലഭ്യതയും വാട്സ്ആപ്പിൽ സ്ഥിരീകരിക്കുക.",
    "Chilli Mosaic Dumbo Ear Guppy": "വീതിയേറിയ പെക്റ്ററൽ ചിറകുകളുള്ള പ്രത്യേക ഫാൻസി ഗപ്പി ഇനം. നിലവിലെ ലഭ്യതയും വിലയും ഫാമുമായി സ്ഥിരീകരിക്കുക.",
    "Peacock Blue Guppy": "ഫാമിന്റെ പട്ടികയിലുള്ള തിളക്കമുള്ള നീല ഗപ്പി ഇനം. പുതിയ ബാച്ചിന്റെ വിവരങ്ങൾക്ക് ബന്ധപ്പെടുക.",
    "Sri Lankan Snow White Guppy": "ഇളം നിറമുള്ള മനോഹരമായ ഫാൻസി ഗപ്പി ഇനം. സ്റ്റോക്കും ജോഡി വിലയും ഫാമുമായി നേരിട്ട് സ്ഥിരീകരിക്കുക.",
    "Galaxy Multicolour Plakat Betta": "ഫാമിന്റെ ശേഖരത്തിലുള്ള വർണ്ണാഭമായ പ്ലാകാറ്റ് ബെറ്റ. ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് ലഭ്യമായ മത്സ്യത്തിന്റെ വിവരങ്ങൾ സ്ഥിരീകരിക്കുക.",
    "Midnight Platy": "അനുയോജ്യമായ ശുദ്ധജല കമ്മ്യൂണിറ്റി അക്വേറിയത്തിന് യോജിച്ച ഇരുണ്ട നിറമുള്ള ലൈവ്‌ബെയർ. നിലവിലെ സ്റ്റോക്ക് ചോദിക്കുക.",
    "Electric Blue Crayfish": "ആകർഷകമായ ശുദ്ധജല അകശേരുകി. വാങ്ങുന്നതിന് മുമ്പ് ലഭ്യത, വലുപ്പം, അനുയോജ്യമായ താമസസൗകര്യം എന്നിവ സ്ഥിരീകരിക്കുക.",
    "Red Sakura Shrimp": "സ്ഥിരതയുള്ള ചെമ്മീൻ സൗഹൃദ അക്വേറിയത്തിന് അനുയോജ്യമായ വർണ്ണാഭമായ ശുദ്ധജല ചെമ്മീൻ. നിലവിലെ ബാച്ച് വിവരങ്ങൾക്ക് ഫാമുമായി ബന്ധപ്പെടുക."
  } as Record<string, string>)[fish.name] ?? fish.description;
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = window.localStorage.getItem("midhula-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch { /* Storage may be unavailable; use the device preference. */ }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All fish");
  const [availabilityFilter, setAvailabilityFilter] = useState("All status");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");
  const [selectedFish, setSelectedFish] = useState<FishType | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const modalOpenerRef = useRef<HTMLElement | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const filteredFish = useMemo(() => {
    const terms = search.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const results = fishCollection.filter((fish) => {
      const searchableText = `${fish.name} ${fish.category} ${categoryLabel(fish.category)} ${fish.tag} ${tagLabel(fish.tag)} ${fish.description} ${descriptionLabel(fish)}`.toLocaleLowerCase();
      const matchesCategory = activeCategory === "All fish" || fish.category === activeCategory;
      const matchesAvailability = availabilityFilter === "All status" || fish.availability === availabilityFilter;
      const matchesSearch = terms.every((term) => searchableText.includes(term));
      return matchesCategory && matchesAvailability && matchesSearch;
    });
    if (sortOrder === "name-asc") return [...results].sort((a, b) => a.name.localeCompare(b.name));
    if (sortOrder === "name-desc") return [...results].sort((a, b) => b.name.localeCompare(a.name));
    if (sortOrder === "category") return [...results].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    return results;
  }, [activeCategory, availabilityFilter, search, sortOrder, language]);

  const categoryCounts = useMemo(() => fishCollection.reduce<Record<string, number>>((counts, fish) => {
    counts[fish.category] = (counts[fish.category] ?? 0) + 1;
    return counts;
  }, {}), []);

  useEffect(() => {
    if (!selectedFish) return;
    const previousOverflow = document.body.style.overflow;
    const modal = modalRef.current;
    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    modal?.querySelector<HTMLElement>(".modal-close")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedFish(null);
        return;
      }
      if (event.key === "Tab" && modal) {
        const focusable = Array.from(modal.querySelectorAll<HTMLElement>(focusableSelector))
          .filter((element) => element.getClientRects().length > 0);
        if (focusable.length === 0) {
          event.preventDefault();
          modal.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === modal || !modal.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
      const photoCount = 1 + (selectedFish.galleryImages?.length ?? 0);
      if (photoCount > 1 && event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedPhoto((current) => (current + 1) % photoCount);
      } else if (photoCount > 1 && event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedPhoto((current) => (current - 1 + photoCount) % photoCount);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      modalOpenerRef.current?.focus();
    };
  }, [selectedFish]);

  useEffect(() => {
    document.documentElement.lang = language;
    try { window.localStorage.setItem("midhula-language", language); } catch { /* Keep the current selection for this visit. */ }
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    themeColor?.setAttribute("content", theme === "dark" ? "#0c1f2e" : "#ffffff");
    try { window.localStorage.setItem("midhula-theme", theme); } catch { /* Theme still works for this visit. */ }
  }, [theme]);

  useEffect(() => {
    const updateScrollState = () => setShowBackToTop(window.scrollY > 480);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleMenuKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleMenuKeyDown);
    return () => window.removeEventListener("keydown", handleMenuKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const navLinks = [
    [tr("Home", "ഹോം"), "#home"], [tr("Our fish", "മത്സ്യങ്ങൾ"), "#fish"], [tr("Our farm", "ഫാം"), "#farm"],
    [tr("About", "ഞങ്ങളെക്കുറിച്ച്"), "#about"], [tr("Gallery", "ചിത്രങ്ങൾ"), "#gallery"], [tr("Fish care", "പരിചരണം"), "#care"], [tr("Contact", "ബന്ധപ്പെടുക"), "#contact"],
  ];

  const openFishDetails = (fish: FishType) => {
    modalOpenerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelectedFish(fish);
    setSelectedPhoto(0);
  };

  const enquire = (fish: FishType) => {
    const availabilityRequest = fish.availability === "Currently unavailable"
      ? "I understand this listing is currently unavailable. Could you let me know if or when it may be available again?"
      : fish.availability === "Limited"
        ? "I saw that availability is limited. Could you confirm whether any are still available?"
        : "Could you confirm the current availability and whether this listing is for a single fish, pair or group?";
    const message = [
      "Hello Midhula Farm Hut! I'd like to enquire about a fish listing.",
      "",
      `${tr("Product", "ഉൽപ്പന്നം")}: ${fish.name}`,
      `${tr("Category", "വിഭാഗം")}: ${categoryLabel(fish.category)}`,
      `${tr("Listed price", "പട്ടികപ്പെടുത്തിയ വില")}: ${fish.price}`,
      `${tr("Displayed stock status", "പ്രദർശിപ്പിച്ച ലഭ്യത")}: ${availabilityLabel(fish.availability)}`,
      "",
      availabilityRequest,
      "Could you also share an actual photo/video of the available specimen, its size, care requirements and delivery or pickup options?",
      "My delivery PIN code (if applicable): [enter PIN code]",
      "",
      "Thank you!",
    ].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{tr("Skip to main content", "പ്രധാന ഉള്ളടക്കത്തിലേക്ക് പോകുക")}</a>
      <div className="announcement">
        <span className="announcement-dot" /> {tr("A little world beneath the water", "ജലത്തിനടിയിലെ മനോഹര ലോകം")}
        <span className="announcement-right">{tr("Fresh enquiries welcome", "പുതിയ അന്വേഷണങ്ങൾ സ്വാഗതം")} <ArrowUpRight size={13} /></span>
      </div>

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label={tr("Midhula Farm Hut home", "മിധുല ഫാം ഹട്ട് ഹോം")}>
          <span className="brand-mark"><Fish size={25} strokeWidth={1.7} /></span>
          <span className="brand-copy"><strong>MIDHULA</strong><small>{tr("FARM HUT · AQUATIC LIFE", "ഫാം ഹട്ട് · ജലജീവികൾ")}</small></span>
        </a>
        <nav id="primary-navigation" className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label={tr("Main navigation", "പ്രധാന നാവിഗേഷൻ")}>
          {navLinks.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>{tr("Talk to us", "ഞങ്ങളോട് സംസാരിക്കൂ")} <ArrowUpRight size={15} /></a>
        </nav>
        <div className="header-actions"><button className="language-toggle" type="button" onClick={() => setLanguage((current) => current === "en" ? "ml" : "en")} aria-label={tr("Switch to Malayalam", "Switch to English")} title={tr("Switch language", "ഭാഷ മാറ്റുക")}>{language === "en" ? "മലയാളം" : "English"}</button><button className="theme-toggle" type="button" onClick={() => setTheme((current) => current === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`} aria-pressed={theme === "dark"} title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>{theme === "light" ? <Moon size={17} /> : <Sun size={17} />}<span>{theme === "light" ? "Dark" : "Light"}</span></button><a className="header-cta" href="#contact">{tr("Let’s talk", "സംസാരിക്കാം")} <ArrowUpRight size={15} /></a></div>
        <button ref={menuToggleRef} className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="home">
          <div className="hero-image" style={{ backgroundImage: `url("${image.hero}")` }} />
          <div className="hero-overlay" />
          <div className="hero-content container">
            <div className="eyebrow light"><span /> {tr("WELCOME TO MIDHULA FARM HUT", "മിധുല ഫാം ഹട്ടിലേക്ക് സ്വാഗതം")}</div>
            <h1>{tr("A little world", "ഒരു കൊച്ചു ലോകം")}<br />{tr("beneath the", "ജലത്തിനടിയിലെ")} <em>{tr("water.", "ജലലോകം.")}</em></h1>
            <p>{tr("Discover the colour, calm and wonder of aquatic life. Explore ornamental fish and find the perfect addition to your aquarium.", "ജലജീവികളുടെ നിറങ്ങളും ശാന്തതയും അത്ഭുതങ്ങളും അടുത്തറിയൂ. അലങ്കാര മത്സ്യങ്ങളെ കണ്ടെത്തി നിങ്ങളുടെ അക്വേറിയത്തിന് അനുയോജ്യമായവ തിരഞ്ഞെടുക്കൂ.")}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#fish">{tr("Explore our fish", "മത്സ്യങ്ങളെ കാണാം")} <ArrowRight size={17} /></a>
              <a className="button button-glass" href="#about"><span className="play-icon"><Play size={12} fill="currentColor" /></span> {tr("Discover our farm", "ഞങ്ങളുടെ ഫാം കാണാം")}</a>
            </div>
            <div className="hero-footnote"><Waves size={16} /> {tr("A passion for aquatic life, grown with care.", "ജലജീവികളോടുള്ള സ്നേഹം, കരുതലോടെ വളർത്തിയത്.")}</div>
          </div>
          <a className="hero-scroll" href="#intro"><span>{tr("SCROLL TO EXPLORE", "കൂടുതൽ കാണാൻ സ്ക്രോൾ ചെയ്യുക")}</span><ArrowDown size={15} /></a>
          <div className="hero-index">01 <span /> 07</div>
        </section>

        <section className="intro-section section-pad" id="intro">
          <div className="container intro-grid">
            <div>
              <div className="eyebrow"><span /> {tr("THE WORLD OF AQUATIC LIFE", "ജലജീവികളുടെ ലോകം")}</div>
              <h2>{tr("More than fish.", "മത്സ്യങ്ങളേക്കാൾ ഏറെ.")}<br /><em>{tr("A little happiness.", "കുറച്ച് സന്തോഷം.")}</em></h2>
            </div>
            <div className="intro-copy">
              <p>{tr("At Midhula Farm Hut, we celebrate the beauty and diversity of ornamental aquatic life. Whether you're starting your first aquarium or adding to a collection, we're here to help you discover something special.", "മിധുല ഫാം ഹട്ടിൽ അലങ്കാര ജലജീവികളുടെ സൗന്ദര്യവും വൈവിധ്യവും ഞങ്ങൾ ആഘോഷിക്കുന്നു. ആദ്യ അക്വേറിയം ഒരുക്കുകയാണെങ്കിലും ശേഖരത്തിലേക്ക് പുതിയത് ചേർക്കുകയാണെങ്കിലും, നിങ്ങൾക്ക് അനുയോജ്യമായത് കണ്ടെത്താൻ ഞങ്ങൾ സഹായിക്കും.")}</p>
              <a className="text-link" href="#about">{tr("Get to know us", "ഞങ്ങളെ അറിയൂ")} <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="container intro-stats">
            <div><span className="stat-icon"><Fish size={20} /></span><strong>{tr("Colourful", "വർണ്ണാഭം")}</strong><small>{tr("Ornamental varieties", "അലങ്കാര ഇനങ്ങൾ")}</small></div>
            <div><span className="stat-icon"><Leaf size={20} /></span><strong>{tr("Care-led", "കരുതലോടെ")}</strong><small>{tr("Aquatic passion", "ജലജീവികളോടുള്ള സ്നേഹം")}</small></div>
            <div><span className="stat-icon"><MessageCircle size={20} /></span><strong>{tr("Personal", "വ്യക്തിഗത സേവനം")}</strong><small>{tr("Direct enquiries", "നേരിട്ടുള്ള അന്വേഷണങ്ങൾ")}</small></div>
          </div>
        </section>

        <section className="fish-section section-pad" id="fish">
          <div className="container">
            <div className="section-heading">
              <div><div className="eyebrow"><span /> {tr("FIND YOUR FAVOURITE", "നിങ്ങളുടെ ഇഷ്ടം കണ്ടെത്തൂ")}</div><h2>{tr("Explore our", "ഞങ്ങളുടെ")} <em>{tr("fish.", "മത്സ്യങ്ങൾ.")}</em></h2></div>
              <p>{tr("Every aquarium has a story. Find the aquatic life that belongs in yours.", "ഓരോ അക്വേറിയത്തിനും ഒരു കഥയുണ്ട്. നിങ്ങളുടെ അക്വേറിയത്തിന് അനുയോജ്യമായ ജലജീവികളെ കണ്ടെത്തൂ.")}</p>
            </div>
            <div className="catalogue-toolbar">
              <div className="catalogue-category-group">
                <div className="catalogue-group-heading"><span>{tr("BROWSE BY CATEGORY", "വിഭാഗം തിരഞ്ഞെടുക്കൂ")}</span><small>{tr("Choose a type to narrow your search", "ഇനങ്ങൾ തിരഞ്ഞെടുത്ത് പട്ടിക ചുരുക്കാം")}</small></div>
                <div className="filter-list" role="group" aria-label={tr("Filter fish by category", "വിഭാഗം അനുസരിച്ച് മത്സ്യങ്ങളെ ഫിൽട്ടർ ചെയ്യുക")}>
                {fishCategories.map((category) => {
                  const count = category === "All fish" ? fishCollection.length : categoryCounts[category] ?? 0;
                  return <button type="button" key={category} className={activeCategory === category ? "filter-chip active" : "filter-chip"} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{categoryLabel(category)}<span className="filter-count">{count}</span></button>;
                })}
                </div>
              </div>
              <div className="catalogue-controls">
                <label className="availability-filter">{tr("Stock status", "ലഭ്യത")}
                  <select value={availabilityFilter} onChange={(event) => setAvailabilityFilter(event.target.value)} aria-label={tr("Filter by stock status", "ലഭ്യത അനുസരിച്ച് ഫിൽട്ടർ ചെയ്യുക")}>
                    <option value="All status">{availabilityLabel("All status")}</option><option value="Enquire">{availabilityLabel("Enquire")}</option><option value="Limited">{availabilityLabel("Limited")}</option><option value="Currently unavailable">{availabilityLabel("Currently unavailable")}</option>
                  </select>
                </label>
                <label className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={tr("Search name, type or details...", "പേര്, ഇനം അല്ലെങ്കിൽ വിവരങ്ങൾ തിരയുക...")} aria-label={tr("Search fish by name, category, tag or description", "പേര്, വിഭാഗം, ടാഗ് അല്ലെങ്കിൽ വിവരണം ഉപയോഗിച്ച് തിരയുക")} />{search && <button type="button" onClick={() => setSearch("")} aria-label={tr("Clear search", "തിരച്ചിൽ മായ്ക്കുക")}><X size={15} /></button>}</label>
                <label className="sort-filter">{tr("Sort", "ക്രമീകരിക്കുക")}
                  <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} aria-label={tr("Sort catalogue results", "പട്ടിക ക്രമീകരിക്കുക")}>
                    <option value="featured">{tr("Featured", "തിരഞ്ഞെടുത്തവ")}</option><option value="name-asc">{tr("Name: A to Z", "പേര്: A മുതൽ Z വരെ")}</option><option value="name-desc">{tr("Name: Z to A", "പേര്: Z മുതൽ A വരെ")}</option><option value="category">{tr("Category", "വിഭാഗം")}</option>
                  </select>
                </label>
              </div>
            </div>
            <p className="results-count" role="status" aria-live="polite">{tr(`Showing ${filteredFish.length} of ${fishCollection.length} listings`, `${fishCollection.length} ഇനങ്ങളിൽ ${filteredFish.length} എണ്ണം കാണിക്കുന്നു`)}{activeCategory !== "All fish" ? ` · ${categoryLabel(activeCategory)}` : ""}{availabilityFilter !== "All status" ? ` · ${availabilityLabel(availabilityFilter)}` : ""}{search.trim() ? ` · matching “${search.trim()}”` : ""}.</p>
            <div className="fish-grid" aria-label="Fish catalogue results">
              {filteredFish.map((fish) => <article className="fish-card" key={fish.id}>
                <button className="fish-image-button" onClick={() => openFishDetails(fish)} aria-label={tr(`View ${fish.name} details`, `${fish.name} വിവരങ്ങൾ കാണുക`)}>
                  <FishPhoto fish={fish} language={language} />
                  <span className="fish-tag">{tagLabel(fish.tag)}</span><span className="image-arrow"><ArrowUpRight size={18} /></span>
                </button>
                <div className="fish-card-body">
                  <div className="fish-meta"><span>{categoryLabel(fish.category)}</span><span className={`availability ${fish.availability === "Limited" ? "limited" : fish.availability === "Currently unavailable" ? "unavailable" : ""}`}>{availabilityLabel(fish.availability)}</span></div>
                  <h3>{fish.name}</h3><p>{descriptionLabel(fish)}</p>
                  <div className="fish-card-bottom"><strong>{fish.price}</strong><button onClick={() => enquire(fish)}>{fish.availability === "Currently unavailable" ? tr("Ask when available", "ലഭ്യമാകുമ്പോൾ അറിയിക്കുക") : tr("Enquire", "അന്വേഷിക്കുക")} <ArrowUpRight size={15} /></button></div>
                </div>
              </article>)}
            </div>
            {filteredFish.length === 0 && <div className="empty-state"><Fish size={30} /><h3>{tr("No fish found", "മത്സ്യങ്ങളൊന്നും കണ്ടെത്തിയില്ല")}</h3><p>{tr("Try another name or category.", "മറ്റൊരു പേരോ വിഭാഗമോ ഉപയോഗിച്ച് തിരയൂ.")}</p><button className="text-link" onClick={() => { setSearch(""); setActiveCategory("All fish"); setAvailabilityFilter("All status"); }}>{tr("Clear filters", "ഫിൽട്ടറുകൾ നീക്കുക")} <ArrowRight size={15} /></button></div>}
            <p className="catalogue-note">{tr("Availability and pricing may change. Please contact us to confirm current stock before placing an order.", "ലഭ്യതയും വിലയും മാറാം. ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് നിലവിലെ സ്റ്റോക്ക് ഞങ്ങളുമായി സ്ഥിരീകരിക്കുക.")}</p>
          </div>
        </section>

        <section className="farm-section section-pad" id="farm">
          <div className="container farm-grid">
            <div className="farm-photo-wrap"><img src={image.farm} alt={tr("Ornamental fish swimming in a freshwater aquarium", "ശുദ്ധജല അക്വേറിയത്തിൽ നീന്തുന്ന അലങ്കാര മത്സ്യങ്ങൾ")} loading="lazy" decoding="async" /><div className="photo-caption"><Waves size={16} /> {tr("A closer look at aquatic life", "ജലജീവികളെ അടുത്തറിയാം")}</div></div>
            <div className="farm-copy">
              <div className="eyebrow light"><span /> {tr("A LOOK INTO OUR WORLD", "ഞങ്ങളുടെ ലോകത്തിലേക്ക് ഒരു കാഴ്ച")}</div>
              <h2>{tr("Raised with care.", "കരുതലോടെ വളർത്തുന്നു.")}<br /><em>{tr("Shared with joy.", "സന്തോഷത്തോടെ പങ്കിടുന്നു.")}</em></h2>
              <p>{tr("Our love for ornamental fish goes beyond their colour and beauty. We believe every fish deserves thoughtful care and every aquarist deserves helpful guidance.", "അലങ്കാര മത്സ്യങ്ങളോടുള്ള ഞങ്ങളുടെ സ്നേഹം അവയുടെ നിറത്തിലും സൗന്ദര്യത്തിലും ഒതുങ്ങുന്നില്ല. ഓരോ മത്സ്യത്തിനും കരുതലും ഓരോ അക്വേറിയം പ്രേമിക്കും ശരിയായ മാർഗ്ഗനിർദ്ദേശവും ലഭിക്കണം എന്ന് ഞങ്ങൾ വിശ്വസിക്കുന്നു.")}</p>
              <a className="button button-light" href="#gallery">{tr("Explore the farm", "ഫാം കാണാം")} <ArrowRight size={17} /></a>
              <div className="farm-note"><ShieldCheck size={18} /><span>{tr("Ask us about fish care, compatibility and current availability.", "മത്സ്യപരിപാലനം, അനുയോജ്യത, നിലവിലെ ലഭ്യത എന്നിവയെക്കുറിച്ച് ചോദിക്കൂ.")}</span></div>
            </div>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="container about-grid">
            <div className="about-heading"><div className="eyebrow"><span /> {tr("OUR STORY", "ഞങ്ങളുടെ കഥ")}</div><h2>{tr("Rooted in a love", "സ്നേഹത്തിൽ വേരൂന്നി")}<br />{tr("for", " ")}<em>{tr("aquatic life.", "ജലജീവികൾ.")}</em></h2></div>
            <div className="about-copy"><p className="large-copy">{tr("A beautiful aquarium can make an ordinary day feel a little more peaceful.", "മനോഹരമായ അക്വേറിയം സാധാരണ ദിവസത്തിനും കൂടുതൽ ശാന്തത നൽകും.")}</p><p>{tr("Midhula Farm Hut is built around a simple passion: sharing the beauty of ornamental fish and helping people enjoy aquatic life. We want every interaction to feel personal, friendly and informed.", "അലങ്കാര മത്സ്യങ്ങളുടെ സൗന്ദര്യം പങ്കിടാനും ജലജീവികളെ ആസ്വദിക്കാൻ ആളുകളെ സഹായിക്കാനുമുള്ള ലളിതമായ ആഗ്രഹത്തിലാണ് മിധുല ഫാം ഹട്ട് പ്രവർത്തിക്കുന്നത്. ഓരോ ഇടപെടലും സൗഹൃദപരവും വ്യക്തിപരവും വിവരസമ്പന്നവുമാകണമെന്ന് ഞങ്ങൾ ആഗ്രഹിക്കുന്നു.")}</p><p>{tr("Have a question about a fish or your aquarium? Reach out. We’d love to hear from you.", "മത്സ്യത്തെക്കുറിച്ചോ അക്വേറിയത്തെക്കുറിച്ചോ സംശയമുണ്ടോ? ഞങ്ങളെ ബന്ധപ്പെടൂ. നിങ്ങളുടെ സന്ദേശം സന്തോഷത്തോടെ സ്വീകരിക്കും.")}</p><a className="text-link" href="#contact">{tr("Say hello", "ബന്ധപ്പെടൂ")} <ArrowUpRight size={16} /></a></div>
          </div>
          <div className="container values-row"><div><Sparkles size={20} /><strong>Beauty in every detail</strong><span>Discover fascinating colours and forms.</span></div><div><Leaf size={20} /><strong>Care comes first</strong><span>Thoughtful guidance for aquarium keepers.</span></div><div><MessageCircle size={20} /><strong>Here to help</strong><span>Talk directly with our team.</span></div></div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="container">
            <div className="section-heading"><div><div className="eyebrow"><span /> {tr("A GLIMPSE OF OUR WORLD", "ഞങ്ങളുടെ ലോകത്തിന്റെ ഒരു കാഴ്ച")}</div><h2>{tr("Life in", "നിറങ്ങളുടെ")} <em>{tr("colour.", "ലോകം.")}</em></h2></div><a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">{tr("Follow on Instagram", "ഇൻസ്റ്റഗ്രാമിൽ പിന്തുടരൂ")} <Instagram size={16} /></a></div>
            <div className="gallery-grid">
              <a className="gallery-tile gallery-large" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><img src={image.aquarium} alt="Ponds and aquatic life at Midhula Farm Hut" loading="lazy" decoding="async" /><span><Instagram size={17} /> {tr("Explore farm photos", "ഫാമിന്റെ ചിത്രങ്ങൾ കാണൂ")}</span></a>
              <a className="gallery-tile" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><img src={image.farm} alt="Aquarium and ornamental fish at Midhula Farm Hut" loading="lazy" decoding="async" /><span><Instagram size={17} /> {tr("View on Instagram", "ഇൻസ്റ്റഗ്രാമിൽ കാണൂ")}</span></a>
              <a className="gallery-tile" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><img src={image.hero} alt="Ornamental fish featured by Midhula Farm Hut" loading="lazy" decoding="async" /><span><Instagram size={17} /> {tr("See more fish", "കൂടുതൽ മത്സ്യങ്ങളെ കാണൂ")}</span></a>
              <a className="gallery-tile gallery-dark" href={YOUTUBE_URL} target="_blank" rel="noreferrer"><span className="youtube-mark"><Play size={22} fill="currentColor" /></span><strong>{tr("Watch our", "ഞങ്ങളുടെ")}<br />{tr("aquatic world.", "ജലലോകം കാണൂ.")}</strong><small>{tr("VISIT OUR VIDEO CHANNEL", "വീഡിയോ ചാനൽ സന്ദർശിക്കൂ")} <ArrowUpRight size={13} /></small></a>
            </div>
            <p className="gallery-note">{tr("A selection of photos from Midhula Farm Hut. Follow our Instagram for the latest fish, farm updates and new arrivals.", "മിധുല ഫാം ഹട്ടിൽ നിന്നുള്ള ചില ചിത്രങ്ങൾ. പുതിയ മത്സ്യങ്ങൾക്കും ഫാം വാർത്തകൾക്കും ഇൻസ്റ്റഗ്രാമിൽ പിന്തുടരൂ.")}</p>
          </div>
        </section>

        <section className="care-section section-pad" id="care">
          <div className="container care-grid">
            <div><div className="eyebrow"><span /> {tr("A GOOD HOME FOR EVERY FISH", "ഓരോ മത്സ്യത്തിനും നല്ലൊരു വീട്")}</div><h2>{tr("Care makes", "കരുതൽ നൽകുന്നു")}<br />{tr("the", "ഒരു")} <em>{tr("difference.", "വ്യത്യാസം.")}</em></h2><p className="care-lead">{tr("A healthy aquarium begins with the right environment. Keep these essentials in mind as you care for your aquatic companions.", "ശരിയായ അന്തരീക്ഷത്തിലാണ് ആരോഗ്യകരമായ അക്വേറിയം തുടങ്ങുന്നത്. നിങ്ങളുടെ ജലജീവികളെ പരിപാലിക്കുമ്പോൾ ഈ കാര്യങ്ങൾ ശ്രദ്ധിക്കുക.")}</p><a className="text-link" href={whatsappLink("Hello Midhula Farm Hut! I would like some advice about setting up and caring for my aquarium.")} target="_blank" rel="noreferrer">{tr("Ask us for guidance", "മാർഗ്ഗനിർദ്ദേശം ചോദിക്കൂ")} <ArrowUpRight size={16} /></a></div>
            <div className="care-list">
              <div><span>01</span><div><strong>{tr("Prepare the aquarium", "അക്വേറിയം തയ്യാറാക്കുക")}</strong><p>{tr("Cycle and prepare your tank before introducing fish.", "മത്സ്യങ്ങളെ ഇടുന്നതിന് മുമ്പ് ടാങ്ക് ശരിയായി സൈക്കിൾ ചെയ്ത് തയ്യാറാക്കുക.")}</p></div><Waves size={20} /></div>
              <div><span>02</span><div><strong>{tr("Check water quality", "ജലത്തിന്റെ ഗുണനിലവാരം പരിശോധിക്കുക")}</strong><p>{tr("Monitor temperature, pH and water conditions suitable for your species.", "നിങ്ങളുടെ മത്സ്യ ഇനത്തിന് അനുയോജ്യമായ താപനില, pH, ജലാവസ്ഥ എന്നിവ നിരീക്ഷിക്കുക.")}</p></div><ShieldCheck size={20} /></div>
              <div><span>03</span><div><strong>{tr("Feed thoughtfully", "ശ്രദ്ധയോടെ ഭക്ഷണം നൽകുക")}</strong><p>{tr("Choose suitable food and avoid overfeeding.", "അനുയോജ്യമായ ഭക്ഷണം തിരഞ്ഞെടുക്കുകയും അമിതമായി ഭക്ഷണം നൽകാതിരിക്കുകയും ചെയ്യുക.")}</p></div><Leaf size={20} /></div>
              <div><span>04</span><div><strong>{tr("Keep a steady routine", "സ്ഥിരമായ പരിചരണക്രമം പാലിക്കുക")}</strong><p>{tr("Maintain your tank and observe fish behaviour regularly.", "ടാങ്ക് വൃത്തിയായി പരിപാലിക്കുകയും മത്സ്യങ്ങളുടെ പെരുമാറ്റം പതിവായി നിരീക്ഷിക്കുകയും ചെയ്യുക.")}</p></div><Sparkles size={20} /></div>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-inner">
            <div className="eyebrow light"><span /> {tr("LET'S CONNECT", "നമുക്ക് ബന്ധപ്പെടാം")}</div>
            <h2>{tr("Something caught", "എന്തെങ്കിലും")}<br />{tr("your", "നിങ്ങളുടെ")} <em>{tr("eye?", "ശ്രദ്ധയിൽപ്പെട്ടോ?")}</em></h2>
            <p>{tr("Tell us what you're looking for. We're happy to help you find the right aquatic addition for your aquarium.", "നിങ്ങൾ അന്വേഷിക്കുന്നത് എന്താണെന്ന് ഞങ്ങളോട് പറയൂ. നിങ്ങളുടെ അക്വേറിയത്തിന് അനുയോജ്യമായ ജലജീവികളെ കണ്ടെത്താൻ ഞങ്ങൾ സന്തോഷത്തോടെ സഹായിക്കും.")}</p>
            <div className="contact-actions"><a className="button button-primary" href={whatsappLink("Hello Midhula Farm Hut! I'd like to enquire about your current fish collection. Please share the latest available varieties, actual specimen photos, prices and delivery or pickup options. My delivery PIN code (if applicable): [enter PIN code].")} target="_blank" rel="noreferrer"><MessageCircle size={17} /> {tr("Chat on WhatsApp", "വാട്സ്ആപ്പിൽ സംസാരിക്കൂ")} <ArrowUpRight size={16} /></a><a className="button button-glass" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={17} /> Instagram</a></div>
            <div className="contact-details"><div><MessageCircle size={17} /><span><small>{tr("WHATSAPP", "വാട്സ്ആപ്പ്")}</small><strong><a href="tel:+918129120437">+91 81291 20437</a></strong></span></div><div><Instagram size={17} /><span><small>{tr("INSTAGRAM", "ഇൻസ്റ്റഗ്രാം")}</small><strong>@midhula_farm_hut</strong></span></div><div><MapPin size={17} /><span><small>{tr("FARM LOCATION", "ഫാം സ്ഥലം")}</small><strong><a href="https://www.google.com/maps/place/Midhula%2BFarm%2BHut/@10.3974253,76.3461262,857m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3ba7f91940835a23:0x2cdafc117da5a927!8m2!3d10.3974253!4d76.3461262!16s%2Fg%2F11jdh34gzb" target="_blank" rel="noreferrer">{tr("Nooluvally, Thrissur · Get directions", "നൂലുവള്ളി, തൃശ്ശൂർ · വഴി കാണുക")}</a></strong></span></div><div><MessageCircle size={17} /><span><small>{tr("SECOND NUMBER", "രണ്ടാമത്തെ നമ്പർ")}</small><strong><a href="tel:+918606428768">+91 86064 28768</a></strong></span></div><div><MessageCircle size={17} /><span><small>{tr("EMAIL", "ഇമെയിൽ")}</small><strong><a href="mailto:midhulafarmhut@gmail.com">midhulafarmhut@gmail.com</a></strong></span></div></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark"><Fish size={25} /></span><span className="brand-copy"><strong>MIDHULA</strong><small>FARM HUT · AQUATIC LIFE</small></span></a>
          <p>{tr("A little world beneath the water.", "ജലത്തിനടിയിലെ മനോഹര ലോകം.")}<br />{tr("Sharing the beauty of aquatic life.", "ജലജീവികളുടെ സൗന്ദര്യം പങ്കിടുന്നു.")}</p>
          <div className="footer-social"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label={tr("Instagram", "ഇൻസ്റ്റഗ്രാം")}><Instagram /></a><a href={YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label={tr("YouTube", "യൂട്യൂബ്")}><Youtube /></a><a href={whatsappLink("Hello Midhula Farm Hut! I'd like to make a general enquiry. Please let me know how I can help you with the details you need.")} target="_blank" rel="noreferrer" aria-label={tr("WhatsApp", "വാട്സ്ആപ്പ്")}><MessageCircle /></a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Midhula Farm Hut. {tr("All rights reserved.", "എല്ലാ അവകാശങ്ങളും സംരക്ഷിതം.")}</span><span>{tr("Made with care for aquatic life", "ജലജീവികളോടുള്ള കരുതലോടെ നിർമ്മിച്ചത്")} <span className="heart">♥</span></span><a href="#home">{tr("Back to top ↑", "മുകളിലേക്ക് ↑")}</a></div>
      </footer>

      {showBackToTop && <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label={tr("Back to top", "മുകളിലേക്ക് പോകുക")}><ArrowUp size={19} /></button>}
      <a className="floating-whatsapp" href={whatsappLink("Hello Midhula Farm Hut!")} target="_blank" rel="noreferrer" aria-label={tr("Chat on WhatsApp", "വാട്സ്ആപ്പിൽ സംസാരിക്കൂ")}><MessageCircle size={23} /><span>{tr("Chat with us", "ഞങ്ങളോട് സംസാരിക്കൂ")}</span></a>

      {selectedFish && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedFish(null)}>
        <div ref={modalRef} className="fish-modal" role="dialog" aria-modal="true" aria-labelledby="fish-modal-title" tabIndex={-1} onClick={(event) => event.stopPropagation()}>
          <button className="modal-close" type="button" onClick={() => setSelectedFish(null)} aria-label={tr("Close fish details", "മത്സ്യവിവരങ്ങൾ അടയ്ക്കുക")}><X /></button>
          <div className="modal-gallery">
            <FishPhoto fish={selectedFish} src={[selectedFish.image, ...(selectedFish.galleryImages ?? [])][selectedPhoto]} className="fish-modal-photo" language={language} />
            {([selectedFish.image, ...(selectedFish.galleryImages ?? [])].length > 1) && <>
              <div className="photo-thumbnails" aria-label={tr("Product photos", "ഉൽപ്പന്ന ചിത്രങ്ങൾ")}>
                {[selectedFish.image, ...(selectedFish.galleryImages ?? [])].map((photo, index) => <button key={photo + index} type="button" className={selectedPhoto === index ? "photo-thumbnail active" : "photo-thumbnail"} onClick={() => setSelectedPhoto(index)} aria-label={tr(`Show product photo ${index + 1}`, `ഉൽപ്പന്ന ചിത്രം ${index + 1} കാണിക്കുക`)} aria-pressed={selectedPhoto === index}><img src={photo} alt="" loading="lazy" /></button>)}
              </div>
              <span className="photo-count" aria-live="polite">{tr(`${selectedPhoto + 1} / ${[selectedFish.image, ...(selectedFish.galleryImages ?? [])].length} photos · Use ← → to browse`, `${[selectedFish.image, ...(selectedFish.galleryImages ?? [])].length} ചിത്രങ്ങളിൽ ${selectedPhoto + 1} · ← → ഉപയോഗിച്ച് കാണാം`)}</span>
            </>}
          </div>
          <div className="modal-content">
            <div className="eyebrow"><span /> {categoryLabel(selectedFish.category)}</div>
            <h2 id="fish-modal-title">{selectedFish.name}</h2>
            <p>{descriptionLabel(selectedFish)}</p>
            <div className="detail-facts"><div><span>{tr("Collection", "ശേഖരം")}</span><strong>{tagLabel(selectedFish.tag)}</strong></div><div><span>{tr("Availability", "ലഭ്യത")}</span><strong className={selectedFish.availability === "Limited" ? "detail-limited" : selectedFish.availability === "Currently unavailable" ? "detail-unavailable" : ""}>{availabilityLabel(selectedFish.availability)}</strong></div></div>
            <div className="modal-price"><span className="detail-price-label">{tr("Listed price", "പട്ടികപ്പെടുത്തിയ വില")}</span><strong>{selectedFish.price}</strong></div>
            <p className="detail-note">{tr("Price and stock can change. Please confirm the exact specimen, current price and delivery options with the farm.", "വിലയും സ്റ്റോക്കും മാറാം. കൃത്യമായ മത്സ്യം, നിലവിലെ വില, ഡെലിവറി സൗകര്യം എന്നിവ ഫാമുമായി സ്ഥിരീകരിക്കുക.")}</p>
            <button className="button button-primary modal-enquire" onClick={() => enquire(selectedFish)}><MessageCircle size={17} /> {selectedFish.availability === "Currently unavailable" ? tr("Ask when available", "ലഭ്യമാകുമ്പോൾ അറിയിക്കുക") : tr("Ask about this fish", "ഈ മത്സ്യത്തെക്കുറിച്ച് ചോദിക്കുക")} <ArrowUpRight size={16} /></button>
          </div>
        </div>
      </div>}
    </div>
  );
}

export default App;