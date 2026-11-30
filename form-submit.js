(function () {
  var endpoint = 'https://mxrzkagibmjpgafzzmsn.supabase.co/rest/v1/contact_inquiries';
  var publicKey = 'sb_publishable_-3mVaxNMIwIbTuPvvNhwNw_SBvgFElo';
  var form = document.querySelector('#atd-devis-form');
  if (!form) return;
  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!form.reportValidity()) return;
    var button = form.querySelector('[type="submit"]');
    var status = form.querySelector('.atd-status');
    var data = Object.fromEntries(new FormData(form));
    var details = [data.message, data.city && 'Ville : ' + data.city, data.surface && 'Surface : ' + data.surface + ' m²', data.delay && 'Délai : ' + data.delay, data.budget && 'Budget : ' + data.budget + ' MAD', data.email && 'Email : ' + data.email].filter(Boolean).join('\n');
    button.disabled = true;
    status.textContent = 'Envoi de votre demande…';
    try {
      var response = await fetch(endpoint, {method:'POST', headers:{apikey:publicKey, Authorization:'Bearer ' + publicKey, 'Content-Type':'application/json', Prefer:'return=minimal'}, body:JSON.stringify({name:data.name, phone:data.phone, project_type:data.project_type, message:details})});
      if (!response.ok) throw new Error('Supabase ' + response.status);
      form.reset();
      if (typeof atdShowStep === 'function') atdShowStep(1);
      status.textContent = 'Merci, votre demande est bien reçue. Nous revenons vers vous rapidement.';
    } catch (error) {
      var text = encodeURIComponent('Bonjour, je souhaite un devis.\nNom : ' + (data.name || '') + '\nTéléphone : ' + (data.phone || '') + '\nProduit : ' + (data.project_type || '') + '\n' + details);
      status.innerHTML = 'Le formulaire est temporairement indisponible. <a href="https://wa.me/212661075991?text=' + text + '" target="_blank" rel="noopener">Envoyer la demande sur WhatsApp →</a>';
    } finally { button.disabled = false; }
  }, true);
})();
