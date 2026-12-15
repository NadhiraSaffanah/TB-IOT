import fs from "node:fs"
import http from "node:http"

const server = new http.Server();

server.on("request", (req, res) => {
    const method = req.method;
    const path = req.url;

    if (method === "GET" && path === "/") {
        const indexHtml = fs.createReadStream("");
        res.writeHead(200);
        indexHtml.pipe(res);
    } else if (method === "GET" && path === "/manage_station") {
        const aboutHtml = fs.createReadStream("");
        res.writeHead(200);
        aboutHtml.pipe(res);
    } else if(method === "GET" && path === "/"){
        const helpHtml = fs.createReadStream("");
        res.writeHead(200);
        helpHtml.pipe(res);
    }else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found");
    }
});

server.listen(3001);