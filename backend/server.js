require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const cors = require("cors");
const companyRoutes = require("./routes/companyRoutes");
const { getAllUsers } = require("./controllers/userController");
const jobRoutes = require("./routes/jobRoutes");
const app = express();
app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/images", express.static("images"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// Connect to MongoDB
connectDB();

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Assignment 8 API is running!",
  });
});

// User routes
app.use("/user", userRoutes);
app.use("/company", companyRoutes);
app.get("/users", getAllUsers);
app.use("/jobs", jobRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle image upload and validation errors
app.use((err, req, res, next) => {
  if (err.status === 400) {
    return res.status(400).json({
      error: err.message,
    });
  }

  console.error(err);
  return res.status(500).json({
    error: "Internal server error.",
  });
});