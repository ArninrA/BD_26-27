module.exports = (sequelize, Sequelize) => {
    const PricelistItem = sequelize.define("pricelistItem", {
        IdPricelist: { type: Sequelize.INTEGER, primaryKey: true },
        IdPainting: { type: Sequelize.INTEGER, primaryKey: true },
        Price: { type: Sequelize.DECIMAL(10, 2), allowNull: false }
    }, { timestamps: false });
    return PricelistItem;
};