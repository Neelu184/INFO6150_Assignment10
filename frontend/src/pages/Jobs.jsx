
import { useState } from "react";
import jobPosts from "../data/jobPosts";

function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJobs = jobPosts.filter((job) => {
    const searchText = searchTerm.toLowerCase();

    return (
      job.title.toLowerCase().includes(searchText) ||
      job.requiredSkills.some((skill) =>
        skill.toLowerCase().includes(searchText)
      )
    );
  });

  return (
    <main className="content-page jobs-page">
      <section className="jobs-hero">
        <div className="jobs-hero-copy">
          <p className="section-eyebrow">CAREER OPPORTUNITIES</p>
          <h1>Find work that moves <span>you forward.</span></h1>
          <p>
            Explore roles across technology, design, marketing, customer
            experience, and business management.
          </p>
        </div>
        <div className="jobs-hero-image">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85"
            alt="A team working together in an office"
          />
          <span>Make your next move count.</span>
        </div>
      </section>

      <section className="jobs-toolbar">
        <div>
          <p className="section-eyebrow">FIND YOUR FIT</p>
          <h2>Explore open roles</h2>
          <p>Search by job title or a skill you want to use.</p>
        </div>

        <div className="jobs-search-wrap">
          <span className="jobs-search-icon">⌕</span>
          <input
            type="text"
            className="jobs-search"
            placeholder="Search jobs or skills..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search jobs by title or skill"
          />
          {searchTerm && (
            <button
              type="button"
              className="jobs-clear-search"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </section>

      <div className="jobs-results">
        <span>
          Showing <strong>{filteredJobs.length}</strong> of{" "}
          <strong>{jobPosts.length}</strong> opportunities
        </span>
      </div>

      {filteredJobs.length > 0 ? (
        <section className="jobs-grid">
          {filteredJobs.map((job) => (
            <article className="job-card" key={job.id}>
              <div className="job-card-top">
                <span className="job-category">OPEN POSITION</span>
                <span className="job-id">
                  #{String(job.id).padStart(2, "0")}
                </span>
              </div>

              <h2>{job.title}</h2>
              <p className="job-description">{job.description}</p>

              <div className="job-details">
                <h3>Skills you'll use</h3>
                <div className="skills-list">
                  {job.requiredSkills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="job-card-footer">
                <div>
                  <span className="job-salary-label">Salary range</span>
                  <strong>{job.salary}</strong>
                </div>
                <span className="job-updated">{job.lastUpdated}</span>
              </div>

              <a
                href={job.applyLink}
                className="primary-button job-apply-button"
                target="_blank"
                rel="noreferrer"
              >
                View opportunity <span>↗</span>
              </a>
            </article>
          ))}
        </section>
      ) : (
        <div className="jobs-empty">
          <div className="jobs-empty-icon">⌕</div>
          <h2>No matching opportunities</h2>
          <p>Try a different job title or skill to find what you're looking for.</p>
          <button
            type="button"
            className="secondary-button"
            onClick={() => setSearchTerm("")}
          >
            Clear search
          </button>
        </div>
      )}
    </main>
  );
}

export default Jobs;
