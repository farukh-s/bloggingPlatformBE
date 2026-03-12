const { json } = require("express");
const blogModel = require("../Models/blogModel");

exports.getBlog = async (req, res) => {
  try {
    let blogData = blogModel;
    res.status(200).json(blogData);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
