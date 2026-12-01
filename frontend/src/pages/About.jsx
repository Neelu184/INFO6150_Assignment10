
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="content-page about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <p className="section-eyebrow">GET TO KNOW CAREERCONNECT</p>
          <h1>Every great career begins with <span>a possibility.</span></h1>
          <p>
            We bring opportunities, skills, and career exploration together
            in one place — helping people take the next step with confidence.
          </p>
          <Link to="/jobs" className="primary-button">
            Explore opportunities →
          </Link>
        </div>
        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85"
            alt="Colleagues collaborating in a modern workplace"
          />
          <div className="about-image-note">
            <span>YOUR NEXT CHAPTER</span>
            <strong>Starts with one step.</strong>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-heading">
          <p className="section-eyebrow">WHO WE ARE</p>
          <h2>A simpler way to explore what's next.</h2>
        </div>
        <div className="about-story-copy">
          <p>
            CareerConnect is a job portal designed to help job seekers
            discover career opportunities and explore information about the
            people and profiles in our community.
          </p>
          <p>
            We bring these resources together in one accessible platform,
            making it easier to explore different career paths and find roles
            that match your interests and skills.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-section-heading">
          <p className="section-eyebrow">WHAT GUIDES US</p>
          <h2>Built around your next step.</h2>
          <p>Our purpose is simple: make career exploration more accessible.</p>
        </div>

        <div className="about-value-grid">
          <article className="about-value-card">
            <span className="about-value-number">01</span>
            <div className="about-value-icon">↗</div>
            <h3>Our Mission</h3>
            <p>
              Make job searching easier by bringing job opportunities and
              useful career information together in one place.
            </p>
          </article>

          <article className="about-value-card">
            <span className="about-value-number">02</span>
            <div className="about-value-icon">◎</div>
            <h3>Our Vision</h3>
            <p>
              Create a platform where individuals can explore opportunities,
              develop their careers, and work towards their professional goals.
            </p>
          </article>

          <article className="about-value-card">
            <span className="about-value-number">03</span>
            <div className="about-value-icon">✳</div>
            <h3>Our Approach</h3>
            <p>
              Keep career exploration clear, approachable, and focused on
              helping people take meaningful next steps.
            </p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <div>
          <p className="section-eyebrow">READY WHEN YOU ARE</p>
          <h2>Your next opportunity is worth exploring.</h2>
        </div>
        <Link to="/jobs" className="primary-button">
          Browse open roles →
        </Link>
      </section>
    </main>
  );
}

export default About;
