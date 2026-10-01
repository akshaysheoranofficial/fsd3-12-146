import express from "express";

const app = express();
app.get("/", (req, res) => {
  res.send("Hello express");
});





app.listen(4444, () => console.log("prg1 is running at port 4444"));