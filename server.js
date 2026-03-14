require("dotenv").config();

const express = require("express");
const mailRoutes = require("./routes/mailRoutes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api", mailRoutes);

// Health check route
app.get("/", (req, res) => {
    res.send("Mail Alert Backend Running");
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});