import express from "express";

const app = express();

app.set("view engine", "ejs");

// By default express js searches the **views directory in the app.

app.get("/home", (req, res) => {
  res.render("home", { UserName: "Gaurav" });
});

app.get("/home-new", (req, res) => {
  res.render("home", { UserName: "Sawan", UserID: 1 });
});

let userData = [
  {
    UserName: "Gaurav",
    UserID: 1,
  },
  {
    UserName: "Kavya",
    UserID: 2,
  },
  {
    UserName: "Arpit",
    UserID: 3,
  },
];

app.get("/users", (req, res) => {
  res.render("users", { userData });
});

app.listen(3000, () => {
  console.log("Server started");
});
