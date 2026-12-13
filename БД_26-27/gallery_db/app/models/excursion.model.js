module.exports = (sequelize, Sequelize) => {
    const Excursion = sequelize.define("excursion", {
        IdExcursion: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
        IdGuide: { type: Sequelize.INTEGER, allowNull: false },
        Theme: { type: Sequelize.STRING(50), allowNull: false },
        ExDate: { type: Sequelize.DATEONLY, allowNull: false },
        StartTime: { type: Sequelize.TIME, allowNull: false },
        Duration: { type: Sequelize.INTEGER, allowNull: false },
        TicketPrice: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
        MaxParticipants: { type: Sequelize.INTEGER, allowNull: false }
    }, { timestamps: false });
    return Excursion;
};