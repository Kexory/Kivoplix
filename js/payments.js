// Checkout: valida el formulario y pide al BACKEND una sesión de pago.
// Nunca se simula un pago exitoso. Sin backend configurado, solo se informa.
(() => {
  const K = window.KX, T = () => K.ui[KXApp.lang], isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), isPhone = v => /^\+?[0-9\s().-]{8,20}$/.test(v) && v.replace(/\D/g, '').length >= 8 && v.replace(/\D/g, '').length <= 15;
  let dlg;
  function open(planId) {
    const t = T(); dlg && dlg.remove(); dlg = document.createElement('dialog'); document.body.append(dlg);
    dlg.innerHTML = `<button class="icon-btn x" type="button" aria-label="${t.close}" data-x>✕</button><h3>${t.enroll}</h3>
      <div class="fld"><label for="kp">${t.plan}</label><select id="kp">${K.plans.map(p => `<option value="${p.id}" ${p.id === planId ? 'selected' : ''}>${p.name} · $${p.price} ${p.currency}</option>`).join('')}</select></div>
      <div class="fld"><label for="kn">${t.name}</label><input id="kn" autocomplete="name" maxlength="80"><span class="err" id="en"></span></div>
      <div class="fld"><label for="ke">${t.email}</label><input id="ke" type="email" autocomplete="email" maxlength="120" required><span class="err" id="ee"></span></div>
      <div class="fld"><label for="kt">${t.phone}</label><input id="kt" type="tel" autocomplete="tel" inputmode="tel" placeholder="+52 833 000 0000" maxlength="20" required><small class="mut">${t.phoneNote}</small><span class="err" id="et"></span></div>
      <label class="chk"><input type="checkbox" id="kage" required><span>${t.ageAccept}</span></label><span class="err" id="eage"></span>
      <label class="chk" style="margin-top:12px"><input type="checkbox" id="klegal" required><span>${t.legalAccept}</span></label><span class="err" id="elegal"></span>
      <button class="btn" type="button" id="kgo" style="margin-top:16px;width:100%;justify-content:center">${t.continuePay}</button><div class="msg" id="km" hidden role="status"></div>`;
    dlg.showModal();
    // El diálogo solo se cierra mediante la X; los clics en el fondo no lo cierran.
    dlg.querySelector('[data-x]').addEventListener('click', () => dlg.close());
    const $ = s => dlg.querySelector(s);
    const syncReady = () => {
      const ready = $('#kn').value.trim().length >= 2 && isEmail($('#ke').value.trim()) && isPhone($('#kt').value.trim()) && $('#kage').checked && $('#klegal').checked;
      $('#kgo').disabled = !ready;
    };
    ['#kn', '#ke', '#kt'].forEach(sel => $(sel).addEventListener('input', syncReady));
    ['#kage', '#klegal'].forEach(sel => $(sel).addEventListener('change', syncReady));
    syncReady();
    $('#kgo').onclick = async () => {
      const name = $('#kn').value.trim(), email = $('#ke').value.trim(), phone = $('#kt').value.trim(); let bad = false;
      $('#en').textContent = name.length < 2 ? (bad = true, t.errName) : '';
      $('#ee').textContent = !isEmail(email) ? (bad = true, t.errEmail) : '';
      $('#et').textContent = !isPhone(phone) ? (bad = true, t.errPhone) : '';
      $('#eage').textContent = !$('#kage').checked ? (bad = true, t.errAge) : '';
      $('#elegal').textContent = !$('#klegal').checked ? (bad = true, t.errAccept) : '';
      if (bad) return;
      const m = $('#km'); m.hidden = false;
      if (K.isPending(K.checkout.endpoint)) { m.textContent = t.noPay; return; }
      $('#kgo').disabled = true;
      try {
        const r = await fetch(K.checkout.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan: $('#kp').value, name, email, phone, lang: KXApp.lang }) });
        const j = await r.json(); if (!r.ok || !/^https:\/\//.test(j.url || '')) throw 0;
        location.href = j.url; // pasarela alojada; el estado "paid" solo lo fija el webhook del servidor
      } catch { m.textContent = t.payErr; $('#kgo').disabled = false; }
    };
  }
  window.KXPay = { open };
})();
