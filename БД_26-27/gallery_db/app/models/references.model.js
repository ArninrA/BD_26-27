module.exports = (db) => {
    // Связи для Групп и Картин
    db.paintingGroup.belongsTo(db.paintingGroup, { foreignKey: 'IdBaseGrp', as: 'BaseGroup' });
    db.painting.belongsTo(db.paintingGroup, { foreignKey: 'IdGroup' });

    // Связи для Прайс-листов
    db.pricelistItem.belongsTo(db.pricelist, { foreignKey: 'IdPricelist' });
    db.pricelistItem.belongsTo(db.painting, { foreignKey: 'IdPainting' });

    // Связи для Продаж
    db.sale.belongsTo(db.pricelist, { foreignKey: 'IdPricelist' });
    db.sale.belongsTo(db.employee, { foreignKey: 'IdSeller', as: 'Seller' });
    db.sale.belongsTo(db.employee, { foreignKey: 'IdCashier', as: 'Cashier' });
    db.sale.belongsTo(db.employee, { foreignKey: 'IdController', as: 'Controller' });

    // Связи для Товаров в продаже (SaleItem)
    db.saleItem.belongsTo(db.sale, { foreignKey: 'IdSale' });
    db.saleItem.belongsTo(db.painting, { foreignKey: 'IdPainting' });

    // Связи для Экскурсий и Билетов
    db.excursion.belongsTo(db.employee, { foreignKey: 'IdGuide' });
    db.ticket.belongsTo(db.excursion, { foreignKey: 'IdExcursion' });
    db.ticket.belongsTo(db.sale, { foreignKey: 'IdSale' });
};