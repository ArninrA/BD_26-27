const db = require("../models");
const Sale = db.sale;
const { QueryTypes } = require('sequelize');

exports.create = (req, res) => {
    Sale.create(req.body).then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};
exports.findAll = (req, res) => {
    Sale.findAll().then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};
exports.findOne = (req, res) => {
    Sale.findByPk(req.params.id).then(data => { if (data) res.send(data); else res.status(404).send({ message: "Not found" }); }).catch(err => res.status(500).send({ message: err.message }));
};
exports.update = (req, res) => {
    Sale.update(req.body, { where: { IdSale: req.params.id } }).then(num => { if (num == 1) res.send({ message: "Updated" }); else res.send({ message: "Not found" }); }).catch(err => res.status(500).send({ message: err.message }));
};
exports.delete = (req, res) => {
    Sale.destroy({ where: { IdSale: req.params.id } }).then(num => { if (num == 1) res.send({ message: "Deleted" }); else res.send({ message: "Not found" }); }).catch(err => res.status(500).send({ message: err.message }));
};
exports.deleteAll = (req, res) => {
    Sale.destroy({ where: {}, truncate: false }).then(nums => res.send({ message: `${nums} deleted` })).catch(err => res.status(500).send({ message: err.message }));
};

// 5. Ïîëó÷èòü ÔÈÎ ïğîäàâöà ïî ID ïğîäàæè
exports.getSellerBySaleId = (req, res) => {
    db.sequelize.query(
        `SELECT e."FullName" FROM "employees" e JOIN "sales" s ON e."IdEmployee" = s."IdSeller" WHERE s."IdSale" = :id`,
        { replacements: { id: req.params.id }, type: QueryTypes.SELECT }
    ).then(result => {
        if (result.length > 0) res.send(result[0]);
        else res.status(404).send({ message: "Not found" });
    }).catch(err => res.status(500).send({ message: err.message }));
};

// 6. Ïîëó÷èòü îáùóş âûğó÷êó ïî ïğàéñ-ëèñòó
exports.getTotalRevenueByPricelist = (req, res) => {
    db.sequelize.query(
        `SELECT SUM(si."Price" - COALESCE(si."Discount", 0)) as total FROM "saleItems" si JOIN "sales" s ON si."IdSale" = s."IdSale" WHERE s."IdPricelist" = :id`,
        { replacements: { id: req.params.id }, type: QueryTypes.SELECT }
    ).then(result => res.send(result[0])).catch(err => res.status(500).send({ message: err.message }));
};