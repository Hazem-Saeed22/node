const express = require('express')
const app = express()
const port = 3001
const mongoose = require('mongoose');

app.get('/', (req, res) => {
  res.sendFile("./views/home.html", { root: __dirname })
})



// استبدل كود الاتصال القديم بهذا الكود
mongoose.connect("mongodb://127.0.0.1:27017/all-data")
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`)
    })
  })
  .catch((err) => {
    console.log(err)
  });