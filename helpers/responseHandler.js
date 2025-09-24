const handleError = (res, statusCode, message, error = null) => {
    if (error) {
        console.log({ message: message })
    } else {
        console.log({ message: message })
    }
    return res.status(statusCode).json({
        message,
        ...(error ? { error } : {})
    });
};

const handleSuccess = (res, statusCode, message, data = null) => {
    console.log({ message: message })
    return res.status(statusCode).json({
        message,
        ...(data ? { data } : {})
    });
};

module.exports = { handleError, handleSuccess };
