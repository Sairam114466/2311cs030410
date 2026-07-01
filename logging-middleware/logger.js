const axios = require("axios");

const AUTH_API = "https://4.224.186.213/evaluation-service/auth";
const LOG_API = "https://4.224.186.213/evaluation-service/logs";

const credentials = {
  email: "2311cs030410@mallareddyuniversity.ac.in",
  name: "palle sairam",
  rollNo: "2311cs030410",
  accessCode: "xpQddd",
  clientID: "67385ffc-29b8-4237-80ab-03a1277bd225",
  clientSecret: "jYeUCCZUWFxgXEBH"
};

let token = "";

async function getToken() {

    if (token) return token;

    const response = await axios.post(AUTH_API, credentials);

    token = response.data.access_token;

    return token;
}

async function Log(stack, level, packageName, message) {

    try {

        const accessToken = await getToken();

        const payload = {
            stack,
            level,
            package: packageName,
            message
        };

        const response = await axios.post(
            LOG_API,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Log Success");

        return response.data;

    } catch (err) {

        console.log("Log Error");

        console.log(err.response?.data || err.message);

    }

}

module.exports = Log;