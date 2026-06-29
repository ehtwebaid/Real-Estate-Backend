const express = require("express");
const router = express.Router();
const path = require('path');
const AuthMiddleware = require("../app/middleware/AuthMiddleware");
const AuthController = require("../app/controllers/api/AuthController");
/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: User Login
 *     tags:
 *       - Authentication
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
 *                 example: testagent@yopmail.com
 *               password:
 *                 type: string
 *                 example: test123
 *     responses:
 *       200:
 *         description: Login Success
 */
router.post("/login",AuthController.login);



module.exports = router;
