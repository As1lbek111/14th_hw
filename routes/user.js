const express = require("express");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Joi = require("joi");

const api = express.Router();
const secretKey = "joyboy";

const userSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
});

api.get("/", async (req, res) => {
  const data = await User.find();
  res.json(data);
});

api.post("/", async (req, res) => {
  let { error } = userSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  let data = req.body;
  let user = await User.findOne({ username: data.username });
  if (user) return res.status(409).json({ message: "User already exists" });

  const hash = bcrypt.hashSync(data.password, 10);
  const newUser = new User({ username: data.username, password: hash });
  await newUser.save();
  res.json(newUser);
});

api.post("/login", async (req, res) => {
  let { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(404).json({ message: "User not found" });

  const compare = bcrypt.compareSync(password, user.password);
  if (!compare) return res.status(401).json({ message: "Incorrect password" });

  const token = jwt.sign({ id: user._id }, secretKey, { expiresIn: "1h" });
  res.json({ token });
});

module.exports = { api, secretKey };