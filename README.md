# 💬 Real-Time Chat Application

A beautiful, real-time chat application built with Node.js, Express, and Socket.io. Chat with friends from anywhere in the world!

## ✨ Features

- 🚀 Real-time messaging with WebSockets
- 👥 Online user list
- ⌨️ Typing indicators
- 📜 Message history
- 🎨 Modern, responsive UI
- 🌐 Works across different networks

## 🌐 Live Demo

**Deployed on Render:** [Your app URL will be here after deployment]

## 🚀 Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd chat-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - Visit `http://localhost:3001`
   - Open another browser window to chat with yourself!

## 📦 Deployment to Render

### Option 1: Deploy from GitHub (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to [render.com](https://render.com)
   - Sign up for free account
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Render will auto-detect the `render.yaml` configuration
   - Click "Create Web Service"
   - Wait for deployment (2-3 minutes)
   - Your app will be live at `https://your-app-name.onrender.com`

### Option 2: Deploy without GitHub

1. **Install Render CLI**
   ```bash
   npm install -g render-cli
   ```

2. **Login to Render**
   ```bash
   render login
   ```

3. **Deploy**
   ```bash
   render deploy
   ```

## 🎮 How to Use

1. Open the deployed URL
2. Enter your name
3. Share the URL with friends
4. Start chatting in real-time!

## 🛠️ Tech Stack

- **Backend:** Node.js, Express
- **Real-time:** Socket.io
- **Frontend:** Vanilla JavaScript, HTML5, CSS3
- **Deployment:** Render

## 📝 Environment Variables

No environment variables required! The app works out of the box.

## 🔧 Configuration

The server runs on port 3001 locally and uses `process.env.PORT` in production (automatically set by Render).

## 🤝 Contributing

Feel free to fork and improve!

## 📄 License

MIT License - feel free to use this project however you'd like!

---

Built with ❤️ using Node.js and Socket.io
