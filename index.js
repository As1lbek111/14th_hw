const express = require("express");
const mongoose = require("mongoose");
const { api: userApi } = require("./routes/user");
const { api: productApi } = require("./routes/product");
const { api: categoryApi } = require("./routes/category");
const auth = require("./middlewares/auth");
const fileUpload = require("express-fileupload");

mongoose
  .connect("mongodb://127.0.0.1:27017/auth")
  .then(() => console.log("connected to db"))
  .catch((e) => console.log(e));

const app = express();
app.use(express.json());
app.use(fileUpload());

app.use("/user", userApi);
app.use("/product", productApi);
app.use("/category", categoryApi);

app.listen(3000, () => console.log("sarvarbek started on port 3000"));