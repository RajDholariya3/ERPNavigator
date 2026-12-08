
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(helmet());
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "ERPNavigator API is running successfully!"
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        application: "ERPNavigator"
    });
});

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`ERPNavigator Server running on port ${PORT}`);
});
