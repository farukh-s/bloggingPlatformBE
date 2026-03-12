const mongoose = require("mongoose");

mongoose
  .connect(process.env.connectiongString)
  .then(() => {
    console.log("Successfully Connceted to MongoDB");
  })
  .catch((err) => {
    console.log(err);
  });
