import express from "express";

const app = express();

app.use(express.static("public"));

app.get("/api/data", (req, res) => {
  res.send("Hello from api");
});

app.get("/api/data2", (req, res) => {
  res.send("<h1>I fight for the users<h1>");
});

app.get("/api/key", (req, res) => {
  const apiKey = process.env.API_KEY;
  const apiUser = process.env.API_USER;

  res.send(`api user: ${apiUser}, api key: ${apiKey}`);
});

app.post("/api/user", express.urlencoded({ extended: true }), (req, res) => {
  const { username, email } = req.body;
  res.send(`User added: ${username} ${email}`);
});

app.get("/currenttime", (req, res) => {
  res.send(Date());
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
