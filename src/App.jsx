import { useRef, useState } from 'react';
import {
  MessageCircle,
  Mail,
  Instagram,
  ArrowUpRight
} from 'lucide-react';
import ProjectDenimAssistant from './ProjectDenimAssistant.jsx';

const WHATSAPP_NUMBER = '27681218325';
const CONTACT_EMAIL = 'simangalisobnd@gmail.com';
const INSTAGRAM_URL = 'https://www.instagram.com/exclusiverarepieces/';

const imagePath = (number, extension) =>
  `/images/jorts/jorts-${String(number).padStart(2, '0')}.${extension}`;

const products = [
  {
    id: 'jorts-anniversary-edition',
    name: 'projectDENIM JORTS ANNIVERSARY EDITION',
    price: 'R1200',
    images: [1, 2, 3, 4, 5, 6].map((n) =>
      imagePath(n, n <= 3 ? 'png' : 'jpg')
    )
  },
  {
    id: 'jorts-classic',
    name: 'projectDENIM JORTS CLASSIC',
    price: 'R900',
    images: [7, 8, 9, 10].map((n) =>
      imagePath(n, n <= 8 ? 'png' : 'jpg')
    )
  }
];

const productWhatsApp = (product) => {
  const message = `Hello ProjectDenim, I'm interested in ${product.name} (${product.price}). Please share size availability and ordering details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export default function App() {
  const [activeImages, setActiveImages] = useState({
    'jorts-anniversary-edition': 0,
    'jorts-classic': 0
  });
  const touchStartX = useRef({});

  const changeImage = (product, direction) => {
    setActiveImages((current) => {
      const index = current[product.id] ?? 0;
      return {
        ...current,
        [product.id]: (index + direction + product.images.length) % product.images.length
      };
    });
  };

  return (
    <div className="site-shell">
      <header className="header">
        <a href="#home" className="logo" aria-label="ProjectDenim home">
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
            {products.map((product) => {
              const activeIndex = activeImages[product.id] ?? 0;
              return (
                <article className="product-card" key={product.id}>
                  <div
                    className="product-image-wrap product-slider"
                    onTouchStart={(event) => {
                      touchStartX.current[product.id] = event.changedTouches[0].clientX;
                    }}
                    onTouchEnd={(event) => {
                      const startX = touchStartX.current[product.id];
                      const endX = event.changedTouches[0].clientX;
                      const distance = endX - startX;
                      if (Number.isFinite(startX) && Math.abs(distance) > 45) {
                        changeImage(product, distance < 0 ? 1 : -1);
                      }
                      delete touchStartX.current[product.id];
                    }}
                  >
                    <img
                      key={product.images[activeIndex]}
                      src={product.images[activeIndex]}
                      alt={`${product.name} — image ${activeIndex + 1}`}
                      loading="eager"
                      onError={(event) => {
                        event.currentTarget.alt = `Image unavailable: ${product.images[activeIndex]}`;
                      }}
                    />
                  </div>
                  <div className="product-slider-dots" role="group" aria-label={`${product.name} image navigation`}>
                    {product.images.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        className={`product-slider-dot${activeIndex === index ? ' active' : ''}`}
                        onClick={() => setActiveImages((current) => ({ ...current, [product.id]: index }))}
                        aria-label={`Show image ${index + 1} of ${product.images.length}`}
                        aria-pressed={activeIndex === index}
                      />
                    ))}
                  </div>

                  <div className="product-info">
                    <h3>{product.name} {product.price}</h3>
                  </div>

                  <a className="product-enquire" href={productWhatsApp(product)} target="_blank" rel="noreferrer">
                    ENQUIRE ON WHATSAPP <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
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

      <ProjectDenimAssistant />
    </div>
  );
}
