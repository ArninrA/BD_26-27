module.exports = app => {
    const controller = require("../controllers/ticket.controller.js");
    var router = require("express").Router();

    /**
     * @swagger
     * /api/tickets:
     *   get:
     *     summary: Retrieve a list of tickets
     *     responses:
     *       200:
     *         description: A list of tickets
     */
    router.get("/", controller.findAll);

    /**
     * @swagger
     * /api/tickets:
     *   post:
     *     summary: Create a new ticket
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               IdExcursion:
     *                 type: integer
     *                 example: 1
     *               IdSale:
     *                 type: integer
     *                 example: 1
     *               Price:
     *                 type: number
     *                 format: float
     *                 example: 500.00
     *     responses:
     *       201:
     *         description: Ticket created
     */
    router.post("/", controller.create);

    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/tickets', router);
};