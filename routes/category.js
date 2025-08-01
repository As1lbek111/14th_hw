const express = require("express");
const Category = require("../models/category");
const auth = require("../middlewares/auth");
const api = express.Router();

api.get("/", async (req, res) => {
  const data = await Category.find();
  res.json(data);
});

api.post("/", auth, async (req, res) => {
  const newCat = new Category(req.body);
  await newCat.save();
  res.json(newCat);
});
