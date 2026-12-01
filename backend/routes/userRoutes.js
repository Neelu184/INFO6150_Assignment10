
const express = require("express");
const router = express.Router();

const {
  createUser,
  updateUser,
  deleteUser,
  getAllUsers,
  uploadImage,
  loginUser,
} = require("../controllers/userController");

const validateUser = require("../middleware/validation");
const upload = require("../middleware/upload");

// Create user
/**
 * @swagger
 * /user/create:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - email
 *               - password
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Neelu Ambati
 *               email:
 *                 type: string
 *                 example: neelu@example.com
 *               password:
 *                 type: string
 *                 example: Neelu@123
 *             type: string
 *             example:
 *               fullName: Neelu Ambati
 *               email: neelu@example.com 
 *              password: Neelu@123 
 *              type: admin
 * 
 * 
 *     responses:
 *       201:
 *         description: User created successfully.
 *       400:
 *         description: Validation failed.
 */
router.post("/create", validateUser, createUser);

// Update user
/**
 * @swagger
 * /user/edit:
 *   put:
 *     summary: Update a user's name or password
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: neelu@example.com
 *               fullName:
 *                 type: string
 *                 example: Neelu Updated
 *               password:
 *                 type: string
 *                 example: NewPassword@123
 *     responses:
 *       200:
 *         description: User updated successfully.
 *       400:
 *         description: Validation failed.
 *       404:
 *         description: User not found.
 */
router.put("/edit", updateUser);

// Delete user
/**
 * @swagger
 * /user/delete:
 *   delete:
 *     summary: Delete a user by email
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: neelu@example.com
 *     responses:
 *       200:
 *         description: User deleted successfully.
 *       400:
 *         description: Email is required.
 *       404:
 *         description: User not found.
 */
router.delete("/delete", deleteUser);

// Get all users
/**
 * @swagger
 * /user/getAll:
 *   get:
 *     summary: Retrieve all users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of all users, including hashed passwords.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 users:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       fullName:
 *                         type: string
 *                       email:
 *                         type: string
 *                       password:
 *                         type: string
 */
router.get("/getAll", getAllUsers);

// Upload user image
/**
 * @swagger
 * /user/uploadImage:
 *   post:
 *     summary: Upload one image for a user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - image
 *             properties:
 *               email:
 *                 type: string
 *                 example: neelu@example.com
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Image uploaded successfully.
 *       400:
 *         description: Invalid image or image already exists.
 *       404:
 *         description: User not found.
 */
router.post("/uploadImage", upload.single("image"), uploadImage);

// User Login
/**
 * @swagger
 * /user/login:
 *   post:
 *     summary: Authenticate a user using email and password
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: neelu@example.com
 *               password:
 *                 type: string
 *                 example: Neelu@123
 *     responses:
 *       200:
 *         description: Login successful.
 *       400:
 *         description: Email and password are required.
 *       401:
 *         description: Invalid email or password.
 *       500:
 *         description: Unable to login.
 */
router.post("/login", loginUser);

module.exports = router;
