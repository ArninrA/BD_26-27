module.exports = app => {
    const controller = require("../controllers/pricelistitem.controller.js");
    var router = require("express").Router();

    /**
     * @swagger
     * /api/pricelist-items:
     *   get:
     *     summary: Retrieve a list of pricelist items
     *     responses:
     *       200:
     *         description: A list of pricelist items
     */
    router.get("/", controller.findAll);

    /**
     * @swagger
     * /api/pricelist-items:
     *   post:
     *     summary: Create a new pricelist item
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
     *               IdPainting:
     *                 type: integer
     *                 example: 1
     *               Price:
     *                 type: number
     *                 format: float
     *                 example: 15000.00
     *     responses:
     *       201:
     *         description: Pricelist item created
     */
    router.post("/", controller.create);

    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/pricelist-items', router);
};