import app from "./app.js";
import { config } from "./config/index.js";

const server = app.listen(config.port, "0.0.0.0", () => {
    console.log(`Backend listening on port ${config.port}`);
});

process.on("SIGTERM", () => {
    console.log("Shutting down backend...");

    server.close(() => {
        process.exit(0);
    });
});