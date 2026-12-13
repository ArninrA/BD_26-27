module.exports = (sequelize, Sequelize) => {
    const Employee = sequelize.define("employee", {
        IdEmployee: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
        FullName: { type: Sequelize.STRING(50), allowNull: false, unique: true },
        Position: { type: Sequelize.STRING(50), allowNull: false }
    }, { timestamps: false });
    return Employee;
};