const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "My API",
            version: "1.0.0",
            description: "Node Express API Documentation"
        },
        servers: [
            {
                url: "http://localhost:3000"
            }
        ]
    },

    apis: [
        "./routes/*.js",
        "./controllers/*.js"
    ]
};

module.exports = swaggerJsdoc(options);
