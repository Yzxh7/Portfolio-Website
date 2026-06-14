import { useState } from 'react';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const bodyText = `Hi Yash,\n\nMy name is ${name} (${email}).\n\n${message}`;
    window.location.href = `mailto:07yashgupta@gmail.com?subject=Portfolio Inquiry&body=${encodeURIComponent(bodyText)}`;
  };

  return (
    <section id="contact" className="contact reveal">
      <div className="section-inner">
        <p className="section-tag">// contact</p>
        <div className="contact-grid">
          <div className="contact-left">
            <h2>Let's build<br /><em>something.</em></h2>
            <p>I'm actively looking for software engineering roles — fresher-level, full-time. If you're building something interesting with Java, backend systems, or distributed architecture, let's talk.</p>
            <div className="contact-details">
              <a href="mailto:07yashgupta@gmail.com" className="contact-row">
                <span className="c-label">Email</span>
                <span className="c-val">07yashgupta@gmail.com</span>
              </a>
              <a href="tel:+917828359102" className="contact-row">
                <span className="c-label">Phone</span>
                <span className="c-val">+91 78283 59102</span>
              </a>
            </div>
            <div className="socials">
              <a href="https://github.com/Yzxh7" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/yzxh7/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </div>
          <div className="contact-right">
            <form id="contactForm" className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="fname">Name</label>
                <input 
                  type="text" 
                  id="fname" 
                  name="name" 
                  placeholder="Your name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                />
              </div>
              <div className="form-field">
                <label htmlFor="femail">Email</label>
                <input 
                  type="email" 
                  id="femail" 
                  name="email" 
                  placeholder="your@email.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="form-field">
                <label htmlFor="fmsg">Message</label>
                <textarea 
                  id="fmsg" 
                  name="message" 
                  rows="5" 
                  placeholder="Tell me about the role or project..." 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn-primary full-width">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
