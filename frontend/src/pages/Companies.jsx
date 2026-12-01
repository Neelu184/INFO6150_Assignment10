
import { useEffect, useState } from "react";
import api from "../services/api";

function Companies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await api.get("/company/getAll");
        setCompanies(response.data.companies || []);
      } catch (err) {
        console.error("Company API Error:", err);
        setError(
          err.response?.data?.error ||
            err.message ||
            "We couldn't load the companies. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  if (loading) {
    return (
      <main className="content-page companies-page">
        <section className="companies-loading">
          <div className="companies-loader" />
          <p>Loading company showcase...</p>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="content-page companies-page">
        <div className="jobs-empty">
          <h2>Unable to load companies</h2>
          <p>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="content-page companies-page">
      <section className="companies-hero">
        <div className="companies-hero-copy">
          <p className="section-eyebrow">OUR COMPANY NETWORK</p>
          <h1>
            Discover <span>leading companies.</span>
          </h1>
          <p>
            Explore organizations across the technology industry and discover
            the companies shaping today's professional landscape.
          </p>
        </div>

        <div className="companies-hero-art">
          <div className="companies-art-circle companies-art-circle-one" />
          <div className="companies-art-circle companies-art-circle-two" />
          <div className="companies-art-card">
            <span className="companies-art-symbol">✳</span>
            <strong>Great companies build great opportunities.</strong>
            <small>CAREERCONNECT NETWORK</small>
          </div>
        </div>
      </section>

      <section className="companies-intro">
        <div>
          <p className="section-eyebrow">EXPLORE ORGANIZATIONS</p>
          <h2>Featured companies</h2>
          <p>
            Discover organizations and learn more about their industries and
            locations.
          </p>
        </div>

        <span className="companies-count">
          {companies.length} {companies.length === 1 ? "company" : "companies"}
        </span>
      </section>

      {companies.length > 0 ? (
        <section className="companies-grid">
          {companies.map((company) => (
            <article className="company-card" key={company._id}>
              <div className="company-card-image">
                {company.imagePath ? (
                  <img
                    src={`http://localhost:3000${company.imagePath}`}
                    alt={`${company.companyName} logo`}
                    loading="lazy"
                  />
                ) : (
                  <div className="company-image-placeholder">
                    <span>
                      {company.companyName?.charAt(0)?.toUpperCase() || "?"}
                    </span>
                    <small>Company logo unavailable</small>
                  </div>
                )}

                <span className="company-card-badge">
                  {company.industry}
                </span>
              </div>

              <div className="company-card-info">
                <div>
                  <span className="section-eyebrow">
                    {company.location}
                  </span>
                  <h2>{company.companyName}</h2>
                  <p>{company.description}</p>
                </div>
                <span className="company-card-arrow">↗</span>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="jobs-empty">
          <h2>No companies available yet</h2>
          <p>There are currently no companies to display.</p>
        </div>
      )}
    </main>
  );
}

export default Companies;
