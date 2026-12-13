module.exports = (sequelize, Sequelize) => {
    const Sale = sequelize.define("sale", {
        IdSale: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
        IdPricelist: { type: Sequelize.INTEGER, allowNull: false },
        IdSeller: { type: Sequelize.INTEGER, allowNull: false },
        IdCashier: { type: Sequelize.INTEGER, allowNull: true },
        IdController: { type: Sequelize.INTEGER, allowNull: true },
        SaleDate: { type: Sequelize.DATEONLY, allowNull: false },
        ExtractTime: { type: Sequelize.TIME, allowNull: false },
        PaymentTime: { type: Sequelize.TIME, allowNull: true },
        ReceiptTime: { type: Sequelize.TIME, allowNull: true }
    }, { timestamps: false });
    return Sale;
};