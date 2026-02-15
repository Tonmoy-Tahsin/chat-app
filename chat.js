const socket = io();

// DOM Elements
const usernameModal = document.getElementById('usernameModal');
const usernameInput = document.getElementById('usernameInput');
const joinBtn = document.getElementById('joinBtn');
const chatContainer = document.getElementById('chatContainer');
const messages = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const usersList = document.getElementById('usersList');
const userCount = document.getElementById('userCount');
const toggleUsers = document.getElementById('toggleUsers');
const usersSidebar = document.getElementById('usersSidebar');
const closeSidebar = document.getElementById('closeSidebar');
const typingIndicator = document.getElementById('typingIndicator');
const statusText = document.getElementById('statusText');

let currentUsername = '';
let typingTimeout = null;
let isTyping = false;

// Join chat
joinBtn.addEventListener('click', joinChat);
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') joinChat();
});

function joinChat() {
    const username = usernameInput.value.trim();

    if (username.length < 2) {
        alert('Please enter a name with at least 2 characters');
        return;
    }

    currentUsername = username;
    socket.emit('userJoin', username);

    usernameModal.classList.add('hidden');
    chatContainer.classList.remove('hidden');
    messageInput.focus();
}

// Send message
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

function sendMessage() {
    const message = messageInput.value.trim();

    if (message) {
        socket.emit('chatMessage', { message });
        messageInput.value = '';

        // Stop typing indicator
        if (isTyping) {
            socket.emit('typing', false);
            isTyping = false;
        }
    }
}

// Typing indicator
messageInput.addEventListener('input', () => {
    if (!isTyping) {
        isTyping = true;
        socket.emit('typing', true);
    }

    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
        isTyping = false;
        socket.emit('typing', false);
    }, 1000);
});

// Toggle users sidebar
toggleUsers.addEventListener('click', () => {
    usersSidebar.classList.toggle('active');
});

closeSidebar.addEventListener('click', () => {
    usersSidebar.classList.remove('active');
});

// Socket event handlers
socket.on('messageHistory', (history) => {
    history.forEach(msg => {
        if (msg.type === 'message') {
            addMessage(msg);
        } else if (msg.type === 'system') {
            addSystemMessage(msg.message);
        }
    });
});

socket.on('userJoined', (data) => {
    addSystemMessage(data.message.message);
});

socket.on('userLeft', (data) => {
    addSystemMessage(data.message.message);
});

socket.on('newMessage', (message) => {
    addMessage(message);
});

socket.on('userList', (users) => {
    updateUsersList(users);
    userCount.textContent = users.length;
});

socket.on('userTyping', (data) => {
    if (data.isTyping) {
        typingIndicator.querySelector('.typing-text').textContent = `${data.username} is typing...`;
        typingIndicator.classList.remove('hidden');
    } else {
        typingIndicator.classList.add('hidden');
    }
});

socket.on('connect', () => {
    statusText.textContent = 'Connected';
    statusText.parentElement.querySelector('.status-dot').style.background = 'var(--success)';
});

socket.on('disconnect', () => {
    statusText.textContent = 'Disconnected';
    statusText.parentElement.querySelector('.status-dot').style.background = 'var(--danger)';
});

// UI Functions
function addMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';

    const isOwn = message.username === currentUsername;
    if (isOwn) {
        messageDiv.classList.add('own');
    }

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = message.username.charAt(0).toUpperCase();

    const content = document.createElement('div');
    content.className = 'message-content';

    const header = document.createElement('div');
    header.className = 'message-header';

    const username = document.createElement('span');
    username.className = 'message-username';
    username.textContent = isOwn ? 'You' : message.username;

    const time = document.createElement('span');
    time.className = 'message-time';
    time.textContent = formatTime(new Date(message.timestamp));

    header.appendChild(username);
    header.appendChild(time);

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = message.message;

    content.appendChild(header);
    content.appendChild(bubble);

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);

    messages.appendChild(messageDiv);
    scrollToBottom();
}

function addSystemMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'system-message';
    messageDiv.textContent = text;
    messages.appendChild(messageDiv);
    scrollToBottom();
}

function updateUsersList(users) {
    usersList.innerHTML = '';

    users.forEach(user => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';

        const avatar = document.createElement('div');
        avatar.className = 'user-avatar';
        avatar.textContent = user.username.charAt(0).toUpperCase();

        const info = document.createElement('div');
        info.className = 'user-info';

        const name = document.createElement('div');
        name.className = 'user-name';
        name.textContent = user.username === currentUsername ? `${user.username} (You)` : user.username;

        const status = document.createElement('div');
        status.className = 'user-status';
        status.textContent = 'Online';

        info.appendChild(name);
        info.appendChild(status);

        userItem.appendChild(avatar);
        userItem.appendChild(info);

        usersList.appendChild(userItem);
    });
}

function formatTime(date) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
}

function scrollToBottom() {
    messages.scrollTop = messages.scrollHeight;
}

// Auto-focus username input on load
usernameInput.focus();
