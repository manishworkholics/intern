const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://harshal_a25:SDEharshal%4025@cluster0.mjamvti.mongodb.net/harshal",
  )
  .then(() => {
    console.log("connected successfully");
  })
  .catch((err) => {
    console.log(err);
  });
