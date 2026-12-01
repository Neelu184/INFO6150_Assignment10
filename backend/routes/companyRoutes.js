
const express = require("express");
const router = express.Router();

const {
  createCompany,
  getAllCompanies,
} = require("../controllers/companyController");

const upload = require("../middleware/upload");

// Create a company with its logo
router.post("/create", upload.single("image"), createCompany);

// Retrieve all companies
router.get("/getAll", getAllCompanies);

module.exports = router;
