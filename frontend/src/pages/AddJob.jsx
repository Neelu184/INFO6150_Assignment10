import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TextField, Button, Alert, CircularProgress } from "@mui/material";
import { createJob } from "../store/jobsSlice";

const emptyForm = {
  companyName: "",
  jobTitle: "",
  description: "",
  salary: "",
};

function AddJob() {
  const dispatch = useDispatch();
  const creating = useSelector((state) => state.jobs.creating);

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleClear = () => {
    setForm(emptyForm);
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (
      !form.companyName.trim() ||
      !form.jobTitle.trim() ||
      !form.description.trim() ||
      form.salary === ""
    ) {
      setError("Fill in every field to add the job.");
      return;
    }
    if (Number.isNaN(Number(form.salary)) || Number(form.salary) < 0) {
      setError("Salary must be a number that's zero or higher.");
      return;
    }

    try {
      await dispatch(
        createJob({
          companyName: form.companyName.trim(),
          jobTitle: form.jobTitle.trim(),
          description: form.description.trim(),
          salary: Number(form.salary),
        })
      ).unwrap();

      setSuccess("Job added. Employees can see it on the Jobs page now.");
      setForm(emptyForm);
    } catch (message) {
      setError(message);
    }
  };

  return (
    <main className="content-page admin-page">
      <div className="addjob-layout">
        <aside className="addjob-intro">
          <p className="section-eyebrow">Admin</p>
          <h1>Add a job</h1>
          <p>
            Share an open role with your team. Once it's added, it shows up
            right away for every employee.
          </p>
          <div className="addjob-note">
            A clear title and a short description of the day-to-day work help
            people decide faster.
          </div>
        </aside>

        <form className="form-card" onSubmit={handleSubmit}>
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}

          <div className="form-row">
            <TextField
              label="Company name"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="Job title"
              name="jobTitle"
              value={form.jobTitle}
              onChange={handleChange}
              required
              fullWidth
            />
          </div>

          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            helperText="What the role involves and what you're looking for."
            required
            fullWidth
            multiline
            minRows={5}
          />

          <TextField
            label="Salary (USD per year)"
            name="salary"
            type="number"
            value={form.salary}
            onChange={handleChange}
            helperText="Numbers only, for example 90000."
            required
            fullWidth
            slotProps={{ htmlInput: { min: 0 } }}
          />

          <div className="form-actions">
            <Button
              type="submit"
              variant="contained"
              disabled={creating}
              startIcon={
                creating ? <CircularProgress size={16} color="inherit" /> : null
              }
              sx={{ flex: 1 }}
            >
              {creating ? "Adding..." : "Add job"}
            </Button>
            <Button
              type="button"
              variant="outlined"
              color="inherit"
              onClick={handleClear}
              disabled={creating}
              sx={{
                color: "text.primary",
                borderColor: "#eae8e2",
                backgroundColor: "#ffffff",
                "&:hover": {
                  borderColor: "primary.main",
                  color: "primary.main",
                  backgroundColor: "#ffffff",
                },
              }}
            >
              Clear
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default AddJob;