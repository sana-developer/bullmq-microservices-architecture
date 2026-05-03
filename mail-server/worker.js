const { Queue, Worker } = require('bullmq');

const mailWorker = new Worker("mail-queue", (job) => {
    const userEmail = job.data.userEmail;

    // send mail to this user mail;

},
{
    connection: {
        host: '127.0.0.1',
        port: '6379'
    }
});

module.exports = mailWorker;