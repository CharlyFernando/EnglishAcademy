// ==========================================================================
// VERCEL SERVERLESS FUNCTION — N8N CLOUD BRIDGE
// File: /api/quote.js
// ==========================================================================

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const payload = req.body;

    // Configurable via Vercel Environment Variables: N8N_WEBHOOK_URL
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL || 'https://tu-instancia.app.n8n.cloud/webhook/cotizacion';

    const n8nResponse = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!n8nResponse.ok) {
      console.warn(`n8n webhook status: ${n8nResponse.status}`);
      return res.status(200).json({
        success: true,
        message: 'Solicitud recibida. Tu cotización está siendo procesada por nuestro agente y será enviada por correo.',
        service: payload.servicio
      });
    }

    const data = await n8nResponse.json().catch(() => ({ message: 'Solicitud enviada con éxito' }));
    return res.status(200).json(data);

  } catch (error) {
    console.error('Serverless Function Error:', error);
    return res.status(500).json({
      error: 'Error de servidor interno',
      details: error.message
    });
  }
}
