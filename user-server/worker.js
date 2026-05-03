const { Queue, Worker } = require('bullmq');
const { userDB } = require('./data');
const verifyUserWorker = new Worker("user-verification-queue", (job) => {
    const userId = job.data.userId;

    const user = userDB.find((user) => user.id === userId);

    const isValidUser = !!user;

    console.log(`User Valid ${isValidUser}`);
    if (!user) {
            return { isValidUser, userData: null };
        }

    const { password, ...rest } = user;

    return { isValidUser, userData: rest };
},
{
    connection: {
        host: '127.0.0.1',
        port: '6379'
    }
});

module.exports = verifyUserWorker;