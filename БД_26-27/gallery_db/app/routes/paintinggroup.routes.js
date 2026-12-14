module.exports = app => {
    const controller = require("../controllers/paintinggroup.controller.js");
    var router = require("express").Router();

    /**
     * @swagger
     * /api/painting-groups:
     *   get:
     *     summary: Retrieve a list of painting groups
     *     responses:
     *       200:
     *         description: A list of groups
     */
    router.get("/", controller.findAll);

    /**
     * @swagger
     * /api/painting-groups:
     *   post:
     *     summary: Create a new painting group
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               Name:
     *                 type: string
     *                 example: "Импрессионизм"
     *               Description:
     *                 type: string
     *                 example: "Свет и воздух"
     *     responses:
     *       201:
     *         description: Group created
     */
    router.post("/", controller.create);

    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/painting-groups', router);
};