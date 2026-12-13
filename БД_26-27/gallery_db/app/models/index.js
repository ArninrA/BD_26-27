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

// 1. Импорт всех моделкй
db.paintingGroup = require("./painting-group.model.js")(sequelize, Sequelize);
db.painting = require("./painting.model.js")(sequelize, Sequelize);
db.pricelist = require("./pricelist.model.js")(sequelize, Sequelize);
db.pricelistItem = require("./pricelist-item.model.js")(sequelize, Sequelize);
db.employee = require("./employee.model.js")(sequelize, Sequelize);
db.sale = require("./sale.model.js")(sequelize, Sequelize);
db.saleItem = require("./sale-item.model.js")(sequelize, Sequelize);
db.excursion = require("./excursion.model.js")(sequelize, Sequelize);
db.ticket = require("./ticket.model.js")(sequelize, Sequelize);

// 2. Настройка связей (Foreign Keys)
// Группы и Картины
db.paintingGroup.hasMany(db.painting, { foreignKey: 'IdGroup' });
db.painting.belongsTo(db.paintingGroup, { foreignKey: 'IdGroup' });

// Прайс-листы
db.pricelist.hasMany(db.pricelistItem, { foreignKey: 'IdPricelist' });
db.pricelistItem.belongsTo(db.pricelist, { foreignKey: 'IdPricelist' });
db.painting.hasMany(db.pricelistItem, { foreignKey: 'IdPainting' });
db.pricelistItem.belongsTo(db.painting, { foreignKey: 'IdPainting' });

// Продажи
db.sale.hasMany(db.saleItem, { foreignKey: 'IdSale' });
db.saleItem.belongsTo(db.sale, { foreignKey: 'IdSale' });
db.painting.hasMany(db.saleItem, { foreignKey: 'IdPainting' });
db.saleItem.belongsTo(db.painting, { foreignKey: 'IdPainting' });
db.employee.hasMany(db.sale, { foreignKey: 'IdSeller', as: 'Seller' });
db.sale.belongsTo(db.employee, { foreignKey: 'IdSeller', as: 'Seller' });
db.employee.hasMany(db.sale, { foreignKey: 'IdCashier', as: 'Cashier' });
db.sale.belongsTo(db.employee, { foreignKey: 'IdCashier', as: 'Cashier' });
db.employee.hasMany(db.sale, { foreignKey: 'IdController', as: 'Controller' });
db.sale.belongsTo(db.employee, { foreignKey: 'IdController', as: 'Controller' });
db.pricelist.hasMany(db.sale, { foreignKey: 'IdPricelist' });
db.sale.belongsTo(db.pricelist, { foreignKey: 'IdPricelist' });

// Экскурсии и Билеты
db.employee.hasMany(db.excursion, { foreignKey: 'IdGuide' });
db.excursion.belongsTo(db.employee, { foreignKey: 'IdGuide' });
db.excursion.hasMany(db.ticket, { foreignKey: 'IdExcursion' });
db.ticket.belongsTo(db.excursion, { foreignKey: 'IdExcursion' });
db.sale.hasMany(db.ticket, { foreignKey: 'IdSale' });
db.ticket.belongsTo(db.sale, { foreignKey: 'IdSale' });

module.exports = db;