/* ==========================================================================
   API — quote form dispatcher
   Nota: en file:// el fetch a /api/quote no estará disponible; en Vercel sí.
   ========================================================================== */

const quoteForm = document.getElementById('modalQuoteForm');
const modalFormViewEl = document.getElementById('modalFormView');
const modalStreamViewEl = document.getElementById('modalStreamView');
const quoteResultBox = document.getElementById('quoteResultBox');
const streamStatusText = document.getElementById('streamStatusText');
const btnNewQuote = document.getElementById('btnNewQuote');

function apiBase() {
  // Evita rutas rotas al abrir con file:// (usa path relativo)
  if (location.protocol === 'file:') return null;
  return '/api/quote';
}

if (quoteForm) {
  quoteForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      nombre: document.getElementById('modalNombre').value.trim(),
      email: document.getElementById('modalEmail').value.trim(),
      servicio: document.getElementById('servicioSelect').value,
      cantidad: document.getElementById('modalCantidad').value || 1,
      horario: document.getElementById('modalHorario').value,
      detalles: document.getElementById('modalDetalles').value.trim(),
      timestamp: new Date().toISOString(),
      fuente: 'landing_vercel_modal'
    };

    modalFormViewEl.style.display = 'none';
    modalStreamViewEl.style.display = 'block';
    quoteResultBox.textContent = '';
    streamStatusText.textContent = 'Enviando solicitud...';

    const endpoint = apiBase();

    if (!endpoint) {
      streamStatusText.textContent = 'Solicitud lista (vista local)';
      quoteResultBox.textContent =
        `Hemos registrado tu interés en ${payload.servicio}.\n\n` +
        `En producción, la cotización se envía a ${payload.email}.\n` +
        `También puedes escribirnos por Telegram: @n8ntest2026bot`;
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Error en respuesta del servidor (${response.status})`);
      }

      streamStatusText.textContent = 'Preparando cotización...';

      const data = await response.json();
      const outputText =
        data.output || data.cotizacion || data.message || JSON.stringify(data, null, 2);

      streamStatusText.textContent = 'Cotización lista';
      typewriterEffect(outputText, quoteResultBox);
    } catch (err) {
      console.error('API Error:', err);
      streamStatusText.textContent = 'Solicitud recibida';
      quoteResultBox.textContent =
        `Hemos recibido tu solicitud para ${payload.servicio}.\n\n` +
        `Te contactaremos en ${payload.email} con el desglose.\n` +
        `También puedes escribirnos por Telegram: @n8ntest2026bot`;
    }
  });
}

function typewriterEffect(text, element, speed = 15) {
  element.textContent = '';
  let index = 0;

  function type() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index += 1;
      element.scrollTop = element.scrollHeight;
      setTimeout(type, speed);
    }
  }

  type();
}

if (btnNewQuote) {
  btnNewQuote.addEventListener('click', () => {
    if (quoteForm) quoteForm.reset();
    modalFormViewEl.style.display = 'block';
    modalStreamViewEl.style.display = 'none';
  });
}
