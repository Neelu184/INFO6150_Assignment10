
function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thank you for contacting CareerConnect!");
    event.target.reset();
  };

  return (
    <main className="content-page contact-page">
      <section className="contact-hero">
        <div className="contact-hero-copy">
          <p className="section-eyebrow">WE'RE HERE TO HELP</p>
          <h1>Let's start a <span>conversation.</span></h1>
          <p>
            Have a question or feedback about CareerConnect? Send us a message
            using the form and we'll be glad to hear from you.
          </p>

          <div className="contact-points">
            <div className="contact-point">
              <span className="contact-point-icon">↗</span>
              <div>
                <strong>Questions and feedback</strong>
                <p>Share your thoughts about the platform.</p>
              </div>
            </div>
            <div className="contact-point">
              <span className="contact-point-icon">◎</span>
              <div>
                <strong>CareerConnect support</strong>
                <p>Let us know how we can make your experience better.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-visual">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85"
            alt="Team members discussing ideas in a collaborative workspace"
          />
          <div className="contact-visual-caption">
            <span>A PLACE TO CONNECT</span>
            <strong>Your voice matters here.</strong>
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="contact-form-heading">
          <p className="section-eyebrow">GET IN TOUCH</p>
          <h2>Send us a message.</h2>
          <p>Fill in the details below. All fields are required.</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="name">Full name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your full name"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="What is this regarding?"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="message">Your message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Tell us how we can help..."
              required
            />
          </div>

          <button type="submit" className="primary-button contact-submit">
            Send message <span>→</span>
          </button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
