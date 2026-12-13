const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    port: dbConfig.port,
    pool: dbConfig.pool,
    logging: false,
    define: {
        underscored: true // <--- ÂÎÒ ÝÒÀ ÑÒÐÎÊÀ
    },
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// 1. Èìïîðò ìîäåëåé
db.paintingGroup = require("./painting-group.model.js")(sequelize, Sequelize);
db.painting = require("./painting.model.js")(sequelize, Sequelize);
db.pricelist = require("./pricelist.model.js")(sequelize, Sequelize);
db.pricelistItem = require("./pricelist-item.model.js")(sequelize, Sequelize);
db.employee = require("./employee.model.js")(sequelize, Sequelize);
db.sale = require("./sale.model.js")(sequelize, Sequelize);
db.saleItem = require("./sale-item.model.js")(sequelize, Sequelize);
db.excursion = require("./excursion.model.js")(sequelize, Sequelize);
db.ticket = require("./ticket.model.js")(sequelize, Sequelize);

// 2. Âûçîâ ôàéëà ñî ñâÿçÿìè
require("./references.model.js")(db);

module.exports = db;