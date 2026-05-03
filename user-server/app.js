const express = require('express');
const AddNewJob = require('./producer');
const app = express()
const port = 5000;
const verifyUserWorker = require('./worker');

app.use(express.json());



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
