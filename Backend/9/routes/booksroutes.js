const express = require("express");

const router = express.Router();

const {
  getallbooks,
  getabookbyid,
  addbook,
  updatebook,
  deletebook,
} = require("../controllers/bookcontroller.js");

router.get("/", getallbooks);
router.get("/:id", getabookbyid);
router.post("/", addbook);
router.put("/:id", updatebook);
router.delete("/:id", deletebook);

module.exports = router;
