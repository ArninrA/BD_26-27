const db = require("../models");
const Painting = db.painting;
const { QueryTypes } = require('sequelize');

exports.create = (req, res) => {
    Painting.create(req.body).then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};
exports.findAll = (req, res) => {
    Painting.findAll().then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};
exports.findOne = (req, res) => {
    Painting.findByPk(req.params.id).then(data => { if (data) res.send(data); else res.status(404).send({ message: "Not found" }); }).catch(err => res.status(500).send({ message: err.message }));
};
exports.update = (req, res) => {
    Painting.update(req.body, { where: { IdPainting: req.params.id } }).then(num => { if (num == 1) res.send({ message: "Updated" }); else res.send({ message: "Not found" }); }).catch(err => res.status(500).send({ message: err.message }));
};
exports.delete = (req, res) => {
    Painting.destroy({ where: { IdPainting: req.params.id } }).then(num => { if (num == 1) res.send({ message: "Deleted" }); else res.send({ message: "Not found" }); }).catch(err => res.status(500).send({ message: err.message }));
};
exports.deleteAll = (req, res) => {
    Painting.destroy({ where: {}, truncate: false }).then(nums => res.send({ message: `${nums} deleted` })).catch(err => res.status(500).send({ message: err.message }));
};

// 1. Получить название группы по ID картины
exports.getGroupNameByPaintingId = (req, res) => {
    db.sequelize.query(
        `SELECT pg."Name" FROM "painting_groups" pg JOIN "paintings" p ON pg."IdGroup" = p."IdGroup" WHERE p."IdPainting" = :id`,
        { replacements: { id: req.params.id }, type: QueryTypes.SELECT }
    ).then(result => {
        if (result.length > 0) res.send({ name: result[0].Name });
        else res.status(404).send({ message: "Not found" });
    }).catch(err => res.status(500).send({ message: err.message }));
};

// 2. Получить всю информацию о группе по ID картины
exports.getFullGroupByPaintingId = (req, res) => {
    db.sequelize.query(
        `SELECT pg.* FROM "painting_groups" pg JOIN "paintings" p ON pg."IdGroup" = p."IdGroup" WHERE p."IdPainting" = :id`,
        { model: db.paintingGroup, mapToModel: true, replacements: { id: req.params.id }, type: QueryTypes.SELECT }
    ).then(result => { res.send(result[0]); }).catch(err => res.status(500).send({ message: err.message }));
};

// 3. Все картины с названиями групп
exports.getAllPaintingsWithGroups = (req, res) => {
    db.sequelize.query(
        `SELECT p."Name" as paintingName, pg."Name" as groupName FROM "paintings" p LEFT JOIN "painting_groups" pg ON p."IdGroup" = pg."IdGroup"`,
        { type: QueryTypes.SELECT }
    ).then(result => res.send(result)).catch(err => res.status(500).send({ message: err.message }));
};

// 4. Поиск картин по названию группы
exports.findPaintingsByGroupName = (req, res) => {
    db.sequelize.query(
        `SELECT p.* FROM "paintings" p JOIN "painting_groups" pg ON p."IdGroup" = pg."IdGroup" WHERE pg."Name" ILIKE :groupName`,
        { model: db.painting, mapToModel: true, replacements: { groupName: `%${req.query.name}%` }, type: QueryTypes.SELECT }
    ).then(result => res.send(result)).catch(err => res.status(500).send({ message: err.message }));
};