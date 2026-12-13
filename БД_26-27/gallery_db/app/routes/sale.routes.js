module.exports = app => {
    const controller = require("../controllers/sale.controller.js");
    var router = require("express").Router();

    router.get("/:id/seller", controller.getSellerBySaleId);
    router.get("/pricelist/:id/revenue", controller.getTotalRevenueByPricelist);

    router.post("/", controller.create);
    router.get("/", controller.findAll);
    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/sales', router);
};