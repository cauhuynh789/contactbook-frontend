const express = require("express");
const cors = require("cors");
const ApiError = require("./api-error");
const contactRouter = require("./routes/contact.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Contactbook API" });
});

app.use("/api/contacts", contactRouter);

app.use((req, res, next) => {
    return next(
        new ApiError(404, `Cannot ${req.method} ${req.originalUrl}`)
    );
});

app.use((err, req, res, next) => {
    return res.status(err.statusCode || 500).json({
        message: err.message || "Internal Server Error",
    });
});

module.exports = app;
