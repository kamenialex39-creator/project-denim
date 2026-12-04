import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Instagram,
  MessageCircle,
  Mail,
} from "lucide-react";

// South African WhatsApp number in international format, without the + sign.
const WHATSAPP_NUMBER = "27681218325";
const CONTACT_EMAIL = "simangalisobnd@gmail.com";

// These are the sample catalogue entries from the supplied project files.
// Confirm product names, prices, images and availability before publishing.
const products = [
  {
    id: 1,
    name: "Essential Baggy Denim",
    category: "DENIM / MEN",
    price: 899,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "Vintage Blue Jacket",
    category: "OUTERWEAR",
    price: 1299,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=800",
    tag: "NEW ARRIVAL",
  },
  {
    id: 3,
    name: "Classic Denim Fit",
    category: "DENIM / WOMEN",
    price: 999,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800",
    tag: "ESSENTIAL",
  },
  {
    id: 4,
    name: "Urban Denim Shirt",
    category: "EVERYDAY WEAR",
    price: 749,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800",
    tag: "LIMITED",
  },
];

function money(amount) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function createWhatsAppLink(product) {
  const message = product
    ? `Hello ProjectDenim! I'm interested in ${product.name} (${product.category}), listed at ${money(product.price)}. Please confirm availability, available sizes and colours.`
    : "Hello ProjectDenim! I'd like to enquire about your latest collection. Please share more information.";

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement">
        DISCOVER THE LATEST DENIM &amp; STREETWEAR — ENQUIRE DIRECTLY ON WHATSAPP
      </div>

      <header className="header">
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a href="#home" className="logo" onClick={closeMenu}>
          PROJECT<span>DENIM</span>
          <small>DENIM. CULTURE. IDENTITY.</small>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>HOME</a>
          <a href="#shop" onClick={closeMenu}>COLLECTION</a>
          <a href="#collections" onClick={closeMenu}>CATEGORIES</a>
          <a href="#about" onClick={closeMenu}>OUR STORY</a>
        </nav>

        <a
          className="header-contact"
          href={createWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact ProjectDenim on WhatsApp"
        >
          <MessageCircle size={17} />
          <span>CONTACT US</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-content">
            <p className="eyebrow">THE NEW DENIM GENERATION</p>
            <h1>
              WEAR YOUR
              <br />
              <span>IDENTITY.</span>
            </h1>
            <p className="hero-description">
              More than denim. A statement of culture,
              confidence and individuality.
            </p>
            <a href="#shop" className="primary-button">
              EXPLORE THE COLLECTION <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="hero-bottom">
            <span>01 / 04 — THE DENIM EDIT</span>
            <span>SOUTH AFRICA · EST. 2026</span>
          </div>
        </section>

        <section className="intro-section" id="about">
          <p className="eyebrow">BUILT DIFFERENT. WORN DIFFERENT.</p>
          <h2>
            DENIM IS NOT JUST WHAT
            <br />
            YOU WEAR. IT'S <span>WHO YOU ARE.</span>
          </h2>
          <p>
            ProjectDenim brings together timeless denim,
            modern streetwear and everyday self-expression.
          </p>
        </section>

        <section className="collections" id="collections">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FIND YOUR FIT</p>
              <h2>THE COLLECTIONS</h2>
            </div>
            <a href="#shop" className="text-link">
              VIEW ALL <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="collection-grid">
            <a href="#shop" className="collection-card collection-men">
              <span>01 / MEN</span>
              <h3>DENIM<br />FOR THE STREETS.</h3>
              <span className="collection-cta">
                EXPLORE MEN <ArrowRight size={17} />
              </span>
            </a>

            <a href="#shop" className="collection-card collection-women">
              <span>02 / WOMEN</span>
              <h3>MAKE YOUR<br />OWN RULES.</h3>
              <span className="collection-cta">
                EXPLORE WOMEN <ArrowRight size={17} />
              </span>
            </a>
          </div>
        </section>

        <section className="products-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CURATED FOR YOUR EVERYDAY</p>
              <h2>THE LATEST DROPS</h2>
            </div>
            <span className="product-count">{String(products.length).padStart(2, "0")} PRODUCTS</span>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="product-tag">{product.tag}</span>
                  <a
                    className="quick-add"
                    href={createWhatsAppLink(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire on WhatsApp about ${product.name}`}
                  >
                    <MessageCircle size={15} /> ENQUIRE ON WHATSAPP
                  </a>
                </div>

                <div className="product-info">
                  <div>
                    <p>{product.category}</p>
                    <h3>{product.name}</h3>
                  </div>
                  <strong>{money(product.price)}</strong>
                </div>
              </article>
            ))}
          </div>
          <p className="catalogue-note">
            Interested in an item? Contact us to confirm current stock, sizes and colours.
          </p>
        </section>

        <section className="statement">
          <p className="eyebrow">PROJECTDENIM / THE MOVEMENT</p>
          <h2>NOT MADE TO FIT IN.</h2>
          <p>MADE TO STAND OUT.</p>
          <a href={createWhatsAppLink()} className="primary-button" target="_blank" rel="noopener noreferrer">
            ENQUIRE ABOUT THE COLLECTION <ArrowUpRight size={18} />
          </a>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div>
          <a href="#home" className="logo footer-logo">
            PROJECT<span>DENIM</span>
            <small>DENIM. CULTURE. IDENTITY.</small>
          </a>
          <p>Premium denim. Urban culture. South Africa.</p>
          <a className="footer-email" href={`mailto:${CONTACT_EMAIL}`}>
            <Mail size={14} /> {CONTACT_EMAIL}
          </a>
        </div>

        <div className="footer-links">
          <a href="#shop">COLLECTION</a>
          <a href="#collections">CATEGORIES</a>
          <a href="#about">OUR STORY</a>
          <a href={createWhatsAppLink()} target="_blank" rel="noopener noreferrer">WHATSAPP</a>
        </div>

        <div className="footer-social">
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ProjectDenim">
            <MessageCircle />
          </a>
          <span>© {new Date().getFullYear()} PROJECTDENIM</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={createWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ProjectDenim on WhatsApp"
      >
        <MessageCircle size={22} />
        <span>CHAT WITH US</span>
      </a>
    </div>
  );
}

export default App;
