---
layout: page
title: Contact
permalink: /contact/
image: '/images/Contact-Us.webp'
---

<div class="form-box">
  <div class="contact-head">
    {% if site.contact.description %}
    <p class="page-description">{{site.contact.description}}</p>
    {% endif %}
  </div>
  <form class="form" id="contact-form" data-script-url="{{ site.contact.script_url }}" data-contact-email="{{ site.contact.email }}">
    <input type="hidden" name="site" value="AI Calculator">
    <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off">
    <div class="form__group">
      <label class="form__label screen-reader-text" for="form-name">Your Name</label>
      <input class="form__input" id="form-name" type="text" name="name" placeholder="Name..." required>
    </div>
    <div class="form__group">
      <label class="form__label screen-reader-text" for="form-email">Your Email</label>
      <input class="form__input" id="form-email" type="email" name="_replyto" placeholder="Email..." required>
    </div>
    <div class="form__group">
      <label class="form__label screen-reader-text" for="form-text">Your Message</label>
      <textarea class="form__input" id="form-text" name="message" rows="10" placeholder="Message..." required></textarea>
    </div>
    <div class="form__group">
      <button class="button" type="submit" id="contact-submit">Send Message</button>
    </div>
    <div id="contact-status" role="status" aria-live="polite"></div>
  </form>
</div>
<script src="{{ site.baseurl }}/js/contact-form.js" defer></script>
