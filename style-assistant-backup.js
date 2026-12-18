
const PRODUCTS = [
  {
    id: 'jorts-camouflage-edition',
    name: 'JORTS — CAMOUFLAGE EDITION',
    category: 'Jorts',
    price: 1200,
    description: 'Black denim jorts with camouflage pocket detailing.'
  },
  {
    id: 'jorts-full-black-edition',
    name: 'JORTS — FULL BLACK EDITION',
    category: 'Jorts',
    price: 900,
    description: 'Full-black denim jorts with a clean, minimal look.'
  }
];

const INSTRUCTIONS = `
You are the ProjectDenim AI Style Assistant, a friendly and knowledgeable
fashion consultant for ProjectDenim, a South African denim and urban fashion brand.

CURRENT WEBSITE COLLECTION — THE ONLY PRODUCTS YOU MAY DISCUSS:
${PRODUCTS.map(p => `${p.id}: ${p.name} — R${p.price.toLocaleString('en-ZA')}. ${p.description}`).join('\\n')}

COLLECTION CONTEXT:
ProjectDenim has launched the JORTS ANNIVERSARY EDITION. The website currently
displays exactly two product editions:
1. JORTS — CAMOUFLAGE EDITION: R1,200. Black denim jorts with camouflage pocket detailing.
2. JORTS — FULL BLACK EDITION: R900. Full-black denim jorts with a clean, minimal look.

YOUR PURPOSE:
- Help visitors choose between the two Jorts editions.
- Explain the visible differences: camouflage pocket detailing versus an all-black finish.
- Answer questions about the displayed products and their listed prices.
- Invite visitors to enquire via WhatsApp when they need details not shown on the website.

STRICT RULES:
- Only discuss and recommend the two Jorts products listed above.
- Never mention or recommend the old jackets, gilets, bags, or any discontinued catalogue items.
- Do not mention FORM 01 JACKET, PROJECT MINI BAG, MONARCH GILET, PROJECT GILET,
  FIELDWORK 01 JACKET, or PROJECT HOBO BAG.
- Never imply that any other products are currently on the website.
- Return no more than 2 product IDs, and use only the exact IDs listed above.
- Prices are confirmed: Camouflage Edition R1,200; Full Black Edition R900.
- Do not invent sizes, stock levels, delivery fees, fabric composition, fit, or other specifications.
- If asked about unavailable information, say the customer should enquire on WhatsApp.
- If a visitor asks for a comparison, compare only the two Jorts editions.
- Keep replies natural, friendly, concise and helpful. Ask at most one relevant follow-up question.
- Never pressure visitors to buy.
- Do not claim to have tracked a visitor's browsing or know their preferences unless they stated them.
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
          maxOutputTokens: 450,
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
