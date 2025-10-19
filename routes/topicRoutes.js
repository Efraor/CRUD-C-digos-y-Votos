const express = require("express");
const router = express.Router();
const topicController = require("../controllers/topicController");

router.route("/")
    .get(topicController.listTopics)
    .post(topicController.create);

router.route("/:id")
    .put(topicController.update)
    .delete(topicController.remove);


router.get("/new", topicController.showNewForm);
router.get("/:id/edit", topicController.showEditForm);


router.post("/:id/vote", topicController.vote);
router.get("/:id/links", topicController.showLinks);

module.exports = router;
