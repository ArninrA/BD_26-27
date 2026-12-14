module.exports = app => {
    const controller = require("../controllers/excursion.controller.js");
    var router = require("express").Router();

    /**
     * @swagger
     * /api/excursions:
     *   get:
     *     summary: Retrieve a list of excursions
     *     responses:
     *       200:
     *         description: A list of excursions
     */
    router.get("/", controller.findAll);

    /**
     * @swagger
     * /api/excursions:
     *   post:
     *     summary: Create a new excursion
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               IdGuide:
     *                 type: integer
     *                 example: 1
     *               Theme:
     *                 type: string
     *                 example: "История искусства"
     *               ExDate:
     *                 type: string
     *                 format: date
     *                 example: "2026-12-15"
     *               StartTime:
     *                 type: string
     *                 example: "12:00:00"
     *               Duration:
     *                 type: integer
     *                 example: 60
     *               TicketPrice:
     *                 type: number
     *                 format: float
     *                 example: 500.00
     *               MaxParticipants:
     *                 type: integer
     *                 example: 20
     *     responses:
     *       201:
     *         description: Excursion created
     */
    router.post("/", controller.create);

    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/excursions', router);
};