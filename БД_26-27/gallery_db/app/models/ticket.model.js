module.exports = (sequelize, Sequelize) => {
    const Ticket = sequelize.define("ticket", {
        IdTicket: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
        IdExcursion: { type: Sequelize.INTEGER, allowNull: false },
        IdSale: { type: Sequelize.INTEGER, allowNull: true },
        Price: { type: Sequelize.DECIMAL(10, 2), allowNull: false }
    }, { timestamps: false });
    return Ticket;
};