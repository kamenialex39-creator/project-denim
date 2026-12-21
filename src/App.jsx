import { useRef, useState } from 'react';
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
const CONTACT_EMAIL = 'denim7405d@gmail.com';
const INSTAGRAM_URL = 'https://www.instagram.com/exclusiverarepieces/';

const imagePath = (number, extension) =>
  `/images/jorts/jorts-${String(number).padStart(2, '0')}.${extension}`;

const products = [
  {
    id: 'jorts-anniversary',
    name: 'projectDENIM JORTS ANNIVERSARY EDITION',
    price: 'R1200',
    cover: imagePath(1, 'png'),
    images: [1, 2, 3, 4, 6, 9].map((n) =>
      imagePath(n, [1, 2, 3].includes(n) ? 'png' : 'jpg')
    )
  },
  {
    id: 'jorts-classic',
    name: 'projectDENIM JORTS CLASSIC',
    price: 'R900',
    cover: imagePath(7, 'png'),
    images: [7, 8, 10, 5].map((n) =>
      imagePath(n, [7, 8].includes(n) ? 'png' : 'jpg')
    )
  }
];

const productWhatsApp = (product) => {
  const message = `Hello ProjectDenim, I'm interested in the ${product.name} (${product.price}). Please share size availability and ordering details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

function ProductCard({ product }) {
  const [activeImage, setActiveImage] = useState(0);
  const touchStartX = useRef(0);

  const previous = () => {
    setActiveImage((current) => (current - 1 + product.images.length) % product.images.length);
  };
  const next = () => {
    setActiveImage((current) => (current + 1) % product.images.length);
  };
  const onTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) > 40) distance < 0 ? next() : previous();
  };

  return (
    <article className="product-card" key={product.id}>
      <div
        className="product-image-wrap product-carousel"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-label={`${product.name} image carousel`}
      >
        <img
          key={product.images[activeImage]}
          src={product.images[activeImage]}
          alt={`${product.name}, image ${activeImage + 1} of ${product.images.length}`}
          loading="eager"
          draggable="false"
        />
        <button className="floating-arrow previous" type="button" onClick={previous} aria-label={`Previous ${product.name} image`}>
          <ChevronLeft size={31} strokeWidth={2.1} />
        </button>
        <button className="floating-arrow next" type="button" onClick={next} aria-label={`Next ${product.name} image`}>
          <ChevronRight size={31} strokeWidth={2.1} />
        </button>
      </div>

      <div className="carousel-dots" role="group" aria-label={`${product.name} image selection`}>
        {product.images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`carousel-dot${activeImage === index ? ' active' : ''}`}
            onClick={() => setActiveImage(index)}
            aria-label={`Show image ${index + 1} of ${product.images.length}`}
            aria-current={activeImage === index ? 'true' : undefined}
          />
        ))}
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-price" style={{ marginTop: '12px', fontSize: '15px', fontWeight: 500, letterSpacing: '0.2px', color: '#ffffff' }}>
          {product.price}
        </p>
      </div>

      <a className="product-enquire" href={productWhatsApp(product)} target="_blank" rel="noreferrer">
        ENQUIRE ON WHATSAPP <ArrowUpRight size={16} />
      </a>
    </article>
  );
}

export default function App() {
  return (
    <div className="site-shell">
      <header className="header">
        <a href="#home" className="logo" aria-label="ProjectDenim home">
          <img src="/projectdenim-logo.png" alt="ProjectDENIM AYCW" style={{ display: 'block', width: '190px', height: 'auto' }} />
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
            {products.map((product) => <ProductCard product={product} key={product.id} />)}
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div>
          <a href="#home" className="logo footer-logo">
            <img src="/projectdenim-logo.png" alt="ProjectDENIM AYCW" style={{ display: 'block', width: '155px', height: 'auto' }} />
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

      <ProjectDenimAssistant />
    </div>
  );
}
