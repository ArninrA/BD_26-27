module.exports = app => {
    const controller = require("../controllers/employee.controller.js");
    var router = require("express").Router();

    /**
     * @swagger
     * /api/employees:
     *   get:
     *     summary: Retrieve a list of employees
     *     responses:
     *       200:
     *         description: A list of employees
     */
    router.get("/", controller.findAll);

    /**
     * @swagger
     * /api/employees:
     *   post:
     *     summary: Create a new employee
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               FullName:
     *                 type: string
     *                 example: "Иванов Иван Иванович"
     *               Position:
     *                 type: string
     *                 example: "Продавец"
     *     responses:
     *       201:
     *         description: Employee created
     */
    router.post("/", controller.create);

    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/employees', router);
};