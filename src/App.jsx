import { useEffect, useState } from 'react';
import {
  MessageCircle,
  Mail,
  Instagram,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import ProjectDenimAssistant from './ProjectDenimAssistant.jsx';

const WHATSAPP_NUMBER = '27681218325';
const CONTACT_EMAIL = 'simangalisobnd@gmail.com';
const INSTAGRAM_URL = 'https://www.instagram.com/exclusiverarepieces/';

const imagePath = (number, extension) =>
  `/images/jorts/jorts-${String(number).padStart(2, '0')}.${extension}`;

const products = [
  {
    id: 'jorts-camouflage',
    name: 'JORTS — CAMOUFLAGE EDITION',
    price: 'R1,200',
    cover: imagePath(1, 'png'),
    images: [1, 2, 3, 4, 5, 6].map((n) =>
      imagePath(n, [1, 2, 3].includes(n) ? 'png' : 'jpg')
    )
  },
  {
    id: 'jorts-full-black',
    name: 'JORTS — FULL BLACK EDITION',
    price: 'R900',
    cover: imagePath(7, 'png'),
    images: [7, 8, 9, 10].map((n) =>
      imagePath(n, [7, 8].includes(n) ? 'png' : 'jpg')
    )
  }
];

const productWhatsApp = (product) => {
  const message = `Hello ProjectDenim, I'm interested in the ${product.name} (${product.price}). Please share size availability and ordering details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export default function App() {
  const [gallery, setGallery] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const openGallery = (product) => {
    setGallery(product);
    setActiveImage(0);
  };
  const closeGallery = () => setGallery(null);

  useEffect(() => {
    if (!gallery) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeGallery();
      if (event.key === 'ArrowRight') {
        setActiveImage((index) => (index + 1) % gallery.images.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveImage((index) =>
          (index - 1 + gallery.images.length) % gallery.images.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gallery]);

  return (
    <div className="site-shell">
      <header className="header">
        <a href="#home" className="logo">
          PROJECT<span style={{ color: '#ffffff' }}>DENIM</span>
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
            <span className="product-count">02 PRODUCTS</span>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <button
                  type="button"
                  className="product-image-wrap"
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    openGallery(product);
                  }}
                  onPointerUp={(event) => {
                    // Safari fallback: activate the gallery on pointer release.
                    if (event.pointerType === 'touch') openGallery(product);
                  }}
                  aria-label={`View ${product.name} gallery`}
                >
                  <img src={product.cover} alt={product.name} loading="eager" />
                  <span className="view-product">
                    VIEW {product.images.length} IMAGES <ArrowUpRight size={15} />
                  </span>
                </button>

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <strong className="product-price">{product.price}</strong>
                </div>

                <a className="product-enquire" href={productWhatsApp(product)} target="_blank" rel="noreferrer">
                  ENQUIRE ON WHATSAPP <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div>
          <a href="#home" className="logo footer-logo">
            PROJECT<span style={{ color: '#ffffff' }}>DENIM</span>
          </a>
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

      {gallery && (
        <div className="gallery-backdrop" role="dialog" aria-modal="true" aria-label={`${gallery.name} image gallery`} onClick={closeGallery}>
          <div className="gallery-panel" onClick={(event) => event.stopPropagation()}>
            <div className="gallery-heading">
              <div>
                <p className="eyebrow">PROJECTDENIM / ANNIVERSARY EDITION</p>
                <h2>{gallery.name} — {gallery.images.length} IMAGES</h2>
                <p className="product-price">{gallery.price}</p>
              </div>
              <button type="button" onClick={closeGallery} aria-label="Close gallery">×</button>
            </div>

            <div className="gallery-main">
              <button className="gallery-arrow" type="button" onClick={() => setActiveImage((i) => (i - 1 + gallery.images.length) % gallery.images.length)} aria-label="Previous image">
                <ChevronLeft />
              </button>
              <img src={gallery.images[activeImage]} alt={`${gallery.name} view ${activeImage + 1}`} />
              <button className="gallery-arrow" type="button" onClick={() => setActiveImage((i) => (i + 1) % gallery.images.length)} aria-label="Next image">
                <ChevronRight />
              </button>
            </div>

            <div className="gallery-thumbnails">
              {gallery.images.map((image, index) => (
                <button type="button" key={image} className={activeImage === index ? 'active' : ''} onClick={() => setActiveImage(index)} aria-label={`Show image ${index + 1}`}>
                  <img src={image} alt="" />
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
