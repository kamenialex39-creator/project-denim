
import {
  MessageCircle,
  Mail,
  Instagram,
  ArrowUpRight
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

const products = [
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

                <div className="product-image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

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

      <ProjectDenimAssistant />

    </div>
  );
}
