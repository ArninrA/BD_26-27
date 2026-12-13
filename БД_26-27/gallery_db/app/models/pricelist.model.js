module.exports = (sequelize, Sequelize) => {
    const Pricelist = sequelize.define("pricelist", {
        IdPricelist: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
        PLDate: { type: Sequelize.DATEONLY, allowNull: false },
        Category: { type: Sequelize.STRING(50), allowNull: false }
    }, { timestamps: false });
    return Pricelist;
};