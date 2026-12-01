
const Company = require("../models/Company");
const fs = require("fs");

const createCompany = async (req, res) => {
  try {
    const { companyName, industry, location, description } = req.body;

    if (!companyName || !industry || !location || !description) {
      if (req.file) fs.unlinkSync(req.file.path);

      return res.status(400).json({
        error: "All company details are required.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        error: "Company logo is required.",
      });
    }

    const company = new Company({
      companyName,
      industry,
      location,
      description,
      imagePath: `/images/${req.file.filename}`,
    });

    await company.save();

    return res.status(201).json({
      message: "Company created successfully.",
      company,
    });
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    console.error("Create company error:", error.message);

    return res.status(500).json({
      error: "Unable to create company.",
    });
  }
};

const getAllCompanies = async (req, res) => {
  try {
    const companies = await Company.find().sort({ companyName: 1 });

    return res.status(200).json({
      companies,
    });
  } catch (error) {
    console.error("Get companies error:", error.message);

    return res.status(500).json({
      error: "Unable to retrieve companies.",
    });
  }
};

module.exports = {
  createCompany,
  getAllCompanies,
};
