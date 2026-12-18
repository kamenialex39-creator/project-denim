
import { useState } from 'react';
import {
  MessageCircle,
  Mail,
  Instagram,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import ProjectDenimAssistant from './ProjectDenimAssistant.jsx';

import monarch from './assets/product-1.webp';
import form01 from './assets/product-2.webp';
import projectGilet from './assets/product-3.webp';
import fieldwork from './assets/product-4.webp';
import miniBag from './assets/product-5.webp';
import hoboBag from './assets/product-6.webp';

const WHATSAPP_NUMBER = '27681218325';
const CONTACT_EMAIL = 'simangalisobnd@gmail.com';

// Replace with the official ProjectDenim Instagram URL.
const INSTAGRAM_URL = 'https://www.instagram.com/exclusiverarepieces/';

const jortsGallery = [
  '/images/jorts/jorts-01.png',
  '/images/jorts/jorts-02.png',
  '/images/jorts/jorts-03.png',
  '/images/jorts/jorts-04.jpg',
  '/images/jorts/jorts-05.jpg',
  '/images/jorts/jorts-06.jpg',
  '/images/jorts/jorts-07.png',
  '/images/jorts/jorts-08.png',
  '/images/jorts/jorts-09.jpg',
  '/images/jorts/jorts-10.jpg'
];

const products = [
  {
    id: 'jorts-anniversary-edition',
    name: 'JORTS — ANNIVERSARY EDITION',
    image: jortsGallery[0],
    gallery: jortsGallery
  },
  {
    id: 'monarch-gilet',
    name: 'MONARCH GILET',
    image: monarch
  },
  {
    id: 'form-01-jacket',
    name: 'FORM 01 JACKET',
    image: form01
  },
  {
    id: 'project-gilet',
    name: 'PROJECT GILET',
    image: projectGilet
  },
  {
    id: 'fieldwork-01-jacket',
    name: 'FIELDWORK 01 JACKET',
    image: fieldwork
  },
  {
    id: 'project-mini-bag',
    name: 'PROJECT MINI BAG',
    image: miniBag
  },
  {
    id: 'project-hobo-bag',
    name: 'PROJECT HOBO BAG',
    image: hoboBag
  }
];

const productWhatsApp = (product) => {
  const message = `Hello ProjectDenim, I'm interested in the ${product.name}. Please share more information.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export default function App() {
  const [jortsOpen, setJortsOpen] = useState(false);
  const [activeJortsImage, setActiveJortsImage] = useState(0);

  const showPreviousJortsImage = () => {
    setActiveJortsImage((current) =>
      (current - 1 + jortsGallery.length) % jortsGallery.length
    );
  };

  const showNextJortsImage = () => {
    setActiveJortsImage((current) =>
      (current + 1) % jortsGallery.length
    );
  };

  return (
    <div className="site-shell">

      {/* Header */}
      <header className="header">
        <a href="#home" className="logo">
          PROJECT<span style={{ color: '#ffffff' }}>DENIM</span>
        </a>

        <div className="header-contact">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp ProjectDenim"
          >
            <MessageCircle size={19} />
          </a>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            aria-label="Email ProjectDenim"
          >
            <Mail size={19} />
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="ProjectDenim Instagram"
          >
            <Instagram size={19} />
          </a>
        </div>
      </header>

      {/* Product catalogue */}
      <main id="home">
        <section className="products-section" id="collection">

          <div className="section-heading">
            <div>
              <h2>OUR PRODUCTS</h2>
            </div>

            <span className="product-count">
              {products.length.toString().padStart(2, '0')} PRODUCTS
            </span>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>

                {product.gallery ? (
                  <button
                    type="button"
                    className="product-image-wrap jorts-card-image"
                    onClick={() => {
                      setActiveJortsImage(0);
                      setJortsOpen(true);
                    }}
                    aria-label={`View ${product.name} image gallery`}
                  >
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <span className="jorts-gallery-hint">VIEW 10 IMAGES</span>
                  </button>
                ) : (
                  <div className="product-image-wrap">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="product-info">
                  <h3>{product.name}</h3>
                </div>

                <a
                  className="product-enquire"
                  href={productWhatsApp(product)}
                  target="_blank"
                  rel="noreferrer"
                >
                  ENQUIRE ON WHATSAPP
                  <ArrowUpRight size={16} />
                </a>

              </article>
            ))}
          </div>

        </section>
      </main>

      {/* Contact footer */}
      <footer className="footer" id="contact">

        <div>
          <a href="#home" className="logo footer-logo">
            PROJECT<span style={{ color: '#ffffff' }}>DENIM</span>
          </a>
        </div>

        <div className="footer-contact">

          <a href={`mailto:${CONTACT_EMAIL}`}>
            <Mail size={18} />
            {CONTACT_EMAIL}
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            +27 68 121 8325
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={18} />
            Instagram
          </a>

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

      {jortsOpen && (
        <div
          className="jorts-gallery-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setJortsOpen(false);
          }}
        >
          <section
            className="jorts-gallery"
            role="dialog"
            aria-modal="true"
            aria-label="JORTS Anniversary Edition image gallery"
          >
            <button
              type="button"
              className="jorts-gallery-close"
              onClick={() => setJortsOpen(false)}
              aria-label="Close image gallery"
            >
              <X size={22} />
            </button>

            <div className="jorts-gallery-main">
              <button
                type="button"
                className="jorts-gallery-arrow"
                onClick={showPreviousJortsImage}
                aria-label="Previous image"
              >
                <ChevronLeft size={25} />
              </button>

              <img
                src={jortsGallery[activeJortsImage]}
                alt={`JORTS Anniversary Edition — image ${activeJortsImage + 1}`}
              />

              <button
                type="button"
                className="jorts-gallery-arrow"
                onClick={showNextJortsImage}
                aria-label="Next image"
              >
                <ChevronRight size={25} />
              </button>
            </div>

            <div className="jorts-gallery-caption">
              <div>
                <p>PROJECTDENIM / COLLECTION</p>
                <h2>JORTS — ANNIVERSARY EDITION</h2>
              </div>
              <span>{String(activeJortsImage + 1).padStart(2, '0')} / 10</span>
            </div>

            <div className="jorts-gallery-thumbnails">
              {jortsGallery.map((image, index) => (
                <button
                  type="button"
                  key={image}
                  className={index === activeJortsImage ? 'active' : ''}
                  onClick={() => setActiveJortsImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={index === activeJortsImage}
                >
                  <img src={image} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      <ProjectDenimAssistant />

    </div>
  );
}
