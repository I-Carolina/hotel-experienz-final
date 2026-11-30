require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const habitacionesRoutes = require("./routes/habitacionesRoutes");

const app = express();

const climaRoutes =
require("./routes/climaRoutes");

const errorHandler =
require("./middleware/errorHandler");

app.use(cors({
    origin: [
        "https://glittery-florentine-8bea1e.netlify.app",
        /^https:\/\/[a-z0-9-]+--glittery-florentine-8bea1e\.netlify\.app$/
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/habitaciones", habitacionesRoutes);
app.use("/api/clima", climaRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
    res.send("API Hotel Experienz funcionando");
});

app.listen(process.env.PORT, () => {
    console.log(`Servidor en puerto ${process.env.PORT}`);
});