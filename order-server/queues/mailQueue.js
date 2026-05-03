const { Queue } = require('bullmq');

const sendMail = new Queue("mail-queue", {
    connection: {
        host: '127.0.0.1',
        port: '6379'
    }
});

const mailJob = async (userEmail) => {
    const job = await sendMail.add("send mail", { userEmail });
    return job.id;
}

module.exports = mailJob;