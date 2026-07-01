const Log = require("./index");

(async () => {

    await Log(
        "backend",
        "info",
        "handler",
        "Logging middleware initialized successfully."
    );

})();