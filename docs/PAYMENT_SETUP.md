# Pagos: estado y arquitectura
**Estado actual: NO hay pagos reales.** El botón abre un formulario validado; mientras `checkout.endpoint` sea `[REEMPLAZAR…]` solo muestra que falta configuración. Nunca simula un pago.

## Pasarelas a evaluar (verifica disponibilidad en México/USD en cada panel)
Stripe Checkout, Mercado Pago, PayPal, Lemon Squeezy / Paddle (revendedores). Confirma comisiones, soporte de USD, métodos locales (OXXO/SPEI) y requisitos fiscales.

## Arquitectura mínima
1. Front: `payments.js` hace `POST {plan,name,email,lang}` a tu endpoint.
2. Backend (función serverless: Vercel/Netlify/Cloudflare Workers): crea la sesión de pago con la clave **secreta** (variable de entorno, nunca en el front) y devuelve `{url}` https. Los precios deben fijarse **en el servidor**, no confiar en el cliente.
3. Webhook del proveedor (con verificación de firma) → marca el pedido `paid` / `failed` / `refunded`, guarda `plan`, correo, estado, id de operación (estados en `confirmation.statuses`) y envía el correo de confirmación.
4. Redirecciones del proveedor: éxito → `/pages/exito.html`, cancelado → `/pages/cancelado.html`. Estas páginas **no prueban** el pago; la confirmación real es el webhook.
5. Límites de lanzamiento (primeros 40/50) y referidos: cuéntalos en el backend con base de datos; no en el navegador.

## Qué debes proporcionar
Cuenta de pasarela verificada · claves (en variables de entorno) · URL del endpoint · plantilla de correo y servicio de envío · URL del sitio.
