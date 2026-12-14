module.exports = app => {
    const controller = require("../controllers/pricelist.controller.js");
    var router = require("express").Router();

    /**
     * @swagger
     * /api/pricelists:
     *   get:
     *     summary: Retrieve a list of pricelists
     *     responses:
     *       200:
     *         description: A list of pricelists
     */
    router.get("/", controller.findAll);

    /**
     * @swagger
     * /api/pricelists:
     *   post:
     *     summary: Create a new pricelist
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               PLDate:
     *                 type: string
     *                 format: date
     *                 example: "2026-12-14"
     *               Category:
     *                 type: string
     *                 example: "Рождественская распродажа"
     *     responses:
     *       201:
     *         description: Pricelist created
     */
    router.post("/", controller.create);

    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/pricelists', router);
};