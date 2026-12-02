# Guía de contenido · Kivoplix
Todo se edita en `js/configuration.js`. Los textos bilingües usan `{es:'', en:''}`.
Busca `[REEMPLAZAR` / `[REPLACE` para ver pendientes (se muestran con subrayado punteado en la web).

| Qué cambiar | Dónde (en configuration.js) |
|---|---|
| Textos de secciones, botones, formularios | `ui.es` / `ui.en` |
| Precios, límite de lanzamiento, beneficios | `plans` |
| Fecha de inicio y cuenta regresiva | `start` (ISO con zona, ej. `2026-12-05T11:00:00-06:00`) |
| Fechas de sesiones | `sessions[].date` (y `ui.*.cdLabel`/`ctaP` si cambia el texto fijo) |
| Horario / zona | `time`, `timezoneLabel` |
| Temarios de pilares | `pillars[].topics` |
| Objetivo y temario por sesión | `sessions[].objective`, `sessions[].syllabus` |
| Promociones | `promos` |
| Preguntas frecuentes | `faq` (formato `'es|en'`) |
| Redes, WhatsApp | `social` (si sigue `[REEMPLAZAR…]`, el icono queda desactivado, sin enlace falso) |
| Correo | `brand.email` |
| Plataforma de videoconferencia | `meeting.platform` |
| Fundador | `brand.founder`, `brand.founderRole` |
| Logo | Sube `assets/images/logo.png` y pon `brand.logoImage:'assets/images/logo.png'` |
| Favicon / imagen al compartir | `assets/images/favicon.svg`, `assets/images/og.png` (1200×630) |
| Títulos de páginas legales y secciones | `legal` |
| Texto legal definitivo | Sustituye los `[REEMPLAZAR: TEXTO LEGAL REVISADO]` en `js/main.js` (función `legal`) o, mejor, añade un campo `body` por sección en `legal` y úsalo allí. Requiere revisión de un abogado. |
| Iconos | `ico` (SVG) en `js/main.js` |
| Pasarela de pago | `checkout` + `docs/PAYMENT_SETUP.md` |
