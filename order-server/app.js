const express = require('express');
const verifyUserJob = require('./queues/verifyUserQueue');
const checkUserVerification = require('./queues/VerifyUserqueueEvents');
const mailJob = require('./queues/mailQueue');
const app = express()
const port = 5000;

app.use(express.json());

app.post('/order', async (req, res) => {
  const { orderId, productName, price, userId } = req.body;

  // create a job that verify user from the user-server
  const jobId = await verifyUserJob(userId);


  // we are waiting for this Job Completion.....

  // get the return user details from the user-server
  let { isValidUser, userData } = await checkUserVerification(jobId);

  //-----------   INSTEAD SYNC API CALL TO USER SERVER   ------------------------

  // instead of queue
  const user = await axios.get(`user-service/${userId}`);


  if (!isValidUser) {
    res.send({
      message: "User is not valid",
    })
  }

  //after validating user, process the order

  // save order data in db

  //send order confirmation mail async it just add the job to the queue & the worker will process whenever, we just proceed further
  const sendMailJobId = await mailJob(userData.email);

  res.send({
    message: "Üser is Valid",
    userData,
  });
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
