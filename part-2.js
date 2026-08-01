const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    // 1)Create an API that adds a new user to your users stored in a JSON file  (1 Grade)

    if (req.url === "/user" && req.method === "POST") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const newUser = JSON.parse(body);

            const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

            const emailExists = users.find(user => user.email === newUser.email);

            if (emailExists) {

                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                return res.end(JSON.stringify({
                    message: "Email already exists."
                }));

            }

            users.push(newUser);

            fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

            res.writeHead(201, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "User added successfully."
            }));

        });

    }
    //2)Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved
    // from the URL

    else if (req.method === "PATCH" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const updatedData = JSON.parse(body);

            const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

            const user = users.find(user => user.id === id);

            if (!user) {

                res.writeHead(404, {
                    "Content-Type": "application/json"
                });

                return res.end(JSON.stringify({
                    message: "User ID not found."
                }));

            }

            if (updatedData.userName) {
                user.userName = updatedData.userName;
            }

            if (updatedData.age) {
                user.age = updatedData.age;
            }

            if (updatedData.email) {
                user.email = updatedData.email;
            }

            fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "User updated successfully."
            }));

        });

    }
    // 3)Create an API that deletes a User by ID. The user id should be retrieved from the URL
    else if (req.method === "DELETE" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);

        const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

        const index = users.findIndex(user => user.id === id);

        if (index === -1) {

            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            return res.end(JSON.stringify({
                message: "User ID not found."
            }));

        }

        users.splice(index, 1);

        fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "User deleted successfully."
        }));

    }
    // 4)Create an API that gets all users from the JSON file.
    else if (req.method === "GET" && req.url === "/user") {

        const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(users));

    }
//5)Create an API that gets User by ID. 
    else if (req.method === "GET" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);

        const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

        const user = users.find(user => user.id === id);

        if (!user) {

            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            return res.end(JSON.stringify({
                message: "User not found."
            }));

        }

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(user));

    }

    // ===================== ROUTE NOT FOUND =====================
    else {

        res.writeHead(404, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Route Not Found"
        }));

    }

});

server.listen(3000, () => {
    console.log("Server Running...");
});