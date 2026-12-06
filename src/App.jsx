import { useEffect, useRef, useState } from 'react';
import {
  MessageCircle, Mail, Instagram, ArrowUpRight, Bot, X, Send,
  Sparkles, ChevronDown, RotateCcw
} from 'lucide-react';

import monarch from './assets/product-1.webp';
import form01 from './assets/product-2.webp';
import projectGilet from './assets/product-3.webp';
import fieldwork from './assets/product-4.webp';
import miniBag from './assets/product-5.webp';
import hoboBag from './assets/product-6.webp';

const WHATSAPP_NUMBER = '27681218325';
const CONTACT_EMAIL = 'simangalisobnd@gmail.com';
const INSTAGRAM_URL = 'https://www.instagram.com/';

const products = [
  { id: 'monarch-gilet', name: 'MONARCH GILET', image: monarch, type: 'gilet' },
  { id: 'form-01-jacket', name: 'FORM 01 JACKET', image: form01, type: 'jacket' },
  { id: 'project-gilet', name: 'PROJECT GILET', image: projectGilet, type: 'gilet' },
  { id: 'fieldwork-01-jacket', name: 'FIELDWORK 01 JACKET', image: fieldwork, type: 'jacket' },
  { id: 'project-mini-bag', name: 'PROJECT MINI BAG', image: miniBag, type: 'bag' },
  { id: 'project-hobo-bag', name: 'PROJECT HOBO BAG', image: hoboBag, type: 'bag' }
];

const productWhatsApp = (product) => {
  const message = `Hello ProjectDenim, I'm interested in the ${product.name}. Please share more information.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const quickReplies = ['Denim jackets', 'Gilets', 'Bags', 'Just exploring'];

function ProjectDenimAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'assistant',
      text: "Hey, welcome to ProjectDenim. Have you spotted a piece or style that caught your eye?"
    }
  ]);
  const [recommended, setRecommended] = useState([]);
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  const openedRef = useRef(false);

  useEffect(() => {
    if (sessionStorage.getItem('pd-ai-prompted') === 'yes') {
      return undefined;
    }

    let timer;
    let fallback;
    const prompt = () => {
      if (openedRef.current) return;
      openedRef.current = true;
      setIsOpen(true);
      sessionStorage.setItem('pd-ai-prompted', 'yes');
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(fallback);
    };
    const onScroll = () => {
      if (window.scrollY > 140) {
        timer = window.setTimeout(prompt, 6500);
        window.removeEventListener('scroll', onScroll);
      }
    };

    fallback = window.setTimeout(prompt, 38000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(fallback);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing, recommended]);

  const addMessage = (from, text) => {
    setMessages((current) => [...current, { id: Date.now() + Math.random(), from, text }]);
  };

  const findProducts = (text) => {
    const value = text.toLowerCase();
    if (/(bag|hobo|mini)/.test(value)) return products.filter((p) => p.type === 'bag');
    if (/(gilet|vest|sleeveless)/.test(value)) return products.filter((p) => p.type === 'gilet');
    if (/(jacket|coat|outerwear)/.test(value)) return products.filter((p) => p.type === 'jacket');
    if (/(denim|clothes|clothing|piece|design|style)/.test(value)) return products.slice(0, 4);
    return [];
  };

  const respondTo = (rawText) => {
    const text = rawText.trim();
    if (!text) return;
    addMessage('visitor', text);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      const matches = findProducts(text);
      if (matches.length) {
        setRecommended(matches);
        addMessage(
          'assistant',
          `Good eye. Based on what you've mentioned, these ProjectDenim pieces may be your kind of thing. Tap a piece to enquire directly.`
        );
      } else if (/(price|cost|how much)/i.test(text)) {
        addMessage('assistant', "I can help you enquire about pricing. Which piece are you interested in? Choose a product below or tell me its name.");
        setRecommended(products);
      } else if (/(size|sizing|fit|small|medium|large)/i.test(text)) {
        addMessage('assistant', "Fit matters. Which piece are you looking at? I can help you send a sizing enquiry to the ProjectDenim team.");
        setRecommended(products);
      } else if (/(shipping|delivery|deliver|location)/i.test(text)) {
        addMessage('assistant', "For delivery details and availability, I can connect you with the ProjectDenim team on WhatsApp. Is there a particular piece you'd like to ask about?");
      } else if (/(human|person|team|whatsapp|contact)/i.test(text)) {
        addMessage('assistant', "Of course. The ProjectDenim team can help personally. Use the contact option below to start a WhatsApp conversation.");
      } else if (/(no|just looking|just browsing|explor)/i.test(text)) {
        addMessage('assistant', "No pressure at all. Take your time exploring. If a design catches your eye, I'm here to help you find it.");
      } else {
        addMessage('assistant', "Tell me a little more about the look you're after — are you drawn to jackets, gilets, or denim bags? I can point you towards pieces from the current collection.");
      }
      setTyping(false);
    }, 650);
  };

  const handleQuickReply = (reply) => respondTo(reply);

  const resetChat = () => {
    setMessages([{
      id: Date.now(),
      from: 'assistant',
      text: "Hey, welcome to ProjectDenim. Have you spotted a piece or style that caught your eye?"
    }]);
    setRecommended([]);
  };

  return (
    <>
      {!isOpen && (
        <button className="pd-ai-launcher" onClick={() => setIsOpen(true)} aria-label="Open ProjectDenim style assistant">
          <span className="pd-ai-launcher-pulse" />
          <MessageCircle size={21} />
          <span className="pd-ai-launcher-label">STYLE ASSISTANT</span>
        </button>
      )}

      {isOpen && (
        <section className="pd-ai-panel" aria-label="ProjectDenim AI style assistant">
          <header className="pd-ai-header">
            <div className="pd-ai-brand">
              <span className="pd-ai-avatar"><Bot size={19} /></span>
              <span>
                <strong>PROJECTDENIM</strong>
                <small><i /> STYLE ASSISTANT</small>
              </span>
            </div>
            <div className="pd-ai-actions">
              <button onClick={resetChat} aria-label="Restart conversation" title="Restart"><RotateCcw size={15} /></button>
              <button onClick={() => setIsOpen(false)} aria-label="Minimise assistant" title="Minimise"><ChevronDown size={19} /></button>
              <button onClick={() => setIsOpen(false)} aria-label="Close assistant" title="Close"><X size={18} /></button>
            </div>
          </header>

          <div className="pd-ai-welcome">
            <span><Sparkles size={13} /> PERSONAL STYLE DISCOVERY</span>
            <p>Find the piece that feels like you.</p>
          </div>

          <div className="pd-ai-messages" aria-live="polite">
            {messages.map((message) => (
              <div className={`pd-ai-message ${message.from}`} key={message.id}>
                {message.from === 'assistant' && <span className="pd-ai-message-avatar"><Bot size={14} /></span>}
                <p>{message.text}</p>
              </div>
            ))}
            {typing && <div className="pd-ai-message assistant"><span className="pd-ai-message-avatar"><Bot size={14} /></span><p className="pd-ai-typing"><i /><i /><i /></p></div>}

            {recommended.length > 0 && (
              <div className="pd-ai-recommendations">
                <span className="pd-ai-recommendation-title">A FEW PIECES TO EXPLORE</span>
                {recommended.map((product) => (
                  <a className="pd-ai-product" href={productWhatsApp(product)} target="_blank" rel="noreferrer" key={product.id}>
                    <img src={product.image} alt={product.name} />
                    <span><strong>{product.name}</strong><small>ASK ABOUT THIS PIECE <ArrowUpRight size={12} /></small></span>
                  </a>
                ))}
              </div>
            )}

            {messages.length === 1 && (
              <div className="pd-ai-quick-replies">
                {quickReplies.map((reply) => <button key={reply} onClick={() => handleQuickReply(reply)}>{reply}</button>)}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="pd-ai-input-row" onSubmit={(event) => { event.preventDefault(); respondTo(input); }}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Tell me what caught your eye..." aria-label="Message the style assistant" />
            <button type="submit" disabled={!input.trim()} aria-label="Send message"><Send size={17} /></button>
          </form>
          <div className="pd-ai-footer">A DIGITAL STYLE GUIDE · PROJECTDENIM</div>
        </section>
      )}
    </>
  );
}

export default function App() {
  return (
    <div className="site-shell">
      <header className="header">
        <a href="#home" className="logo">
          PROJECT<span style={{ color: '#ffffff' }}>DENIM</span>
        </a>

        <div className="header-contact">
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" aria-label="WhatsApp ProjectDenim"><MessageCircle size={19} /></a>
          <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email ProjectDenim"><Mail size={19} /></a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="ProjectDenim Instagram"><Instagram size={19} /></a>
        </div>
      </header>

      <main id="home">
        <section className="products-section" id="collection">
          <div className="section-heading">
            <div><h2>OUR PRODUCTS</h2></div>
            <span className="product-count">{products.length.toString().padStart(2, '0')} PRODUCTS</span>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
                <div className="product-info"><h3>{product.name}</h3></div>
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
          <a href="#home" className="logo footer-logo">PROJECT<span style={{ color: '#ffffff' }}>DENIM</span></a>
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
