const { Queue } = require('bullmq');

const verifyUser = new Queue("user-verification-queue", {
    connection: {
        host: '127.0.0.1',
        port: '6379'
    }
});

const verifyUserJob = async (userId) => {
    const job = await verifyUser.add("Verify User", { userId });
    return job.id;
}

module.exports = verifyUserJob;