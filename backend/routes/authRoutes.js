
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const supabase = require("../config/supabase");

const router = express.Router();

// ======================================
// STUDENT REGISTRATION
// POST /api/auth/register
// ======================================

router.post("/register", async (req, res) => {
    try {
        const {
            full_name,
            email,
            password,
            student_level
        } = req.body;

        // Validate required fields
        if (!full_name || !email || !password || !student_level) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all fields."
            });
        }

        const name = full_name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        // Validate name
        if (name.length < 3) {
            return res.status(400).json({
                success: false,
                message: "Name must contain at least 3 characters."
            });
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        // Validate password
        if (password.length < 8 || password.length > 72) {
            return res.status(400).json({
                success: false,
                message: "Password must contain between 8 and 72 characters."
            });
        }

        // Validate student level
        if (!["OL", "AL"].includes(student_level)) {
            return res.status(400).json({
                success: false,
                message: "Please select O/L or A/L."
            });
        }

        // Check existing email
        const { data: existingStudent, error: searchError } =
            await supabase
                .from("students")
                .select("id")
                .eq("email", normalizedEmail)
                .maybeSingle();

        if (searchError) {
            throw searchError;
        }

        if (existingStudent) {
            return res.status(409).json({
                success: false,
                message: "This email is already registered."
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 12);

        // Insert student into Supabase
        const { data: student, error: insertError } =
            await supabase
                .from("students")
                .insert({
                    full_name: name,
                    email: normalizedEmail,
                    password_hash: passwordHash,
                    student_level: student_level
                })
                .select("id, full_name, email, student_level, is_active, created_at")
                .single();

        if (insertError) {
            if (insertError.code === "23505") {
                return res.status(409).json({
                    success: false,
                    message: "This email is already registered."
                });
            }

            throw insertError;
        }

        return res.status(201).json({
            success: true,
            message: "Registration successful! You can now log in.",
            student
        });

    } catch (error) {
        console.error("Registration error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Registration failed. Please try again."
        });
    }
});


// ======================================
// STUDENT LOGIN
// POST /api/auth/login
// ======================================

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Find student
        const { data: student, error } = await supabase
            .from("students")
            .select(
                "id, full_name, email, password_hash, student_level, is_active"
            )
            .eq("email", normalizedEmail)
            .maybeSingle();

        if (error) {
            throw error;
        }

        if (!student) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Check active status
        if (!student.is_active) {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive. Please contact the administrator."
            });
        }

        // Compare password
        const passwordMatch = await bcrypt.compare(
            password,
            student.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in .env");
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: student.id,
                email: student.email,
                role: "student",
                student_level: student.student_level
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Return login response
        return res.status(200).json({
            success: true,
            message: "Login successful!",
            token,
            user: {
                id: student.id,
                full_name: student.full_name,
                email: student.email,
                student_level: student.student_level,
                role: "student"
            }
        });

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Login failed. Please try again."
        });
    }
});

module.exports = router;
