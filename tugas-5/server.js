const express = require("express");
const mongoose = require("mongoose");
const Hotel = require("./models/Hotel");

const app = express();
app.use(express.json());

mongoose.connect("mongodb+srv://admin:<db_password>@cluster0.vz5vvhm.mongodb.net/")
  .then(() => console.log("YATTAA"))
  .catch((err) => console.log("GAGAL BROW", err));

  app.get("/hotels", async (req, res) => {
  const hotels = await Hotel.find();
  res.json(hotels);
});

app.listen(3000, () => {
  console.log("berjalan di port 3000");
});