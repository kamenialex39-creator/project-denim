import { useEffect, useRef, useState } from 'react';
import {
  MessageCircle, Bot, X, Send, Sparkles, ChevronDown, RotateCcw,
  ArrowUpRight
} from 'lucide-react';


const WHATSAPP_NUMBER = '27681218325';

const products = [
  {
    id: 'jorts-camouflage-edition',
    name: 'JORTS — CAMOUFLAGE EDITION',
    image: '/images/jorts/jorts-01.png',
    type: 'Jorts',
    price: 1200,
    description: 'Black denim jorts with camouflage pocket detailing.'
  },
  {
    id: 'jorts-full-black-edition',
    name: 'JORTS — FULL BLACK EDITION',
    image: '/images/jorts/jorts-07.png',
    type: 'Jorts',
    price: 900,
    description: 'A clean, full-black denim jorts edition.'
  }
];

const quickReplies = [
  'Show me the camouflage edition',
  'I prefer the full black edition',
  'Compare both editions',
  'What sizes are available?'
];

const productWhatsApp = (product) => {
  const message = `Hello ProjectDenim, I'm interested in the ${product.name} (R${product.price.toLocaleString('en-ZA')}). Please share more information.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

function ProjectDenimAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'assistant',
      text: "Welcome to ProjectDenim. You're viewing our JORTS Anniversary Edition. Are you drawn to the Camouflage Edition or the Full Black Edition?"
    }
  ]);
  const [recommended, setRecommended] = useState([]);
  const [typing, setTyping] = useState(false);
  const [apiError, setApiError] = useState('');
  const endRef = useRef(null);
  const openedRef = useRef(false);

  useEffect(() => {
    if (sessionStorage.getItem('pd-ai-prompted') === 'yes') return undefined;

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
  }, [messages, typing, recommended, apiError]);

  const respondTo = async (rawText) => {
    const text = rawText.trim();
    if (!text || typing) return;

    const nextMessages = [...messages, {
      id: Date.now(),
      from: 'visitor',
      text
    }];

    setMessages(nextMessages);
    setInput('');
    setTyping(true);
    setApiError('');
    setRecommended([]);

    try {
      const response = await fetch('/api/style-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((message) => ({
            role: message.from === 'visitor' ? 'user' : 'assistant',
            content: message.text
          }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'The style assistant is temporarily unavailable.');
      }

      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          from: 'assistant',
          text: data.reply
        }
      ]);

      const suggested = Array.isArray(data.productIds)
        ? products.filter((product) => data.productIds.includes(product.id))
        : [];
      setRecommended(suggested);
    } catch (error) {
      setApiError(
        error.message === 'Failed to fetch'
          ? 'I could not reach the style assistant. Please try again in a moment.'
          : error.message
      );
    } finally {
      setTyping(false);
    }
  };

  const resetChat = () => {
    setMessages([{
      id: Date.now(),
      from: 'assistant',
      text: "Welcome to ProjectDenim. You're viewing our JORTS Anniversary Edition. Are you drawn to the Camouflage Edition or the Full Black Edition?"
    }]);
    setRecommended([]);
    setApiError('');
    setInput('');
    setTyping(false);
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
                <small><i /> AI STYLE ASSISTANT</small>
              </span>
            </div>
            <div className="pd-ai-actions">
              <button onClick={resetChat} aria-label="Restart conversation" title="Restart"><RotateCcw size={15} /></button>
              <button onClick={() => setIsOpen(false)} aria-label="Minimise assistant" title="Minimise"><ChevronDown size={19} /></button>
              <button onClick={() => setIsOpen(false)} aria-label="Close assistant" title="Close"><X size={18} /></button>
            </div>
          </header>

          <div className="pd-ai-welcome">
            <span><Sparkles size={13} /> ANNIVERSARY EDITION · NEW DROP</span>
            <p>Find your JORTS edition.</p>
          </div>

          <div className="pd-ai-messages" aria-live="polite">
            {messages.map((message) => (
              <div className={`pd-ai-message ${message.from}`} key={message.id}>
                {message.from === 'assistant' && <span className="pd-ai-message-avatar"><Bot size={14} /></span>}
                <p>{message.text}</p>
              </div>
            ))}

            {typing && (
              <div className="pd-ai-message assistant">
                <span className="pd-ai-message-avatar"><Bot size={14} /></span>
                <p className="pd-ai-typing"><i /><i /><i /></p>
              </div>
            )}

            {apiError && (
              <div className="pd-ai-error" role="alert">
                {apiError}
              </div>
            )}

            {recommended.length > 0 && (
              <div className="pd-ai-recommendations">
                <span className="pd-ai-recommendation-title">A FEW PIECES TO EXPLORE</span>
                {recommended.map((product) => (
                  <a className="pd-ai-product" href={productWhatsApp(product)} target="_blank" rel="noreferrer" key={product.id}>
                    <img src={product.image} alt={product.name} />
                    <span>
                      <strong>{product.name}</strong>
                      <small>R{product.price.toLocaleString('en-ZA')} · ASK ABOUT THIS PIECE <ArrowUpRight size={12} /></small>
                    </span>
                  </a>
                ))}
              </div>
            )}

            {messages.length === 1 && (
              <div className="pd-ai-quick-replies">
                {quickReplies.map((reply) => (
                  <button key={reply} onClick={() => respondTo(reply)} disabled={typing}>{reply}</button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="pd-ai-input-row" onSubmit={(event) => { event.preventDefault(); respondTo(input); }}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about the JORTS editions..."
              aria-label="Message the style assistant"
              disabled={typing}
              maxLength={1000}
            />
            <button type="submit" disabled={!input.trim() || typing} aria-label="Send message"><Send size={17} /></button>
          </form>
          <div className="pd-ai-footer">A DIGITAL STYLE GUIDE · PROJECTDENIM</div>
        </section>
      )}
    </>
  );
}

export default ProjectDenimAssistant;
