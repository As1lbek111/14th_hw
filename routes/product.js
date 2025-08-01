const express = require("express");
const Product = require("../models/product");
const auth = require("../middlewares/auth");
const api = express.Router();

api.get("/", async (req, res) => {
  let { page = 1, limit = 5, name } = req.query;
  let filter = {};
  if (name) filter.name = new RegExp(name, "i");
  const data = await Product.find(filter)
    .skip((page - 1) * limit)
    .limit(+limit);
  res.json(data);
});

api.post("/", auth, async (req, res) => {
  let data = req.body;
  if (req.files?.image) {
    let image = req.files.image;
    image.mv(`./uploads/${image.name}`);
    data.image = `/uploads/${image.name}`;
  }
  const newProduct = new Product(data);
  await newProduct.save();
  res.json(newProduct);
});

module.exports = { api };