const CustomError = require("../error/custom-error");

module.exports = (err, req, res, next) => {
    console.log("ERROR DEBUG:", err);

    const status = err.status || 500;

    res.status(status).json({
        message: err.message || "Internal Server Error"
    });
};