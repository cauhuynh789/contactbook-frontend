const app = require("./app");
const config = require("./config");
const MongoDB = require("./utils/mongodb.util");

const startServer = async () => {
    try {
        await MongoDB.connect(config.db.uri);
        app.listen(config.app.port, () => {
            console.log(`Server is running on port ${config.app.port}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
