const { QueueEvents } = require('bullmq');

const verifyQueueEvents = new QueueEvents("user-verification-queue");

const checkUserVerification = (jobId) => {
    return new Promise((resolve, reject) => {
        verifyQueueEvents.on("completed", ({jobId: completedJobId, returnvalue}) => {
            if(jobId === completedJobId) {
                const { isValidUser, userData } = returnvalue;
                resolve({ isValidUser, userData });
            }
        });
        verifyQueueEvents.on("failed", ({jobId: failedJobId, returnvalue}) => {
            if(jobId === failedJobId) {
                reject(new Error(failedReason));
            }
        });

    })
}

module.exports = checkUserVerification;