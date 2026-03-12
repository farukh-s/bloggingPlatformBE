require("dotenv").config();
const express = require("express");
require("./dbConfig");
const cors = require("cors");

const server = new express();
server.use(cors());
const router = require('./routes')

server.use(express.json());
server.use(router)


const PORT = 3000 || process.env.PORT;

server.listen(PORT, () => {
  console.log(`Server is Listening to ${PORT} `);
});
