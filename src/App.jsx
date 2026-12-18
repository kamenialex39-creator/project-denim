import { useState } from 'react';
import { MessageCircle, Mail, Instagram, ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectDenimAssistant from './ProjectDenimAssistant.jsx';

const WHATSAPP_NUMBER = '27681218325';
const CONTACT_EMAIL = 'simangalisobnd@gmail.com';
const INSTAGRAM_URL = 'https://www.instagram.com/exclusiverarepieces/';

// The ten approved Jorts Anniversary Edition photographs in public/images/jorts/.
const jortsImages = [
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

const product = {
  id: 'jorts-anniversary-edition',
  name: 'JORTS — ANNIVERSARY EDITION',
  image: jortsImages[0]
};

const productWhatsApp = () => {
  const message = `Hello ProjectDenim, I'm interested in the ${product.name}. Please share more information about sizing and availability.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export default function App() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const openGallery = () => {
    setActiveImage(0);
    setGalleryOpen(true);
  };

  const showPrevious = () => setActiveImage((current) => (current - 1 + jortsImages.length) % jortsImages.length);
  const showNext = () => setActiveImage((current) => (current + 1) % jortsImages.length);

  return (
    <div className="site-shell">
      <header className="header">
        <a href="#home" className="logo" aria-label="ProjectDenim home">
          PROJECT<span>DENIM</span>
        </a>

        <div className="header-contact">
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" aria-label="WhatsApp ProjectDenim">
            <MessageCircle size={19} />
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email ProjectDenim">
            <Mail size={19} />
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="ProjectDenim Instagram">
            <Instagram size={19} />
          </a>
        </div>
      </header>

      <main id="home">
        <section className="products-section" id="collection">
          <div className="section-heading">
            <h2>OUR PRODUCTS</h2>
            <span className="product-count">01 PRODUCT</span>
          </div>

          <div className="product-grid">
            <article className="product-card" key={product.id}>
              <button className="product-image-wrap" type="button" onClick={openGallery} aria-label="View all 10 Jorts Anniversary Edition images">
                <img src={product.image} alt={product.name} loading="eager" />
                <span className="view-product">VIEW 10 IMAGES <ArrowUpRight size={14} /></span>
              </button>

              <div className="product-info">
                <h3>{product.name}</h3>
              </div>

              <a className="product-enquire" href={productWhatsApp()} target="_blank" rel="noreferrer">
                ENQUIRE ON WHATSAPP <ArrowUpRight size={16} />
              </a>
            </article>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div>
          <a href="#home" className="logo footer-logo">PROJECT<span>DENIM</span></a>
        </div>
        <div className="footer-contact">
          <a href={`mailto:${CONTACT_EMAIL}`}><Mail size={18} />{CONTACT_EMAIL}</a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><MessageCircle size={18} />+27 68 121 8325</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={18} />Instagram</a>
          <span className="footer-credit">
            © 2026 ProjectDenim · Website designed &amp; developed by{' '}
            <a href="https://zairo.co.za" target="_blank" rel="noreferrer">Zairo Digital</a>
          </span>
        </div>
      </footer>

      {galleryOpen && (
        <div className="jorts-gallery-backdrop" role="dialog" aria-modal="true" aria-label="Jorts Anniversary Edition gallery" onClick={() => setGalleryOpen(false)}>
          <div className="jorts-gallery" onClick={(event) => event.stopPropagation()}>
            <div className="jorts-gallery-header">
              <div>
                <span>PROJECTDENIM / ANNIVERSARY EDITION</span>
                <h2>JORTS — 10 IMAGES</h2>
              </div>
              <button className="jorts-gallery-close" type="button" onClick={() => setGalleryOpen(false)} aria-label="Close gallery"><X size={22} /></button>
            </div>

            <div className="jorts-gallery-stage">
              <button className="jorts-gallery-arrow previous" type="button" onClick={showPrevious} aria-label="Previous image"><ChevronLeft size={25} /></button>
              <img src={jortsImages[activeImage]} alt={`${product.name} view ${activeImage + 1}`} />
              <button className="jorts-gallery-arrow next" type="button" onClick={showNext} aria-label="Next image"><ChevronRight size={25} /></button>
              <span className="jorts-gallery-counter">{String(activeImage + 1).padStart(2, '0')} / 10</span>
            </div>

            <div className="jorts-gallery-thumbnails">
              {jortsImages.map((image, index) => (
                <button key={image} type="button" className={activeImage === index ? 'active' : ''} onClick={() => setActiveImage(index)} aria-label={`Show image ${index + 1}`}>
                  <img src={image} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <ProjectDenimAssistant />
    </div>
  );
}
