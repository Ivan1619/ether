export default function ContactSection() {
  return (
    <section id="contact" className="contact reveal-section">
      <h2>kontakt</h2>
      <form className="contact-form">
        <div className="field-row">
          <label>
            Name *
            <input type="text" placeholder="First" />
          </label>
          <label>
            <span className="ghost-label">Last</span>
            <input type="text" placeholder="Last" />
          </label>
        </div>
        <label>
          Email *
          <input type="email" placeholder="Email" />
        </label>
        <label>
          Comment or Message *
          <textarea rows="4" placeholder="Message" />
        </label>
        <label className="checkbox">
          <input type="checkbox" />
          Join our mailing list
        </label>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}
