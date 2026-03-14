const express = require("express");
const router = express.Router();

const { handleMailAlert } = require("../utils/alertManager");

router.post("/mail-detected", handleMailAlert);

module.exports = router;