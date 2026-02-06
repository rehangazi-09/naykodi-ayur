const express = require("express");
const Product = require("../models/Product");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", async (_, res) => {
  res.json(await Product.find());
});

router.post("/", auth("admin"), async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

module.exports = router;
