let express = require("express");
let path = require("path");

let app = express();

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname + "/index.html"));
});

// This is a catch-all / fallback handler — it runs when no earlier route matched the request. It sends back a custom 404 page. (It should come at the end or it will trigger before any method)
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname + "/404.html"));
});

app.listen(3000, () => {
  console.log("App is listening on port 3000");
});

console.log(__dirname);
