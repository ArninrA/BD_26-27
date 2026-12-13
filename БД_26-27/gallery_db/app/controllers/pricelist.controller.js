const db = require("../models");
const Pricelist = db.pricelist;

exports.create = (req, res) => {
    Pricelist.create(req.body)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.findAll = (req, res) => {
    Pricelist.findAll()
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.findOne = (req, res) => {
    Pricelist.findByPk(req.params.id)
        .then(data => { if (data) res.send(data); else res.status(404).send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.update = (req, res) => {
    Pricelist.update(req.body, { where: { IdPricelist: req.params.id } })
        .then(num => { if (num == 1) res.send({ message: "Updated" }); else res.send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.delete = (req, res) => {
    Pricelist.destroy({ where: { IdPricelist: req.params.id } })
        .then(num => { if (num == 1) res.send({ message: "Deleted" }); else res.send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.deleteAll = (req, res) => {
    Pricelist.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `${nums} deleted` }))
        .catch(err => res.status(500).send({ message: err.message }));
};