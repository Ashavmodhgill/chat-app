const express =require('express');
const app = express();
const http = require('http');
const connect = require('./config/database-config');
const socketio = require('socket.io');
//refer the documentation for socket.io for basic implementation of the server

const Chat = require('./models/chat');
const server = http.createServer(app);
const io = socketio(server);

// when any person try to create the socket connection this function will be called and these also contain unique socket id
io.on('connection', (socket)=> {
    
    socket.on('join_room', (data) => {
        console.log("joining the room", data.roomid);
        socket.join(data.roomid);
    });
    
    // this will show the mgss on the server side console
socket.on('msg_send',async (data) => {
    console.log(data);
     const chat = await Chat.create({
        roomId: data.roomid,
        user: data.username,
        content: data.msg
    });
    // this will send the msg to all the connected clients
    io.to(data.roomid).emit('msg_recieved', data);
    
});

socket.on('typing', (data) => {
    socket.broadcast.to(data.roomid).emit('someone_typing');
});

});
app.set('view engine', 'ejs');

app.use('/', express.static( __dirname +'/public'));

app.get('/chat/:roomid', async (req,res) => {
    const chats = await Chat.find({
        roomId : req.params.roomid
    }).select('content user');
    res.render('index', {
        name: 'ashavdeep',
        id: req.params.roomid,
        chats: chats
    });
})
server.listen(3002, async() => {
    console.log('Server started');
    await connect();
    console.log('mongo Db connected');
})