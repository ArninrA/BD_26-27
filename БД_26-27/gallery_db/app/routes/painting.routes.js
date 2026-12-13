module.exports = app => {
    const controller = require("../controllers/painting.controller.js");
    var router = require("express").Router();

    // ВАЖНО: Кастомные роуты должны быть ДО /:id !
    router.get("/with-groups/all", controller.getAllPaintingsWithGroups);
    router.get("/search/by-group", controller.findPaintingsByGroupName);
    router.get("/:id/groupname", controller.getGroupNameByPaintingId);
    router.get("/:id/fullgroup", controller.getFullGroupByPaintingId);

    router.post("/", controller.create);
    router.get("/", controller.findAll);
    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);

    app.use('/api/paintings', router);
};