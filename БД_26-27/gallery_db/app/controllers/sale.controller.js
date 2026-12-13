const db = require("../models");
const Sale = db.sale;

exports.create = (req, res) => {
    Sale.create(req.body)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.findAll = (req, res) => {
    Sale.findAll()
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.findOne = (req, res) => {
    Sale.findByPk(req.params.id)
        .then(data => { if (data) res.send(data); else res.status(404).send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.update = (req, res) => {
    Sale.update(req.body, { where: { IdSale: req.params.id } })
        .then(num => { if (num == 1) res.send({ message: "Updated" }); else res.send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.delete = (req, res) => {
    Sale.destroy({ where: { IdSale: req.params.id } })
        .then(num => { if (num == 1) res.send({ message: "Deleted" }); else res.send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.deleteAll = (req, res) => {
    Sale.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `${nums} deleted` }))
        .catch(err => res.status(500).send({ message: err.message }));
};