const Job = require("../models/Job");

const createJob = async (req, res) => {
  try {
    const { companyName, jobTitle, description, salary } = req.body;

    if (!companyName || !jobTitle || !description || salary === undefined || salary === "") {
      return res.status(400).json({ error: "All fields are required." });
    }
    const salaryNum = Number(salary);
    if (Number.isNaN(salaryNum) || salaryNum < 0) {
      return res.status(400).json({ error: "Salary must be a valid positive number." });
    }

    const job = await Job.create({ companyName, jobTitle, description, salary: salaryNum });
    return res.status(201).json({ message: "Job created successfully.", job });
  } catch (error) {
    console.error("Create job error:", error.message);
    return res.status(500).json({ error: "Unable to create job." });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    return res.status(200).json({ jobs });
  } catch (error) {
    console.error("Get jobs error:", error.message);
    return res.status(500).json({ error: "Unable to retrieve jobs." });
  }
};

module.exports = { createJob, getAllJobs };