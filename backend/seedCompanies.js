
require("dotenv").config();

const mongoose = require("mongoose");
const Company = require("./models/Company");

const companies = [
  {
    companyName: "Microsoft",
    industry: "Technology",
    location: "Redmond, USA",
    description: "Building software, cloud services, and technology solutions.",
    imagePath: "/images/microsoft.jpg",
  },
  {
    companyName: "Google",
    industry: "Technology",
    location: "Mountain View, USA",
    description: "Organizing information and developing digital products.",
    imagePath: "/images/google.png",
  },
  {
    companyName: "Amazon",
    industry: "E-commerce and Cloud Computing",
    location: "Seattle, USA",
    description: "Providing e-commerce, logistics, and cloud computing services.",
    imagePath: "/images/amazon.jpg",
  },
  {
    companyName: "Adobe",
    industry: "Software",
    location: "San Jose, USA",
    description: "Creating digital media and creative software solutions.",
    imagePath: "/images/adobe.jpg",
  },
  {
    companyName: "IBM",
    industry: "Information Technology",
    location: "Armonk, USA",
    description: "Delivering enterprise technology, consulting, and AI solutions.",
    imagePath: "/images/IBM.jpg",
  },
  {
    companyName: "Salesforce",
    industry: "Cloud Software",
    location: "San Francisco, USA",
    description: "Developing customer relationship management software.",
    imagePath: "/images/salesforce.webp",
  },
];

async function seedCompanies() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const company of companies) {
      await Company.findOneAndUpdate(
        { companyName: company.companyName },
        company,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }

    console.log("Six sample companies added successfully.");
  } catch (error) {
    console.error("Company seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedCompanies();
