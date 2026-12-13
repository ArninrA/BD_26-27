const db = require("../models");
const Excursion = db.excursion;

exports.create = (req, res) => {
    Excursion.create(req.body)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.findAll = (req, res) => {
    Excursion.findAll()
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.findOne = (req, res) => {
    Excursion.findByPk(req.params.id)
        .then(data => { if (data) res.send(data); else res.status(404).send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.update = (req, res) => {
    Excursion.update(req.body, { where: { IdExcursion: req.params.id } })
        .then(num => { if (num == 1) res.send({ message: "Updated" }); else res.send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.delete = (req, res) => {
    Excursion.destroy({ where: { IdExcursion: req.params.id } })
        .then(num => { if (num == 1) res.send({ message: "Deleted" }); else res.send({ message: "Not found" }); })
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.deleteAll = (req, res) => {
    Excursion.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `${nums} deleted` }))
        .catch(err => res.status(500).send({ message: err.message }));
};