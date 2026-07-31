# English Academy — Agente Cotizador Oficial (Grupo 7)

Landing Page oficial y sistema de cotización inteligente impulsado por **n8n Cloud**, **NVIDIA NIM AI** y desplegado en **Vercel**.

## 📌 Características Principales

- **Modal Cotizador Interactivo**: Formulario flotante con diseño Glassmorphic.
- **Respuesta en Tiempo Real (Typewriter)**: Visualización dinámica de la cotización generada por la IA.
- **Puente Serverless (`/api/quote`)**: Integrado directamente en Vercel para conectar con n8n Cloud sin problemas de CORS.
- **Lista Oficial de Precios**:
  - Traducción Legal: $25 USD / página
  - Traducción General: $15 USD / página
  - Clases Presenciales: $20 USD / hora
  - Clases En Línea: $12 USD / hora
  - Taller Intensivo de Negocios: $150 USD / persona (8 hrs)
- **Integración con Bot de Telegram**: Enlace directo a `@n8ntest2026bot`.

---

## 🛠️ Estructura del Proyecto

```
EnglishAcademy/
├── index.html              # Layout HTML5 y marcado del Modal Cotizador
├── css/
│   └── style.css           # Sistema de diseño, tokens, modal y animaciones
├── js/
│   ├── main.js             # Efectos de UI, scroll reveal y navegación
│   ├── modal.js            # Controlador del modal (apertura, cierre, teclas)
│   └── api.js              # Manejo del POST y animación typewriter
├── api/
│   └── quote.js            # Vercel Serverless Function Bridge hacia n8n Cloud
├── statics/                # Recursos de imagen
├── vercel.json             # Configuración de despliegue Vercel
└── README.md               # Documentación oficial
```

---

## 🚀 Despliegue en Vercel

1. Sube este repositorio a **GitHub**.
2. Entra a [Vercel](https://vercel.com) e importa tu repositorio `EnglishAcademy`.
3. *(Opcional)* En **Environment Variables**, añade:
   - `N8N_WEBHOOK_URL`: La URL de tu webhook en n8n Cloud.
4. Haz clic en **Deploy**.

---

## 👥 Integrantes y Tareas — Grupo 7

- **Jorge Salinas**: Flow B (n8n Bot Telegram)
- **Allan García**: Prompt + Landing Design
- **[Integrante 3]**: Flow A (n8n Webhook / Form Processing)
- **[Integrante 4]**: Documentación y pruebas