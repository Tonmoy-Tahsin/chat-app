const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

app.use(express.static(__dirname));

// Store connected users
const users = new Map();
const messageHistory = [];
const MAX_HISTORY = 100;

io.on('connection', (socket) => {
    console.log('New user connected:', socket.id);

    // Send message history to new user
    socket.emit('messageHistory', messageHistory);

    // Handle user joining with username
    socket.on('userJoin', (username) => {
        users.set(socket.id, {
            id: socket.id,
            username: username,
            joinedAt: new Date()
        });

        console.log(`${username} joined the chat`);

        // Notify all users
        const joinMessage = {
            type: 'system',
            message: `${username} joined the chat`,
            timestamp: new Date()
        };

        io.emit('userJoined', {
            user: users.get(socket.id),
            message: joinMessage
        });

        // Send updated user list to all clients
        io.emit('userList', Array.from(users.values()));
    });

    // Handle new messages
    socket.on('chatMessage', (data) => {
        const user = users.get(socket.id);

        if (user) {
            const message = {
                type: 'message',
                userId: socket.id,
                username: user.username,
                message: data.message,
                timestamp: new Date()
            };

            // Add to history
            messageHistory.push(message);
            if (messageHistory.length > MAX_HISTORY) {
                messageHistory.shift();
            }

            // Broadcast to all users
            io.emit('newMessage', message);
        }
    });

    // Handle typing indicator
    socket.on('typing', (isTyping) => {
        const user = users.get(socket.id);
        if (user) {
            socket.broadcast.emit('userTyping', {
                userId: socket.id,
                username: user.username,
                isTyping: isTyping
            });
        }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
        const user = users.get(socket.id);

        if (user) {
            console.log(`${user.username} disconnected`);

            const leaveMessage = {
                type: 'system',
                message: `${user.username} left the chat`,
                timestamp: new Date()
            };

            users.delete(socket.id);

            // Notify all users
            io.emit('userLeft', {
                userId: socket.id,
                message: leaveMessage
            });

            // Send updated user list
            io.emit('userList', Array.from(users.values()));
        }
    });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`\n${'='.repeat(60)}`);
    console.log('🚀 Chat Server is Running!');
    console.log(`${'='.repeat(60)}`);
    console.log(`\n📍 Server URL: http://localhost:${PORT}`);

    if (process.env.NODE_ENV === 'production') {
        console.log(`\n🌐 Production Mode - Server accessible from internet`);
    } else {
        console.log(`\n🌐 Network Access Instructions:`);
        console.log(`   1. Find your IP address:`);
        console.log(`      - Run: ipconfig`);
        console.log(`      - Look for "IPv4 Address" (e.g., 192.168.x.x)`);
        console.log(`   2. Share this URL with friends:`);
        console.log(`      - http://YOUR-IP:${PORT}`);
        console.log(`\n💡 Tip: Make sure your firewall allows port ${PORT}`);
    }

    console.log(`${'='.repeat(60)}\n`);
});
