
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const supabase = require("./config/supabase");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Maths Learning Website API is Running!");
});

// Health check
app.get("/api/health", async (req, res) => {
    try {
        const { error } = await supabase
            .from("notes")
            .select("id")
            .limit(1);

        if (error) throw error;

        res.status(200).json({
            server: "Running",
            database: "Connected",
            message: "Supabase connection successful!"
        });

    } catch (error) {
        console.error("Supabase Error:", error.message);

        res.status(500).json({
            server: "Running",
            database: "Connection Failed",
            error: error.message
        });
    }
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
