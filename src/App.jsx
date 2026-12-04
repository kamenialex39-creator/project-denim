
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  MessageCircle,
  X,
  Mail
} from 'lucide-react';

import monarch from './assets/product-1.webp';
import form01 from './assets/product-2.webp';
import projectGilet from './assets/product-3.webp';
import fieldwork from './assets/product-4.webp';
import miniBag from './assets/product-5.webp';
import hoboBag from './assets/product-6.webp';

const WHATSAPP_NUMBER = '27681218325';
const CONTACT_EMAIL = 'simangalisobnd@gmail.com';

// Product catalogue
const products = [
  {
    id: 'monarch-gilet',
    name: 'MONARCH GILET',
    category: 'Outerwear',
    label: '01 / OUTERWEAR',
    fabric: 'Black Bull Denim',
    lining: 'Floral printed woven polyester',
    description:
      'A structured sleeveless denim gilet with contrast topstitching, metal shank buttons and flap chest pockets.',
    image: monarch,
    price: null,
    availability: 'Regular stock'
  },
  {
    id: 'form-01-jacket',
    name: 'FORM 01 JACKET',
    category: 'Outerwear',
    label: '02 / OUTERWEAR',
    fabric: 'Black Canvas',
    lining: 'Black polyester jacquard',
    description:
      'A clean, structured canvas jacket with a front zip fastening and utility-inspired zip pockets.',
    image: form01,
    price: null,
    availability: 'Regular stock'
  },
  {
    id: 'project-gilet',
    name: 'PROJECT GILET',
    category: 'Outerwear',
    label: '03 / OUTERWEAR',
    fabric: 'Indigo Bull Denim',
    lining: 'Brown & cream diamond-check woven polyester',
    description:
      'A structured denim gilet with contrast topstitching, metal shank buttons, flap chest pockets, angled welt pockets and a diamond-check inner lining.',
    image: projectGilet,
    price: null,
    availability: 'Regular stock'
  },
  {
    id: 'fieldwork-01-jacket',
    name: 'FIELDWORK 01 JACKET',
    category: 'Outerwear',
    label: '04 / OUTERWEAR',
    fabric: 'Washed black canvas',
    lining: 'Black corduroy',
    description:
      'A structured canvas exterior with a soft corduroy lining for added comfort and texture, finished with distinctive utility pocket detailing.',
    image: fieldwork,
    price: null,
    availability: 'Regular stock'
  },
  {
    id: 'project-mini-bag',
    name: 'PROJECT MINI BAG',
    category: 'Accessories',
    label: '05 / ACCESSORIES',
    fabric: 'Indigo denim',
    lining: 'Polyester jacquard',
    description:
      'A compact denim shoulder bag with an adjustable strap and metal hardware.',
    image: miniBag,
    price: null,
    availability: 'Regular stock'
  },
  {
    id: 'project-hobo-bag',
    name: 'PROJECT HOBO BAG',
    category: 'Accessories',
    label: '06 / ACCESSORIES',
    fabric: 'Indigo denim',
    lining: 'Polyester jacquard',
    description:
      'A relaxed denim hobo bag with a curved silhouette, shoulder strap and contrast construction details.',
    image: hoboBag,
    price: null,
    availability: 'Regular stock'
  }
];

// Currency formatting
const money = (amount) =>
  new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    maximumFractionDigits: 0
  }).format(amount);

// Product-specific WhatsApp enquiry
const whatsappUrl = (product, size = '') => {
  const priceText =
    product.price == null
      ? 'Price: please confirm current price'
      : `Price: ${money(product.price)}`;

  const message = `Hello ProjectDenim, I'm interested in the ${product.name}.
${priceText}
Custom sizing: ${size || 'Please advise available sizing options'}
Please share availability and next steps.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

// Product details modal
function ProductDialog({ product, onClose }) {
  const [size, setSize] = useState('');

  if (!product) return null;

  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onMouseDown={(e) =>
        e.target === e.currentTarget && onClose()
      }
    >
      <section
        className="product-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <button
          className="dialog-close icon-button"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X />
        </button>

        <div className="dialog-image">
          <img
            src={product.image}
            alt={`${product.name} product photograph`}
          />
        </div>

        <div className="dialog-copy">
          <p className="eyebrow">{product.label}</p>

          <h2 id="dialog-title">{product.name}</h2>

          <p className="dialog-price">
            {product.price == null
              ? 'PRICE TO BE CONFIRMED'
              : money(product.price)}
          </p>

          <p className="dialog-description">
            {product.description}
          </p>

          <dl className="spec-list">
            <div>
              <dt>Fabric</dt>
              <dd>{product.fabric}</dd>
            </div>

            <div>
              <dt>Lining</dt>
              <dd>{product.lining}</dd>
            </div>

            <div>
              <dt>Availability</dt>
              <dd>{product.availability}</dd>
            </div>

            <div>
              <dt>Sizing</dt>
              <dd>
                Custom sizing available — confirm measurements with us
              </dd>
            </div>
          </dl>

          <label className="size-label" htmlFor="custom-size">
            CUSTOM SIZE / MEASUREMENTS{' '}
            <span>(OPTIONAL)</span>
          </label>

          <input
            id="custom-size"
            className="size-input"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            placeholder="e.g. Chest 102 cm, length 66 cm"
          />

          <a
            className="whatsapp-button dialog-whatsapp"
            href={whatsappUrl(product, size)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            ENQUIRE ON WHATSAPP
            <ArrowUpRight size={17} />
          </a>

          <p className="micro-note">
            Your enquiry opens WhatsApp with this product's details pre-filled.
          </p>
        </div>
      </section>
    </div>
  );
}

// Main website
export default function App() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProducts = useMemo(
    () =>
      filter === 'All'
        ? products
        : products.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <div className="site-shell">

      {/* Announcement */}
      <div className="announcement">
        SOUTH AFRICAN DESIGN · CUSTOM SIZING AVAILABLE
      </div>

      {/* Header */}
      <header className="header">
        <button
          className="mobile-menu icon-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a href="#home" className="logo">
          PROJECT<span>DENIM</span>
          <small>DENIM. CULTURE. IDENTITY.</small>
        </a>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            HOME
          </a>

          <a href="#shop" onClick={() => setMenuOpen(false)}>
            COLLECTION
          </a>

          <a href="#story" onClick={() => setMenuOpen(false)}>
            OUR STORY
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            CONTACT
          </a>
        </nav>

        <a
          className="header-contact"
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            'Hello ProjectDenim, I would like to enquire about your collection.'
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} />
          <span>ENQUIRE</span>
        </a>
      </header>

      <main>

        {/* Hero section */}
        <section className="hero" id="home">
          <div className="hero-image" />

          <div className="hero-content">
            <p className="eyebrow">
              THE NEW DENIM GENERATION
            </p>

            <h1>
              WEAR YOUR<br />
              <span>IDENTITY.</span>
            </h1>

            <p className="hero-description">
              Considered denim, utility outerwear and everyday pieces.
              Designed to express individuality.
            </p>

            <a href="#shop" className="primary-button">
              EXPLORE THE COLLECTION
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="hero-bottom">
            <span>PROJECTDENIM / THE COLLECTION</span>
            <span>SOUTH AFRICA · EST. 2026</span>
          </div>
        </section>

        {/* Brand introduction */}
        <section className="intro-section" id="story">
          <p className="eyebrow">
            BUILT DIFFERENT. WORN DIFFERENT.
          </p>

          <h2>
            DENIM IS NOT JUST WHAT<br />
            YOU WEAR. IT'S <span>WHO YOU ARE.</span>
          </h2>

          <p>
            ProjectDenim brings together considered materials,
            purposeful construction and contemporary self-expression.
          </p>
        </section>

        {/* Product collection */}
        <section className="products-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                THE PROJECTDENIM EDIT
              </p>

              <h2>THE COLLECTION</h2>
            </div>

            <span className="product-count">
              {filteredProducts.length.toString().padStart(2, '0')} PIECES
            </span>
          </div>

          {/* Category filters */}
          <div className="filter-row" aria-label="Filter products">
            {['All', 'Outerwear', 'Accessories'].map((item) => (
              <button
                key={item}
                className={
                  filter === item
                    ? 'filter-chip active'
                    : 'filter-chip'
                }
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Product cards */}
          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <button
                  className="product-image-wrap"
                  onClick={() => setSelected(product)}
                  aria-label={`View ${product.name} details`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading={index > 1 ? 'lazy' : 'eager'}
                  />

                  <span className="product-number">
                    {product.label}
                  </span>

                  <span className="view-product">
                    VIEW PIECE
                    <ArrowUpRight size={16} />
                  </span>
                </button>

                <div className="product-info">
                  <div>
                    <p>{product.category.toUpperCase()}</p>
                    <h3>{product.name}</h3>

                    <span className="product-spec">
                      {product.fabric}
                    </span>
                  </div>

                  <strong>
                    {product.price == null
                      ? 'PRICE TBC'
                      : money(product.price)}
                  </strong>
                </div>

                <button
                  className="product-enquire"
                  onClick={() => setSelected(product)}
                >
                  VIEW DETAILS & ENQUIRE
                  <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Closing statement */}
        <section className="statement">
          <p className="eyebrow">
            PROJECTDENIM / THE MOVEMENT
          </p>

          <h2>NOT MADE TO FIT IN.</h2>

          <p>MADE TO STAND OUT.</p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              'Hello ProjectDenim, I would like to enquire about your collection.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            START AN ENQUIRY
            <ArrowUpRight size={18} />
          </a>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer" id="contact">

        <div>
          <a href="#home" className="logo footer-logo">
            PROJECT<span>DENIM</span>
            <small>DENIM. CULTURE. IDENTITY.</small>
          </a>

          <p>
            Considered denim. Urban culture. South Africa.
          </p>
        </div>

        <div className="footer-links">
          <a href="#shop">COLLECTION</a>
          <a href="#story">OUR STORY</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>EMAIL US</a>
        </div>

        <div className="footer-contact">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            +27 68 121 8325
          </a>

          <a href={`mailto:${CONTACT_EMAIL}`}>
            <Mail size={17} />
            {CONTACT_EMAIL}
          </a>

          {/* Zairo Digital agency attribution */}
          <span className="footer-credit">
            © 2026 ProjectDenim · Website designed &amp; developed by{' '}
            <a
              href="https://zairo.co.za"
              target="_blank"
              rel="noreferrer"
            >
              Zairo Digital
            </a>
          </span>
        </div>

      </footer>

      {/* Floating WhatsApp button */}
      <a
        className="floating-whatsapp"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          'Hello ProjectDenim, I would like to enquire about your collection.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact ProjectDenim on WhatsApp"
      >
        <MessageCircle size={22} />
      </a>

      {/* Product details modal */}
      <ProductDialog
        product={selected}
        onClose={() => setSelected(null)}
      />

    </div>
  );
}
