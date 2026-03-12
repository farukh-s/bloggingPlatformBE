const express = require("express");

const { getBlog } = require("./Controllers/blogControll");

const router = express.Router();

router.get("/getblog", getBlog);

module.exports = router;
