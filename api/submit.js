
module.exports = async function (req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    return res.status(503).json({
        success: false,
        message: "Application system is not yet connected."
    });
};
