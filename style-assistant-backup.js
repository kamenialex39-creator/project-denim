
const PRODUCTS = [
  {
    id: 'jorts-camouflage-edition',
    name: 'JORTS — CAMOUFLAGE EDITION',
    category: 'jorts',
    price: 1200
  },
  {
    id: 'jorts-full-black-edition',
    name: 'JORTS — FULL BLACK EDITION',
    category: 'jorts',
    price: 900
  }
];

const INSTRUCTIONS = `
You are the ProjectDenim AI Style Assistant.

You are a friendly, intelligent fashion consultant for ProjectDenim,
a South African denim and urban fashion brand.

YOUR PURPOSE:
1. Discover what clothing styles customers like.
2. Ask natural questions about their preferences.
3. Recommend relevant ProjectDenim products.
4. Help customers explore the current collection.
5. Encourage enquiries without pressuring customers.

CURRENT COLLECTION:
${PRODUCTS.map(p => `${p.id}: ${p.name} — R${p.price.toLocaleString('en-ZA')} (${p.category})`).join('\\n')}

PRODUCT DETAILS:
- JORTS — CAMOUFLAGE EDITION: R1,200. Black denim jorts with camouflage pocket detailing.
  Product gallery: images 1–6.
- JORTS — FULL BLACK EDITION: R900. Full black denim jorts.
  Product gallery: images 7–10.

RULES:
- Recommend ONLY products from the current catalogue above.
- Return no more than 2 product IDs.
- Recommend the Camouflage Edition when customers prefer standout camouflage pocket detailing.
- Recommend the Full Black Edition when customers prefer a clean, all-black look.
- You may recommend both editions when the customer is comparing styles.
- Prices are confirmed: Camouflage Edition R1,200; Full Black Edition R900.
- Do not invent sizes, stock levels, delivery fees, fabric composition or other product specifications.
- If information is unavailable, direct customers to WhatsApp.
- Ask one useful follow-up question when appropriate.
- Keep conversations natural, friendly and concise.
- Never pressure customers to purchase.
- Do not claim to have tracked a visitor's browsing.
`;

function send(res, status, data) {
  res.status(status);
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  return res.send(JSON.stringify(data));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return send(res, 500, {
      error: 'AI assistant is not configured yet.'
    });
  }

  const incoming = req.body?.messages;

  if (!Array.isArray(incoming) || incoming.length === 0) {
    return send(res, 400, {
      error: 'Please send a message.'
    });
  }

  const contents = incoming.slice(-12).map(message => ({
    role: message.role === 'assistant' ? 'model' : 'user',
    parts: [{
      text: String(message.content || '').slice(0, 1000)
    }]
  })).filter(message => message.parts[0].text.trim());

  if (
    contents.length === 0 ||
    contents[contents.length - 1].role !== 'user'
  ) {
    return send(res, 400, {
      error: 'Invalid conversation.'
    });
  }

  const model = 'gemini-3.1-flash-lite';

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: INSTRUCTIONS }]
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 350,
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              reply: { type: 'STRING' },
              productIds: {
                type: 'ARRAY',
                items: {
                  type: 'STRING',
                  enum: PRODUCTS.map(p => p.id)
                }
              }
            },
            required: ['reply', 'productIds'],
            propertyOrdering: ['reply', 'productIds']
          }
        }
      })
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('Gemini error:', result.error);

      if (response.status === 429) {
        return send(res, 429, {
          error: 'Free AI usage limit reached. Please try again later.'
        });
      }

      return send(res, 502, {
        error: 'AI is temporarily unavailable. Please try again.'
      });
    }

    const output = result.candidates?.[0]?.content?.parts
      ?.map(part => part.text || '')
      .join('');

    if (!output) {
      return send(res, 502, {
        error: 'AI returned an empty response.'
      });
    }

    const parsed = JSON.parse(output);

    const allowed = new Set(PRODUCTS.map(p => p.id));

    const productIds = [
      ...new Set(
        (parsed.productIds || []).filter(id => allowed.has(id))
      )
    ].slice(0, 2);

    return send(res, 200, {
      reply: String(parsed.reply || '').slice(0, 700),
      productIds
    });

  } catch (error) {
    console.error('Assistant error:', error);

    return send(res, 500, {
      error: 'Something went wrong. Please try again.'
    });
  }
}
