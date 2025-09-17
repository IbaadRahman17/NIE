const http = require('http');
const server = http.createServer((req,res)=> {
    res.end("Hello! This is Node.js server");
});

server.lidten(3000,() => {
    console.log("Server running on http://localhost:3000");
});