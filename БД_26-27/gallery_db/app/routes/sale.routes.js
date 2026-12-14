module.exports = app => {
    const controller = require("../controllers/sale.controller.js");
    var router = require("express").Router();

    /**
     * @swagger
     * /api/sales:
     *   get:
     *     summary: Retrieve a list of sales
     *     responses:
     *       200:
     *         description: A list of sales
     */
    router.get("/", controller.findAll);

    /**
     * @swagger
     * /api/sales:
     *   post:
     *     summary: Create a new sale
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               IdPricelist:
     *                 type: integer
     *                 example: 1
     *               IdSeller:
     *                 type: integer
     *                 example: 1
     *               SaleDate:
     *                 type: string
     *                 format: date
     *                 example: "2026-12-14"
     *               ExtractTime:
     *                 type: string
     *                 example: "21:00:00"
     *     responses:
     *       201:
     *         description: Sale created
     */
    router.post("/", controller.create);

    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/sales', router);
};