const express =require('express');
const app = express();
const http = require('http');

const socketio = require('socket.io');
//refer the documentation for socket.io for basic implementation of the server

const server = http.createServer(app);
const io = socketio(server);

// when any person try to create the socket connection this function will be called and these also contain unique socket id
io.on('connection', (socket)=> {
    console.log('a user connected',socket.id);
    
socket.on('from_client', ()=> {
    console.log('event comming from the client');

}
)

    setInterval(() => {
    io.emit('from_server');
},2000);


    setInterval(() => {
    io.emit('more_event');
},5000);

});

app.use('/', express.static( __dirname +'/public'));
server.listen(3000, () => {
    console.log('Server started');
})