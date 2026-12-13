const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    port: dbConfig.port,
    pool: dbConfig.pool,
    logging: false
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// 1. Импорт моделей
db.paintingGroup = require("./painting-group.model.js")(sequelize, Sequelize);
db.painting = require("./painting.model.js")(sequelize, Sequelize);
db.pricelist = require("./pricelist.model.js")(sequelize, Sequelize);
db.pricelistItem = require("./pricelist-item.model.js")(sequelize, Sequelize);
db.employee = require("./employee.model.js")(sequelize, Sequelize);
db.sale = require("./sale.model.js")(sequelize, Sequelize);
db.saleItem = require("./sale-item.model.js")(sequelize, Sequelize);
db.excursion = require("./excursion.model.js")(sequelize, Sequelize);
db.ticket = require("./ticket.model.js")(sequelize, Sequelize);

// 2. Вызов файла со связями
require("./references.model.js")(db);

module.exports = db;