require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const users = [
  { fullName: "Admin User", email: "admin@example.com", password: "Admin@1234", type: "admin" },
  { fullName: "Employee User", email: "employee@example.com", password: "Employee@1234", type: "employee" },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  for (const u of users) {
    if (!(await User.findOne({ email: u.email }))) await new User(u).save();
  }
  console.log("Users seeded.");
  await mongoose.disconnect();
})();