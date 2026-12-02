import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs } from "../store/jobsSlice";
import { CircularProgress, Pagination, Box } from "@mui/material";

const JOBS_PER_PAGE = 6;

function Jobs() {
  const dispatch = useDispatch();
  const { list: jobs, loading, error } = useSelector((state) => state.jobs);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchJobs());
  }, [dispatch]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setPage(1);
  };

  const filteredJobs = jobs.filter((job) => {
    const searchText = searchTerm.toLowerCase();

    return (
      job.jobTitle.toLowerCase().includes(searchText) ||
      job.companyName.toLowerCase().includes(searchText)
    );
  });

  // Pagination math goes AFTER filteredJobs is defined
  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);
  const startIndex = (page - 1) * JOBS_PER_PAGE;
  const visibleJobs = filteredJobs.slice(startIndex, startIndex + JOBS_PER_PAGE);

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
          <p>Search by job title or company name.</p>
        </div>

        <div className="jobs-search-wrap">
          <span className="jobs-search-icon">⌕</span>
          <input
            type="text"
            className="jobs-search"
            placeholder="Search jobs or companies..."
            value={searchTerm}
            onChange={(event) => handleSearchChange(event.target.value)}
            aria-label="Search jobs by title or company"
          />
          {searchTerm && (
            <button
              type="button"
              className="jobs-clear-search"
              onClick={() => handleSearchChange("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </section>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <div className="jobs-results">
            <span>
              Showing <strong>{visibleJobs.length}</strong> of{" "}
              <strong>{filteredJobs.length}</strong> opportunities
            </span>
          </div>

          {filteredJobs.length > 0 ? (
            <>
              <section className="jobs-grid">
                {visibleJobs.map((job) => (
                  <article className="job-card" key={job._id}>
                    <div className="job-card-top">
                      <span className="job-category">{job.companyName}</span>
                      <span className="job-id">
                        {new Date(job.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h2>{job.jobTitle}</h2>
                    <p className="job-description">{job.description}</p>

                    <div className="job-card-footer">
                      <div>
                        <span className="job-salary-label">Salary</span>
                        <strong>${Number(job.salary).toLocaleString()}</strong>
                      </div>
                    </div>
                  </article>
                ))}
              </section>

              {totalPages > 1 && (
                <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                  <Pagination
                    count={totalPages}
                    page={page}
                    color="primary"
                    onChange={(event, value) => {
                      setPage(value);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                </Box>
              )}
            </>
          ) : (
            <div className="jobs-empty">
              <div className="jobs-empty-icon">⌕</div>
              <h2>No matching opportunities</h2>
              <p>
                {jobs.length === 0
                  ? "No jobs have been posted yet. Check back soon."
                  : "Try a different job title or company to find what you're looking for."}
              </p>
              {searchTerm && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => handleSearchChange("")}
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default Jobs;