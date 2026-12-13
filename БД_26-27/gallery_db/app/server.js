require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Подключение к БД
const db = require("./models");
db.sequelize.sync().then(() => {
    console.log("Synced db.");
}).catch((err) => {
    console.log("Failed to sync db: " + err.message);
});

// Простой роут для проверки
app.get("/", (req, res) => {
    res.json({ message: "Welcome to Painting Gallery API." });
});

// РЕГИСТРАЦИЯ МАРШРУТОВ (API)
require("./routes/paintinggroup.routes")(app);

// Запуск сервера
const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});