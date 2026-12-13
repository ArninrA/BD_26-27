module.exports = (sequelize, Sequelize) => {
    const PaintingGroup = sequelize.define("paintingGroup", {
        IdGroup: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: 'IdGroup'
        },
        Name: {
            type: Sequelize.STRING(50),
            allowNull: false,
            unique: true,
            field: 'Name'
        },
        IdBaseGrp: {
            type: Sequelize.INTEGER,
            allowNull: true,
            field: 'IdBaseGrp'
        },
        Description: {
            type: Sequelize.STRING(256),
            allowNull: true,
            field: 'Description'
        }
    }, {
        timestamps: false
    });

    // Связь: Группа включает подгруппы (сама себя)
    PaintingGroup.hasMany(PaintingGroup, { foreignKey: 'IdBaseGrp', as: 'SubGroups' });

    return PaintingGroup;
};