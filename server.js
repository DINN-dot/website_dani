import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  //res.statusCode = 200;
  res.write("Hello World!");
  //res.setHeader("Content-Type");
  //res.sendfile("index.html");
});

app.post("/punishment", (req, res) => {
  res.write("Under construction!");
});

app.post("/profile", (req, res) => {
  res.write("Under construction!");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
