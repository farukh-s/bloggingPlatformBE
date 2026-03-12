const mongoose = require("mongoose");

const blogSchema = mongoose.Schema({
  title: {
    type: String,
    require: true,
  },
  content: {
    type: String,
    require: true,
  },
  authInformation: {
    type: String,
    require: true,
  },
  date: {
    type: String,
    require: true,
  },
  tages: {
    type: String,
    require: true,
  },
});

const blogModel = mongoose.model("blogs", blogSchema);

module.exports = blogModel;
