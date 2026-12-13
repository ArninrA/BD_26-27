require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./models");

db.sequelize.sync().then(() => {
    console.log("Synced db.");
}).catch((err) => {
    console.log("Failed to sync db: " + err.message);
});

app.get("/", (req, res) => {
    res.json({ message: "Welcome to Painting Gallery API." });
});

require("./routes/paintinggroup.routes")(app);
require("./routes/painting.routes")(app);
require("./routes/employee.routes")(app);
require("./routes/pricelist.routes")(app);
require("./routes/pricelistitem.routes")(app);
require("./routes/sale.routes")(app);
require("./routes/saleitem.routes")(app);
require("./routes/excursion.routes")(app);
require("./routes/ticket.routes")(app);

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});