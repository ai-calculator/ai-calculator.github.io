(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var submitBtn = document.getElementById('contact-submit');
  var statusEl = document.getElementById('contact-status');
  var defaultBtnText = submitBtn ? submitBtn.textContent : 'Send Message';
  var contactEmail = (form.dataset.contactEmail || 'ai.calculate@gmail.com').trim();

  function showStatus(type, message) {
    if (!statusEl) return;
    var isSuccess = type === 'success';
    statusEl.style.marginTop = '1rem';
    statusEl.style.padding = '0.75rem 1rem';
    statusEl.style.borderRadius = '6px';
    statusEl.style.border = isSuccess ? '1px solid #2e7d32' : '1px solid #c62828';
    statusEl.style.backgroundColor = isSuccess ? 'rgba(46, 125, 50, 0.12)' : 'rgba(198, 40, 40, 0.12)';
    statusEl.style.color = isSuccess ? '#2e7d32' : '#c62828';
    statusEl.textContent = message;
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var honeypot = form.elements._gotcha;
    if (honeypot && honeypot.value) {
      form.reset();
      showStatus('success', 'Thank you! Your message has been sent.');
      return;
    }

    var scriptUrl = (form.dataset.scriptUrl || '').trim();
    if (!scriptUrl) {
      console.warn('Contact form script URL is not configured in _config.yml (contact.script_url).');
      showStatus('danger', 'The contact form is temporarily unavailable. Please email us at ' + contactEmail + '.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    if (statusEl) {
      statusEl.removeAttribute('style');
      statusEl.textContent = '';
    }

    try {
      var params = new URLSearchParams(new FormData(form));
      params.append('page_url', window.location.href);

      var response = await fetch(scriptUrl, {
        method: 'POST',
        body: params
      });

      if (!response.ok) {
        throw new Error('HTTP ' + response.status);
      }

      var data = await response.json();
      if (data.status !== 'success') {
        throw new Error(data.message || 'Submission failed');
      }

      form.reset();
      showStatus('success', 'Thank you! Your message has been received. We will reply soon.');
    } catch (err) {
      console.error('Contact form submission error:', err);
      showStatus('danger', 'Could not send message right now. Please email us directly at ' + contactEmail + '.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnText;
      }
    }
  });
})();
