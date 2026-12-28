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

function FishPhoto({ fish, className = "", src }: { fish: FishType; className?: string; src?: string }) {
  const [failed, setFailed] = useState(false);
  const photoSrc = src ?? fish.image;
  useEffect(() => setFailed(false), [photoSrc]);
  return (
    <div className={`fish-photo ${className}`} data-illustrative={fish.imageIsIllustrative}>
      {failed ? (
        <div className="fish-photo-fallback" role="img" aria-label={`Photo unavailable for ${fish.name}`}>
          <Fish size={34} strokeWidth={1.3} /><span>Photo coming soon</span>
        </div>
      ) : (
        <img src={photoSrc} alt={`${fish.name} — ${fish.imageIsIllustrative ? "representative" : "farm"} photo`} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      )}
      {fish.imageIsIllustrative && <span className="photo-disclaimer">Representative image</span>}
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
      const searchableText = `${fish.name} ${fish.category} ${fish.tag} ${fish.description}`.toLocaleLowerCase();
      const matchesCategory = activeCategory === "All fish" || fish.category === activeCategory;
      const matchesAvailability = availabilityFilter === "All status" || fish.availability === availabilityFilter;
      const matchesSearch = terms.every((term) => searchableText.includes(term));
      return matchesCategory && matchesAvailability && matchesSearch;
    });
    if (sortOrder === "name-asc") return [...results].sort((a, b) => a.name.localeCompare(b.name));
    if (sortOrder === "name-desc") return [...results].sort((a, b) => b.name.localeCompare(a.name));
    if (sortOrder === "category") return [...results].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    return results;
  }, [activeCategory, availabilityFilter, search, sortOrder]);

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
      `Product: ${fish.name}`,
      `Category: ${fish.category}`,
      `Listed price: ${fish.price}`,
      `Displayed stock status: ${fish.availability}`,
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
        <span className="announcement-dot" /> A little world beneath the water
        <span className="announcement-right">Fresh enquiries welcome <ArrowUpRight size={13} /></span>
      </div>

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Midhula Farm Hut home">
          <span className="brand-mark"><Fish size={25} strokeWidth={1.7} /></span>
          <span className="brand-copy"><strong>MIDHULA</strong><small>FARM HUT · AQUATIC LIFE</small></span>
        </a>
        <nav id="primary-navigation" className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {navLinks.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>{tr("Talk to us", "ഞങ്ങളോട് സംസാരിക്കൂ")} <ArrowUpRight size={15} /></a>
        </nav>
        <div className="header-actions"><button className="language-toggle" type="button" onClick={() => setLanguage((current) => current === "en" ? "ml" : "en")} aria-label={tr("Switch to Malayalam", "Switch to English")} title={tr("Switch language", "ഭാഷ മാറ്റുക")}>{language === "en" ? "മലയാളം" : "English"}</button><button className="theme-toggle" type="button" onClick={() => setTheme((current) => current === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`} aria-pressed={theme === "dark"} title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>{theme === "light" ? <Moon size={17} /> : <Sun size={17} />}<span>{theme === "light" ? "Dark" : "Light"}</span></button><a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a></div>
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
            <div className="hero-footnote"><Waves size={16} /> A passion for aquatic life, grown with care.</div>
          </div>
          <a className="hero-scroll" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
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
              <a className="text-link" href="#about">Get to know us <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="container intro-stats">
            <div><span className="stat-icon"><Fish size={20} /></span><strong>Colourful</strong><small>Ornamental varieties</small></div>
            <div><span className="stat-icon"><Leaf size={20} /></span><strong>Care-led</strong><small>Aquatic passion</small></div>
            <div><span className="stat-icon"><MessageCircle size={20} /></span><strong>Personal</strong><small>Direct enquiries</small></div>
          </div>
        </section>

        <section className="fish-section section-pad" id="fish">
          <div className="container">
            <div className="section-heading">
              <div><div className="eyebrow"><span /> {tr("FIND YOUR FAVOURITE", "നിങ്ങളുടെ ഇഷ്ടം കണ്ടെത്തൂ")}</div><h2>{tr("Explore our", "ഞങ്ങളുടെ")} <em>{tr("fish.", "മത്സ്യങ്ങൾ.")}</em></h2></div>
              <p>{tr("Every aquarium has a story. Find the aquatic life that belongs in yours.", "ഓരോ അക്വേറിയത്തിനും ഒരു കഥയുണ്ട്. നിങ്ങളുടെ അക്വേറിയത്തിന് അനുയോജ്യമായ ജലജീവികളെ കണ്ടെത്തൂ.")}</p>
            </div>
            <div className="catalogue-toolbar">
              <div className="filter-list" role="group" aria-label="Filter fish by category">
                {fishCategories.map((category) => {
                  const count = category === "All fish" ? fishCollection.length : categoryCounts[category] ?? 0;
                  return <button type="button" key={category} className={activeCategory === category ? "filter-chip active" : "filter-chip"} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}<span className="filter-count">{count}</span></button>;
                })}
              </div>
              <div className="catalogue-controls">
                <label className="availability-filter">{tr("Stock status", "ലഭ്യത")}
                  <select value={availabilityFilter} onChange={(event) => setAvailabilityFilter(event.target.value)} aria-label="Filter by stock status">
                    <option>All status</option><option>Enquire</option><option>Limited</option><option>Currently unavailable</option>
                  </select>
                </label>
                <label className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={tr("Search name, type or details...", "പേര്, ഇനം അല്ലെങ്കിൽ വിവരങ്ങൾ തിരയുക...")} aria-label="Search fish by name, category, tag or description" />{search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search"><X size={15} /></button>}</label>
                <label className="sort-filter">{tr("Sort", "ക്രമീകരിക്കുക")}
                  <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} aria-label="Sort catalogue results">
                    <option value="featured">Featured</option><option value="name-asc">Name: A to Z</option><option value="name-desc">Name: Z to A</option><option value="category">Category</option>
                  </select>
                </label>
              </div>
            </div>
            <p className="results-count" role="status" aria-live="polite">Showing {filteredFish.length} of {fishCollection.length} listings{activeCategory !== "All fish" ? ` · ${activeCategory}` : ""}{availabilityFilter !== "All status" ? ` · ${availabilityFilter}` : ""}{search.trim() ? ` · matching “${search.trim()}”` : ""}.</p>
            <div className="fish-grid" aria-label="Fish catalogue results">
              {filteredFish.map((fish) => <article className="fish-card" key={fish.id}>
                <button className="fish-image-button" onClick={() => openFishDetails(fish)} aria-label={`View ${fish.name} details`}>
                  <FishPhoto fish={fish} />
                  <span className="fish-tag">{fish.tag}</span><span className="image-arrow"><ArrowUpRight size={18} /></span>
                </button>
                <div className="fish-card-body">
                  <div className="fish-meta"><span>{fish.category}</span><span className={`availability ${fish.availability === "Limited" ? "limited" : fish.availability === "Currently unavailable" ? "unavailable" : ""}`}>{fish.availability}</span></div>
                  <h3>{fish.name}</h3><p>{fish.description}</p>
                  <div className="fish-card-bottom"><strong>{fish.price}</strong><button onClick={() => enquire(fish)}>{fish.availability === "Currently unavailable" ? "Ask when available" : "Enquire"} <ArrowUpRight size={15} /></button></div>
                </div>
              </article>)}
            </div>
            {filteredFish.length === 0 && <div className="empty-state"><Fish size={30} /><h3>No fish found</h3><p>Try another name or category.</p><button className="text-link" onClick={() => { setSearch(""); setActiveCategory("All fish"); setAvailabilityFilter("All status"); }}>Clear filters <ArrowRight size={15} /></button></div>}
            <p className="catalogue-note">Availability and pricing may change. Please contact us to confirm current stock before placing an order.</p>
          </div>
        </section>

        <section className="farm-section section-pad" id="farm">
          <div className="container farm-grid">
            <div className="farm-photo-wrap"><img src={image.farm} alt="Ornamental fish swimming in a freshwater aquarium" loading="lazy" decoding="async" /><div className="photo-caption"><Waves size={16} /> A closer look at aquatic life</div></div>
            <div className="farm-copy">
              <div className="eyebrow light"><span /> {tr("A LOOK INTO OUR WORLD", "ഞങ്ങളുടെ ലോകത്തിലേക്ക് ഒരു കാഴ്ച")}</div>
              <h2>Raised with care.<br /><em>Shared with joy.</em></h2>
              <p>{tr("Our love for ornamental fish goes beyond their colour and beauty. We believe every fish deserves thoughtful care and every aquarist deserves helpful guidance.", "അലങ്കാര മത്സ്യങ്ങളോടുള്ള ഞങ്ങളുടെ സ്നേഹം അവയുടെ നിറത്തിലും സൗന്ദര്യത്തിലും ഒതുങ്ങുന്നില്ല. ഓരോ മത്സ്യത്തിനും കരുതലും ഓരോ അക്വേറിയം പ്രേമിക്കും ശരിയായ മാർഗ്ഗനിർദ്ദേശവും ലഭിക്കണം എന്ന് ഞങ്ങൾ വിശ്വസിക്കുന്നു.")}</p>
              <a className="button button-light" href="#gallery">Explore the farm <ArrowRight size={17} /></a>
              <div className="farm-note"><ShieldCheck size={18} /><span>Ask us about fish care, compatibility and current availability.</span></div>
            </div>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="container about-grid">
            <div className="about-heading"><div className="eyebrow"><span /> OUR STORY</div><h2>{tr("Rooted in a love", "സ്നേഹത്തിൽ വേരൂന്നി")}<br />{tr("for", " ")}<em>{tr("aquatic life.", "ജലജീവികൾ.")}</em></h2></div>
            <div className="about-copy"><p className="large-copy">A beautiful aquarium can make an ordinary day feel a little more peaceful.</p><p>Midhula Farm Hut is built around a simple passion: sharing the beauty of ornamental fish and helping people enjoy aquatic life. We want every interaction to feel personal, friendly and informed.</p><p>Have a question about a fish or your aquarium? Reach out. We'd love to hear from you.</p><a className="text-link" href="#contact">Say hello <ArrowUpRight size={16} /></a></div>
          </div>
          <div className="container values-row"><div><Sparkles size={20} /><strong>Beauty in every detail</strong><span>Discover fascinating colours and forms.</span></div><div><Leaf size={20} /><strong>Care comes first</strong><span>Thoughtful guidance for aquarium keepers.</span></div><div><MessageCircle size={20} /><strong>Here to help</strong><span>Talk directly with our team.</span></div></div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="container">
            <div className="section-heading"><div><div className="eyebrow"><span /> A GLIMPSE OF OUR WORLD</div><h2>{tr("Life in", "നിറങ്ങളുടെ")} <em>{tr("colour.", "ലോകം.")}</em></h2></div><a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Follow on Instagram <Instagram size={16} /></a></div>
            <div className="gallery-grid">
              <a className="gallery-tile gallery-large" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><img src={image.aquarium} alt="Ponds and aquatic life at Midhula Farm Hut" loading="lazy" decoding="async" /><span><Instagram size={17} /> Explore farm photos</span></a>
              <a className="gallery-tile" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><img src={image.farm} alt="Aquarium and ornamental fish at Midhula Farm Hut" loading="lazy" decoding="async" /><span><Instagram size={17} /> View on Instagram</span></a>
              <a className="gallery-tile" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><img src={image.hero} alt="Ornamental fish featured by Midhula Farm Hut" loading="lazy" decoding="async" /><span><Instagram size={17} /> See more fish</span></a>
              <a className="gallery-tile gallery-dark" href={YOUTUBE_URL} target="_blank" rel="noreferrer"><span className="youtube-mark"><Play size={22} fill="currentColor" /></span><strong>Watch our<br />aquatic world.</strong><small>VISIT OUR VIDEO CHANNEL <ArrowUpRight size={13} /></small></a>
            </div>
            <p className="gallery-note">A selection of photos from Midhula Farm Hut. Follow our Instagram for the latest fish, farm updates and new arrivals.</p>
          </div>
        </section>

        <section className="care-section section-pad" id="care">
          <div className="container care-grid">
            <div><div className="eyebrow"><span /> {tr("A GOOD HOME FOR EVERY FISH", "ഓരോ മത്സ്യത്തിനും നല്ലൊരു വീട്")}</div><h2>{tr("Care makes", "കരുതൽ നൽകുന്നു")}<br />{tr("the", "ഒരു")} <em>{tr("difference.", "വ്യത്യാസം.")}</em></h2><p className="care-lead">A healthy aquarium begins with the right environment. Keep these essentials in mind as you care for your aquatic companions.</p><a className="text-link" href={whatsappLink("Hello Midhula Farm Hut! I would like some advice about setting up and caring for my aquarium.")} target="_blank" rel="noreferrer">Ask us for guidance <ArrowUpRight size={16} /></a></div>
            <div className="care-list">
              <div><span>01</span><div><strong>Prepare the aquarium</strong><p>Cycle and prepare your tank before introducing fish.</p></div><Waves size={20} /></div>
              <div><span>02</span><div><strong>Check water quality</strong><p>Monitor temperature, pH and water conditions suitable for your species.</p></div><ShieldCheck size={20} /></div>
              <div><span>03</span><div><strong>Feed thoughtfully</strong><p>Choose suitable food and avoid overfeeding.</p></div><Leaf size={20} /></div>
              <div><span>04</span><div><strong>Keep a steady routine</strong><p>Maintain your tank and observe fish behaviour regularly.</p></div><Sparkles size={20} /></div>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-inner">
            <div className="eyebrow light"><span /> {tr("LET'S CONNECT", "നമുക്ക് ബന്ധപ്പെടാം")}</div>
            <h2>{tr("Something caught", "എന്തെങ്കിലും")}<br />{tr("your", "നിങ്ങളുടെ")} <em>{tr("eye?", "ശ്രദ്ധയിൽപ്പെട്ടോ?")}</em></h2>
            <p>{tr("Tell us what you're looking for. We're happy to help you find the right aquatic addition for your aquarium.", "നിങ്ങൾ അന്വേഷിക്കുന്നത് എന്താണെന്ന് ഞങ്ങളോട് പറയൂ. നിങ്ങളുടെ അക്വേറിയത്തിന് അനുയോജ്യമായ ജലജീവികളെ കണ്ടെത്താൻ ഞങ്ങൾ സന്തോഷത്തോടെ സഹായിക്കും.")}</p>
            <div className="contact-actions"><a className="button button-primary" href={whatsappLink("Hello Midhula Farm Hut! I'd like to enquire about your current fish collection. Please share the latest available varieties, actual specimen photos, prices and delivery or pickup options. My delivery PIN code (if applicable): [enter PIN code].")} target="_blank" rel="noreferrer"><MessageCircle size={17} /> {tr("Chat on WhatsApp", "വാട്സ്ആപ്പിൽ സംസാരിക്കൂ")} <ArrowUpRight size={16} /></a><a className="button button-glass" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={17} /> Instagram</a></div>
            <div className="contact-details"><div><MessageCircle size={17} /><span><small>WHATSAPP</small><strong><a href="tel:+918129120437">+91 81291 20437</a></strong></span></div><div><Instagram size={17} /><span><small>INSTAGRAM</small><strong>@midhula_farm_hut</strong></span></div><div><MapPin size={17} /><span><small>FARM LOCATION</small><strong><a href="https://www.google.com/maps/place/Midhula%2BFarm%2BHut/@10.3974253,76.3461262,857m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3ba7f91940835a23:0x2cdafc117da5a927!8m2!3d10.3974253!4d76.3461262!16s%2Fg%2F11jdh34gzb" target="_blank" rel="noreferrer">Nooluvally, Thrissur · Get directions</a></strong></span></div><div><MessageCircle size={17} /><span><small>SECOND NUMBER</small><strong><a href="tel:+918606428768">+91 86064 28768</a></strong></span></div><div><MessageCircle size={17} /><span><small>EMAIL</small><strong><a href="mailto:midhulafarmhut@gmail.com">midhulafarmhut@gmail.com</a></strong></span></div></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark"><Fish size={25} /></span><span className="brand-copy"><strong>MIDHULA</strong><small>FARM HUT · AQUATIC LIFE</small></span></a>
          <p>A little world beneath the water.<br />Sharing the beauty of aquatic life.</p>
          <div className="footer-social"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a><a href={YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube /></a><a href={whatsappLink("Hello Midhula Farm Hut! I'd like to make a general enquiry. Please let me know how I can help you with the details you need.")} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Midhula Farm Hut. All rights reserved.</span><span>Made with care for aquatic life <span className="heart">♥</span></span><a href="#home">{tr("Back to top ↑", "മുകളിലേക്ക് ↑")}</a></div>
      </footer>

      {showBackToTop && <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label="Back to top"><ArrowUp size={19} /></button>}
      <a className="floating-whatsapp" href={whatsappLink("Hello Midhula Farm Hut!")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23} /><span>{tr("Chat with us", "ഞങ്ങളോട് സംസാരിക്കൂ")}</span></a>

      {selectedFish && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedFish(null)}>
        <div ref={modalRef} className="fish-modal" role="dialog" aria-modal="true" aria-labelledby="fish-modal-title" tabIndex={-1} onClick={(event) => event.stopPropagation()}>
          <button className="modal-close" type="button" onClick={() => setSelectedFish(null)} aria-label="Close fish details"><X /></button>
          <div className="modal-gallery">
            <FishPhoto fish={selectedFish} src={[selectedFish.image, ...(selectedFish.galleryImages ?? [])][selectedPhoto]} className="fish-modal-photo" />
            {([selectedFish.image, ...(selectedFish.galleryImages ?? [])].length > 1) && <>
              <div className="photo-thumbnails" aria-label="Product photos">
                {[selectedFish.image, ...(selectedFish.galleryImages ?? [])].map((photo, index) => <button key={photo + index} type="button" className={selectedPhoto === index ? "photo-thumbnail active" : "photo-thumbnail"} onClick={() => setSelectedPhoto(index)} aria-label={`Show product photo ${index + 1}`} aria-pressed={selectedPhoto === index}><img src={photo} alt="" loading="lazy" /></button>)}
              </div>
              <span className="photo-count" aria-live="polite">{selectedPhoto + 1} / {[selectedFish.image, ...(selectedFish.galleryImages ?? [])].length} photos · Use ← → to browse</span>
            </>}
          </div>
          <div className="modal-content">
            <div className="eyebrow"><span /> {selectedFish.category}</div>
            <h2 id="fish-modal-title">{selectedFish.name}</h2>
            <p>{selectedFish.description}</p>
            <div className="detail-facts"><div><span>Collection</span><strong>{selectedFish.tag}</strong></div><div><span>Availability</span><strong className={selectedFish.availability === "Limited" ? "detail-limited" : selectedFish.availability === "Currently unavailable" ? "detail-unavailable" : ""}>{selectedFish.availability}</strong></div></div>
            <div className="modal-price"><span className="detail-price-label">Listed price</span><strong>{selectedFish.price}</strong></div>
            <p className="detail-note">Price and stock can change. Please confirm the exact specimen, current price and delivery options with the farm.</p>
            <button className="button button-primary modal-enquire" onClick={() => enquire(selectedFish)}><MessageCircle size={17} /> {selectedFish.availability === "Currently unavailable" ? "Ask when available" : "Ask about this fish"} <ArrowUpRight size={16} /></button>
          </div>
        </div>
      </div>}
    </div>
  );
}

export default App;