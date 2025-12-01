const express = require('express');
const app = express();

// HTTP server oluşturman gerekiyor
const http = require('http').createServer(app);

// Socket.io'yu http server üzerine kur
const io = require('socket.io')(http, {
    cors: {
        origin: "*"
    }
});

// Static dosyalar
app.use(express.static('public'));

// Socket.io bağlantısı
io.on('connection', (socket) => {
    console.log("User connected:", socket.id);

    socket.on('chat', (data) => {
        io.sockets.emit('chat', data);
    });
    socket.on('typing',data=>{
        socket.broadcast.emit('typing',data);})
});

// Sunucuyu başlat
http.listen(3000, () => {
    console.log("Server running on port 3000");
});
