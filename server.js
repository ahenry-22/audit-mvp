const express = require("express");
const contact_routes = require("./routes/contact");
const connect__db = require("./config/db");
const resources_routes = require("./routes/resources");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use("/contact", contact_routes);
app.use("/resources", resources_routes);
app.use(express.json());

connect__db();

app.get("/", (req, res) => {
  res.render("home");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.get("/resources", (req, res) => {
  res.render("resources");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
