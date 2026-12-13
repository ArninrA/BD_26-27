module.exports = (sequelize, Sequelize) => {
    const Painting = sequelize.define("painting", {
        IdPainting: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: 'IdPainting'
        },
        Name: { type: Sequelize.STRING(50), allowNull: false, field: 'Name' },
        InventoryNo: { type: Sequelize.STRING(40), allowNull: false, unique: true, field: 'InventoryNo' },
        IdGroup: { type: Sequelize.INTEGER, allowNull: false, field: 'IdGroup' },
        Author: { type: Sequelize.STRING(50), allowNull: false, field: 'Author' },
        Technique: { type: Sequelize.STRING(50), allowNull: false, field: 'Technique' },
        CreationYear: { type: Sequelize.INTEGER, allowNull: true, field: 'CreationYear' },
        Description: { type: Sequelize.STRING(256), allowNull: true, field: 'Description' }
    }, {
        timestamps: false
    });

    return Painting;
};