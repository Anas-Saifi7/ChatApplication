const router = require("express").Router();
const { sendMessage, getMessages } = require("../controllers/message.controller");

router.post("/", sendMessage);
router.get("/:sender/:receiver", getMessages);

module.exports = router;
