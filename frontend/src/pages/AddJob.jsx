import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  Stack,
  CircularProgress,
} from "@mui/material";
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

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    // Client-side validation
    if (
      !form.companyName.trim() ||
      !form.jobTitle.trim() ||
      !form.description.trim() ||
      form.salary === ""
    ) {
      setError("All fields are required.");
      return;
    }
    if (Number.isNaN(Number(form.salary)) || Number(form.salary) < 0) {
      setError("Salary must be a valid positive number.");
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

      setSuccess("Job created successfully.");
      setForm(emptyForm);
    } catch (message) {
      setError(message);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Add Job
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Company Name"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="Job Title"
              name="jobTitle"
              value={form.jobTitle}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              fullWidth
              multiline
              rows={4}
            />
            <TextField
              label="Salary"
              name="salary"
              type="number"
              value={form.salary}
              onChange={handleChange}
              required
              fullWidth
              inputProps={{ min: 0 }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={creating}
              startIcon={creating ? <CircularProgress size={18} /> : null}
            >
              {creating ? "Submitting..." : "Add Job"}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}

export default AddJob;