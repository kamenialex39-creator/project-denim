import { useEffect, useState } from 'react';
import {
  MessageCircle, Mail, Instagram, ArrowUpRight, ChevronLeft,
  ChevronRight, X, ArrowDown, Sparkles
} from 'lucide-react';
import ProjectDenimAssistant from './ProjectDenimAssistant.jsx';

const WHATSAPP_NUMBER = '27681218325';
const CONTACT_EMAIL = 'simangalisobnd@gmail.com';
const INSTAGRAM_URL = 'https://www.instagram.com/exclusiverarepieces/';

// These paths match the ten image files already uploaded to public/images/jorts/.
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

const enquiryUrl = () => {
  const message = "Hello ProjectDenim, I'm interested in the JORTS — ANNIVERSARY EDITION. Please share the available sizes and ordering details.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export default function App() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const openGallery = (index = 0) => {
    setActiveImage(index);
    setGalleryOpen(true);
  };
  const previousImage = () => setActiveImage((current) => (current - 1 + jortsGallery.length) % jortsGallery.length);
  const nextImage = () => setActiveImage((current) => (current + 1) % jortsGallery.length);

  useEffect(() => {
    if (!galleryOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setGalleryOpen(false);
      if (event.key === 'ArrowLeft') previousImage();
      if (event.key === 'ArrowRight') nextImage();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [galleryOpen]);

  return (
    <div className="site-shell launch-site" id="top">
      <div className="launch-announcement">THE NEW DROP · PROJECTDENIM JORTS</div>

      <header className="launch-header">
        <a href="#top" className="launch-wordmark" aria-label="ProjectDenim home">
          project<span>DENIM</span>
          <small>INDEPENDENT DENIM CULTURE</small>
        </a>
        <nav className="launch-nav" aria-label="Main navigation">
          <a href="#drop">THE DROP</a>
          <a href="#details">THE DETAILS</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <a className="launch-header-cta" href={enquiryUrl()} target="_blank" rel="noreferrer">
          ENQUIRE <ArrowUpRight size={15} />
        </a>
      </header>

      <main>
        <section className="launch-hero">
          <div className="launch-hero-image" role="img" aria-label="ProjectDenim black denim jorts with camouflage pocket detailing" />
          <div className="launch-hero-shade" />
          <div className="launch-hero-copy">
            <p className="launch-kicker"><Sparkles size={13} /> A PROJECTDENIM ANNIVERSARY DROP</p>
            <h1>JORTS<span>.</span><br /><em>ANNIVERSARY</em><br />EDITION</h1>
            <p className="launch-hero-description">A statement in black denim. Distinctive detailing. Made to move differently.</p>
            <a href="#drop" className="launch-primary-button">EXPLORE THE DROP <ArrowDown size={16} /></a>
          </div>
          <div className="launch-hero-index"><span>01</span><i /> ANNIVERSARY COLLECTION</div>
          <div className="launch-hero-side">PROJECTDENIM / NEW SEASON</div>
        </section>

        <section className="launch-intro" id="details">
          <p className="launch-section-label">01 / THE COLLECTION</p>
          <div className="launch-intro-content">
            <h2>NOT JUST<br /><span>ANOTHER</span> SHORT.</h2>
            <p>Introducing the JORTS Anniversary Edition — a considered take on everyday denim, defined by a dark finish, contrast construction and signature camouflage pocket detailing. Built to stand apart without saying too much.</p>
          </div>
          <div className="launch-intro-rule"><span>PROJECTDENIM</span><span>EST. INDEPENDENT</span></div>
        </section>

        <section className="launch-product" id="drop">
          <div className="launch-product-heading">
            <div><p className="launch-section-label">02 / THE NEW DROP</p><h2>JORTS — <span>ANNIVERSARY EDITION</span></h2></div>
            <span className="launch-edition-mark">PD / 001</span>
          </div>
          <div className="launch-product-layout">
            <button className="launch-feature-image" type="button" onClick={() => openGallery(0)} aria-label="Open Jorts product gallery">
              <img src={jortsGallery[0]} alt="JORTS Anniversary Edition — front view" />
              <span>VIEW COLLECTION <ArrowUpRight size={15} /></span>
            </button>
            <div className="launch-product-copy">
              <p className="launch-product-overline">PROJECTDENIM / ANNIVERSARY SERIES</p>
              <h3>JORTS<br /><i>ANNIVERSARY</i><br />EDITION</h3>
              <p className="launch-product-description">A clean black denim base, finished with signature pocket detailing and considered construction. An anniversary piece made for everyday rotation.</p>
              <ul className="launch-product-points">
                <li><span>01</span> Black denim construction</li>
                <li><span>02</span> Camouflage pocket detailing</li>
                <li><span>03</span> Front, back and detail views</li>
              </ul>
              <a className="launch-primary-button launch-enquire-button" href={enquiryUrl()} target="_blank" rel="noreferrer">ENQUIRE ON WHATSAPP <ArrowUpRight size={16} /></a>
              <p className="launch-no-price">SIZES & AVAILABILITY ON ENQUIRY</p>
            </div>
          </div>
          <div className="launch-gallery-strip">
            {jortsGallery.slice(1, 5).map((image, index) => (
              <button type="button" key={image} onClick={() => openGallery(index + 1)} aria-label={`View product image ${index + 2}`}>
                <img src={image} alt={`JORTS Anniversary Edition detail ${index + 2}`} loading="lazy" />
                <span>0{index + 2}</span>
              </button>
            ))}
          </div>
          <button className="launch-view-all" type="button" onClick={() => openGallery(0)}>VIEW ALL 10 IMAGES <ArrowUpRight size={15} /></button>
        </section>

        <section className="launch-statement">
          <p>PROJECTDENIM / ANNIVERSARY EDITION</p>
          <h2>MOVE DIFFERENT.<br /><span>STAY DENIM.</span></h2>
        </section>
      </main>

      <footer className="launch-footer" id="contact">
        <div className="launch-footer-top">
          <a href="#top" className="launch-wordmark">project<span>DENIM</span><small>INDEPENDENT DENIM CULTURE</small></a>
          <p>THE JORTS ANNIVERSARY EDITION.<br />A NEW CHAPTER IN PROJECTDENIM.</p>
          <a className="launch-footer-cta" href={enquiryUrl()} target="_blank" rel="noreferrer">START AN ENQUIRY <ArrowUpRight size={16} /></a>
        </div>
        <div className="launch-footer-bottom">
          <span>© 2026 PROJECTDENIM</span>
          <div>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={17} /></a>
            <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email"><Mail size={17} /></a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
          </div>
          <span>DESIGNED & DEVELOPED BY <a href="https://zairo.co.za" target="_blank" rel="noreferrer">ZAIRO DIGITAL</a></span>
        </div>
      </footer>

      {galleryOpen && (
        <div className="launch-gallery-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setGalleryOpen(false); }}>
          <section className="launch-gallery-modal" role="dialog" aria-modal="true" aria-label="Jorts Anniversary Edition image gallery">
            <button className="launch-gallery-close" type="button" onClick={() => setGalleryOpen(false)} aria-label="Close gallery"><X size={22} /></button>
            <div className="launch-gallery-stage">
              <button type="button" onClick={previousImage} aria-label="Previous image"><ChevronLeft size={26} /></button>
              <img src={jortsGallery[activeImage]} alt={`JORTS Anniversary Edition — image ${activeImage + 1}`} />
              <button type="button" onClick={nextImage} aria-label="Next image"><ChevronRight size={26} /></button>
            </div>
            <div className="launch-gallery-meta"><span>JORTS / ANNIVERSARY EDITION</span><strong>{String(activeImage + 1).padStart(2, '0')} <i>/</i> 10</strong></div>
            <div className="launch-gallery-thumbs">
              {jortsGallery.map((image, index) => <button type="button" key={image} className={activeImage === index ? 'is-active' : ''} onClick={() => setActiveImage(index)} aria-label={`Show image ${index + 1}`}><img src={image} alt="" /></button>)}
            </div>
          </section>
        </div>
      )}
      <ProjectDenimAssistant />
    </div>
  );
}
