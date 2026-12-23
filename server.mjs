import http from 'node:http';

http.createServer((_request, response) => response.end('wrong file')).listen(4567, '127.0.0.1');
