const express = require("express");
const router = express.Router();
const linkController = require("../controllers/linkController");

router.post("/", linkController.create);
router.put("/:id", linkController.update);
router.delete("/:id", linkController.remove);
router.post("/:id/vote", linkController.vote);

module.exports = router;
