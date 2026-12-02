require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Company = require("./models/Company");

const users = [
  { fullName: "Admin User", email: "admin@example.com", password: "Admin@1234", type: "admin" },
  { fullName: "Employee User", email: "employee@example.com", password: "Employee@1234", type: "employee" },
];

const companies = [
    {
    companyName: "Salesforce",
    industry: "Cloud Software",
    location: "San Francisco, CA",
    description: "Customer relationship management and cloud software that connects companies with their customers.",
    imagePath: "/images/salesforce.webp",
  },
  {
    companyName: "Microsoft",
    industry: "Technology",
    location: "Redmond, WA",
    description: "Software, cloud services and devices that help people and businesses get more done.",
    imagePath: "/images/microsoft.jpg",
  },
  {
    companyName: "Amazon",
    industry: "E-commerce and Cloud",
    location: "Seattle, WA",
    description: "Online retail, logistics and cloud infrastructure powering businesses of every size.",
    imagePath: "/images/amazon.jpg",
  },
  {
    companyName: "IBM",
    industry: "Technology and Consulting",
    location: "Armonk, NY",
    description: "Enterprise software, hybrid cloud and AI solutions for large organizations.",
    imagePath: "/images/IBM.jpg",
  },
  {
    companyName: "Adobe",
    industry: "Software",
    location: "San Jose, CA",
    description: "Creative, document and marketing software for designers, developers and teams.",
    imagePath: "/images/adobe.jpg",
  },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  for (const u of users) {
    if (!(await User.findOne({ email: u.email }))) await new User(u).save();
  }
  console.log("Users seeded.");

  if ((await Company.countDocuments()) === 0) {
    await Company.insertMany(companies);
    console.log("Companies seeded.");
  } else {
    console.log("Companies already exist, skipping.");
  }

  await mongoose.disconnect();
})();