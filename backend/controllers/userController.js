const fs = require("fs");
const bcrypt = require("bcrypt");
const User = require("../models/User");

// POST /user/create
const createUser = async (req, res) => {
  try {
    const { fullName, email, password, type } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        error: "Email already registered.",
      });
    }

    const user = new User({
      fullName,
      email,
      password,
      type 
    });

    await user.save();

    return res.status(201).json({
      message: "User created successfully.",
    });
  } catch (error) {
    console.error("Create user error:", error.message);

    return res.status(400).json({
      error: "Validation failed.",
    });
  }
};

// PUT /user/edit
const updateUser = async (req, res) => {
  try {
    const { email, fullName, password } = req.body;

    if (!email || (!fullName && !password)) {
      return res.status(400).json({
        error: "Email and at least one field to update are required.",
      });
    }

    const user = await User.findOne({ email });

if (!user) {
  if (req.file) fs.unlinkSync(req.file.path);
  return res.status(404).json({ error: "User not found." });
}

if (user.imagePath) {
  if (req.file) fs.unlinkSync(req.file.path);
  return res.status(400).json({
    error: "Image already exists for this user.",
  });
}

    if (fullName !== undefined) {
      if (!/^[A-Za-z\s]+$/.test(fullName.trim())) {
        return res.status(400).json({
          error: "Full name must contain only alphabetic characters.",
        });
      }
      user.fullName = fullName;
    }

    if (password !== undefined) {
      const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

      if (!strongPassword.test(password)) {
        return res.status(400).json({
          error: "Password does not meet security requirements.",
        });
      }
      user.password = password;
    }

    await user.save();

    return res.status(200).json({
      message: "User updated successfully.",
    });
  } catch (error) {
  if (req.file && fs.existsSync(req.file.path)) {
    fs.unlinkSync(req.file.path);
  }

  console.error("Image upload error:", error.message);

  return res.status(500).json({
    error: "Unable to upload image.",
  });
}
};

// DELETE /user/delete
const deleteUser = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        error: "Email is required.",
      });
    }

    const user = await User.findOneAndDelete({ email });

    if (!user) {
      return res.status(404).json({
        error: "User not found.",
      });
    }

    return res.status(200).json({
      message: "User deleted successfully.",
    });
  } catch (error) {
    console.error("Delete user error:", error.message);

    return res.status(400).json({
      error: "Unable to delete user.",
    });
  }
};

// GET /user/getAll
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    return res.status(200).json({
      users,
    });
  } catch (error) {
    console.error("Get all users error:", error.message);

    return res.status(500).json({
      error: "Unable to retrieve users.",
    });
  }
};


// POST /user/uploadImage
const uploadImage = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        error: "Email is required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        error: "User not found.",
      });
    }

    if (user.imagePath) {
      return res.status(400).json({
        error: "Image already exists for this user.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        error: "Image file is required.",
      });
    }

    user.imagePath = "/images/" + req.file.filename;
    await user.save();

    return res.status(201).json({
      message: "Image uploaded successfully.",
      filePath: user.imagePath,
    });

  } catch (error) {
    console.error("Image upload error:", error.message);

    return res.status(500).json({
      error: "Unable to upload image.",
    });
  }
};

// POST /user/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        error: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        error: "Invalid email or password.",
      });
    }

    return res.status(200).json({
      message: "Login successful.",
      user: {
        fullName: user.fullName,
        email: user.email,
        type: user.type,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({
      error: "Unable to login.",
    });
  }
};

// Export all controller functions
module.exports = {
  createUser,
  updateUser,
  deleteUser,
  getAllUsers,
  uploadImage,
  loginUser,
};
