module.exports = app => {
    const controller = require("../controllers/saleitem.controller.js");
    var router = require("express").Router();

    /**
     * @swagger
     * /api/sale-items:
     *   get:
     *     summary: Retrieve a list of sale items
     *     responses:
     *       200:
     *         description: A list of sale items
     */
    router.get("/", controller.findAll);

    /**
     * @swagger
     * /api/sale-items:
     *   post:
     *     summary: Create a new sale item
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               IdSale:
     *                 type: integer
     *                 example: 1
     *               IdPainting:
     *                 type: integer
     *                 example: 1
     *               Price:
     *                 type: number
     *                 format: float
     *                 example: 15000.00
     *               Discount:
     *                 type: number
     *                 format: float
     *                 example: 0.00
     *     responses:
     *       201:
     *         description: Sale item created
     */
    router.post("/", controller.create);

    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/sale-items', router);
};