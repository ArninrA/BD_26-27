module.exports = app => {
    const controller = require("../controllers/painting.controller.js");
    var router = require("express").Router();

    /**
     * @swagger
     * /api/paintings/with-groups/all:
     *   get:
     *     summary: Retrieve all paintings with group names
     *     responses:
     *       200:
     *         description: List of paintings with groups
     */
    router.get("/with-groups/all", controller.getAllPaintingsWithGroups);

    /**
     * @swagger
     * /api/paintings:
     *   post:
     *     summary: Create a new painting
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               Name:
     *                 type: string
     *                 example: "Впечатление. Восход"
     *               InventoryNo:
     *                 type: string
     *                 example: "INV-001"
     *               IdGroup:
     *                 type: integer
     *                 example: 1
     *               Author:
     *                 type: string
     *                 example: "Клод Моне"
     *               Technique:
     *                 type: string
     *                 example: "Холст, масло"
     *     responses:
     *       201:
     *         description: Painting created
     */
    router.post("/", controller.create);

    router.get("/search/by-group", controller.findPaintingsByGroupName);
    router.get("/:id/groupname", controller.getGroupNameByPaintingId);
    router.get("/:id/fullgroup", controller.getFullGroupByPaintingId);
    router.get("/", controller.findAll);
    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/paintings', router);
};