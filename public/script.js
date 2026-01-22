// this object will be used to communicate with the server

var socket = io();

let btn = document.getElementById('btn');
btn.onclick = function exec(){
    socket.emit('from_client');
}
socket.on('from_server', () => {
   
const div = document.createElement('div');
div.innerText = 'New event from the the sever';

document.body.appendChild(div);
})
