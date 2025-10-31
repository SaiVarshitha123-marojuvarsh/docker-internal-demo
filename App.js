const http = require('http');
const port = 3000;
const server = http.createServer((req, res) => {
    res.end('Hello World from Docker');
});

server.listen(port, () => {
    console.log('Server is listening on port 3000');
});