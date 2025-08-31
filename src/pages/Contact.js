import React from 'react';

export default function Contact() {
  return (
    <main className="contact">
      <div className="container">
        <h2>Contact Us</h2>

        {/* Netlify Forms: auto-sends after you enable email notification in Netlify */}
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          action="/thanks"
          className="contact-form"
        >
          {/* Netlify requires these hidden fields */}
          <input type="hidden" name="form-name" value="contact" />
          <p style={{display:'none'}}>
            <label>Don’t fill this out: <input name="bot-field" /></label>
          </p>

          <label>
            Name
            <input type="text" name="name" required placeholder="Your full name" />
          </label>

          <label>
            Email
            <input type="email" name="email" required placeholder="you@example.com" />
          </label>

          <label>
            Phone
            <input type="tel" name="phone" placeholder="+20 102 118 2200" />
          </label>

          <label>
            Message
            <textarea name="message" required rows="6" placeholder="Tell us about your project" />
          </label>

          <button type="submit" className="btn-hero" style={{marginTop: 12}}>
            Send
          </button>
        </form>

        <div className="contact-details">
          <p>Email: <a href="mailto:sales@hdsmartglassegypt.com">sales@hdsmartglassegypt.com</a></p>
          <p>Phone: <a href="tel:+201021182200">+20 102 118 2200</a></p>
          <p>
            Address: <a target="_blank" rel="noreferrer" href="https://maps.app.goo.gl/oxyvAfhhv85sS1xp6?g_st=ipc">
              Office 210, Leven Square Mall, New Cairo
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
