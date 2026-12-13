const db = require("../models");
const SaleItem = db.saleItem;

exports.create = (req, res) => {
    SaleItem.create(req.body)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.findAll = (req, res) => {
    SaleItem.findAll()
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.findOne = (req, res) => {
    SaleItem.findByPk(req.params.id)
        .then(data => { if (data) res.send(data); else res.status(404).send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.update = (req, res) => {
    SaleItem.update(req.body, { where: { IdSale: req.params.id } })
        .then(num => { if (num == 1) res.send({ message: "Updated" }); else res.send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.delete = (req, res) => {
    SaleItem.destroy({ where: { IdSale: req.params.id } })
        .then(num => { if (num == 1) res.send({ message: "Deleted" }); else res.send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.deleteAll = (req, res) => {
    SaleItem.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `${nums} deleted` }))
        .catch(err => res.status(500).send({ message: err.message }));
};