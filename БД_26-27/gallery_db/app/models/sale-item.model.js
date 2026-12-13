module.exports = (sequelize, Sequelize) => {
    const SaleItem = sequelize.define("saleItem", {
        IdSale: { type: Sequelize.INTEGER, primaryKey: true },
        IdPainting: { type: Sequelize.INTEGER, primaryKey: true },
        Price: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
        Discount: { type: Sequelize.DECIMAL(10, 2), allowNull: true }
    }, { timestamps: false });
    return SaleItem;
};