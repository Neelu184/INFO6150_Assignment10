const validateUser = (req, res, next) => {
  const { fullName, email, password } = req.body;

  // Check required fields
  if (!fullName || !email || !password) {
    return res.status(400).json({
      error: "All fields are required.",
    });
  }

  // Validate full name
  if (!/^[A-Za-z\s]+$/.test(fullName.trim())) {
    return res.status(400).json({
      error: "Full name must contain only alphabetic characters.",
    });
  }

  // Validate email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      error: "Please provide a valid email address.",
    });
  }

  // Validate strong password
  const strongPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

  if (!strongPassword.test(password)) {
    return res.status(400).json({
      error:
        "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character.",
    });
  }
const { fullName, email, password, type } = req.body;

if (!fullName || !email || !password || !type) {
  return res.status(400).json({ error: "All fields are required." });
}

// ...existing checks...

if (!["admin", "employee"].includes(type)) {
  return res.status(400).json({
    error: "Type must be either 'admin' or 'employee'.",
  });
}
  next();
};

module.exports = validateUser;