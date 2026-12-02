// Kivoplix — Hotmart Overlay Checkout
(() => {
  const K = window.KX;
  const T = () => K.ui[KXApp.lang];

  const isEmail = v =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  const isPhone = v =>
    /^\+?[0-9\s().-]{8,20}$/.test(v) &&
    v.replace(/\D/g, '').length >= 8 &&
    v.replace(/\D/g, '').length <= 15;

  // Códigos de oferta de Hotmart
  const HOTMART_OFFERS = {
    essential: 'drge7k0i',
    plus: 'cu9tcoca'
  };

  let dlg;
  let hotmartPromise;

  // Cargar la biblioteca oficial una sola vez
  function loadHotmart() {
    if (window.checkoutElements) return Promise.resolve();

    if (hotmartPromise) return hotmartPromise;

    hotmartPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');

      script.src =
        'https://checkout.hotmart.com/lib/hotmart-checkout-elements.js';

      script.onload = () => {
        if (window.checkoutElements) resolve();
        else reject(new Error('Hotmart Checkout no disponible'));
      };

      script.onerror = () => {
        hotmartPromise = null;
        reject(new Error('No se pudo cargar Hotmart'));
      };

      document.head.appendChild(script);
    });

    return hotmartPromise;
  }

  // Preparar la biblioteca antes de que el comprador la necesite
  loadHotmart().catch(() => {});

  function open(planId, lang) {
    const t = T();
    const offer = HOTMART_OFFERS[planId];

    if (!offer) {
      console.error('Oferta Hotmart no reconocida:', planId);
      return;
    }

    if (dlg) dlg.remove();

    dlg = document.createElement('dialog');

    dlg.innerHTML = `
      <button class="icon-btn x" type="button"
        aria-label="${t.close}" data-x>✕</button>

      <h3>${t.enroll}</h3>

      <div class="fld">
        <label for="kp">${t.plan}</label>
        <select id="kp">
          ${K.plans.map(p => `
            <option value="${p.id}"
              ${p.id === planId ? 'selected' : ''}>
              ${p.name} · $${p.price} ${p.currency}
            </option>
          `).join('')}
        </select>
      </div>

      <div class="fld">
        <label for="kn">${t.name}</label>
        <input id="kn" autocomplete="name" maxlength="80">
        <span class="err" id="en"></span>
      </div>

      <div class="fld">
        <label for="ke">${t.email}</label>
        <input id="ke" type="email"
          autocomplete="email" maxlength="120" required>
        <span class="err" id="ee"></span>
      </div>

      <div class="fld">
        <label for="kt">${t.phone}</label>
        <input id="kt" type="tel"
          autocomplete="tel" inputmode="tel"
          placeholder="+52 833 000 0000"
          maxlength="20" required>
        <small class="mut">${t.phoneNote}</small>
        <span class="err" id="et"></span>
      </div>

      <label class="chk">
        <input type="checkbox" id="kage" required>
        <span>${t.ageAccept}</span>
      </label>
      <span class="err" id="eage"></span>

      <label class="chk" style="margin-top:12px">
        <input type="checkbox" id="klegal" required>
        <span>${t.legalAccept}</span>
      </label>
      <span class="err" id="elegal"></span>

      <button class="btn" type="button" id="kgo"
        style="margin-top:16px;width:100%;justify-content:center">
        ${t.continuePay}
      </button>

      <div id="hotmart-area" hidden style="margin-top:16px">
        <p class="mut" id="hotmart-message" role="status"></p>
        <button class="btn" type="button" id="hotmart-trigger"
          style="width:100%;justify-content:center">
          ${t.continuePay}
        </button>
      </div>

      <div class="msg" id="km" hidden role="status"></div>
    `;

    document.body.appendChild(dlg);
    dlg.showModal();

    const $ = selector => dlg.querySelector(selector);

    $('#kp').disabled = true;

    $('#kp').value = planId;

    $('#kp').addEventListener('change', () => {
      const selected = $('#kp').value;
      if (HOTMART_OFFERS[selected]) {
        window.KXPay.open(selected, lang);
      }
    });

    $('#kgo').disabled = true;

    $('#hotmart-area').hidden = true;

    $('#hotmart-trigger').hidden = true;

    $('#hotmart-trigger').id = 'hotmart-trigger-' + planId;

    $('#kgo').addEventListener('click', async () => {
      const name = $('#kn').value.trim();
      const email = $('#ke').value.trim();
      const phone = $('#kt').value.trim();

      let bad = false;

      $('#en').textContent =
        name.length < 2 ? (bad = true, t.errName) : '';

      $('#ee').textContent =
        !isEmail(email) ? (bad = true, t.errEmail) : '';

      $('#et').textContent =
        !isPhone(phone) ? (bad = true, t.errPhone) : '';

      $('#eage').textContent =
        !$('#kage').checked ? (bad = true, t.errAge) : '';

      $('#elegal').textContent =
        !$('#klegal').checked ? (bad = true, t.errAccept) : '';

      if (bad) return;

      const message = $('#km');
      const area = $('#hotmart-area');
      const trigger = $('#hotmart-trigger-' + planId);

      message.hidden = false;
      message.textContent = '';

      $('#kgo').disabled = true;

      try {
        await loadHotmart();

        const elements = window.checkoutElements.init(
        'overlayCheckout',
        { off: offer }
        );

        trigger.hidden = false;

        // Cada botón tiene un identificador único
        elements.attach('#' + trigger.id);

        area.hidden = false;

        $('#hotmart-message').textContent =
          lang === 'en'
            ? 'Your information has been validated. Continue to Hotmart to complete your purchase.'
            : 'Tus datos han sido validados. Continúa a Hotmart para completar tu compra.';

        $('#kgo').hidden = true;

      } catch (error) {
        console.error('Hotmart Checkout:', error);

        message.textContent =
          lang === 'en'
            ? 'We could not load the payment system. Please try again.'
            : 'No pudimos cargar el sistema de pago. Inténtalo nuevamente.';

        $('#kgo').disabled = false;
      }
    });

    ['#kn', '#ke', '#kt'].forEach(selector => {
      $(selector).addEventListener('input', () => {
        const ready =
          $('#kn').value.trim().length >= 2 &&
          isEmail($('#ke').value.trim()) &&
          isPhone($('#kt').value.trim()) &&
          $('#kage').checked &&
          $('#klegal').checked;

        $('#kgo').disabled = !ready;
      });
    });

    ['#kage', '#klegal'].forEach(selector => {
      $(selector).addEventListener('change', () => {
        const ready =
          $('#kn').value.trim().length >= 2 &&
          isEmail($('#ke').value.trim()) &&
          isPhone($('#kt').value.trim()) &&
          $('#kage').checked &&
          $('#klegal').checked;

        $('#kgo').disabled = !ready;
      });
    });

    $('[data-x]').addEventListener('click', () => dlg.close());
  }

  window.KXPay = { open };
})();
