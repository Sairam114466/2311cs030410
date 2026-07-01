const Log = require("./logger");

async function main() {

    await Log(
        "backend",
        "info",
        "handler",
        "Server Started Successfully"
    );

    await Log(
        "backend",
        "debug",
        "controller",
        "Fetching User Details"
    );

    await Log(
        "backend",
        "warn",
        "service",
        "Low Memory Warning"
    );

    await Log(
        "backend",
        "error",
        "database",
        "Database Connection Failed"
    );

    await Log(
        "backend",
        "fatal",
        "handler",
        "Unexpected Server Crash"
    );

}

main();