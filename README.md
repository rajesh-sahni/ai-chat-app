# AI Chat Application

A modern MERN stack web application featuring Google Sign-In authentication, AI-powered chat using OpenAI, and comprehensive data storage with MongoDB.

## 🚀 Features

- **Google Sign-In Authentication**: Secure user authentication with Google OAuth
- **AI-Powered Chat**: Real-time chat interface powered by OpenAI GPT-3.5-turbo
- **Data Storage**: MongoDB integration for user data and chat history
- **Chat History**: User-specific conversation history with pagination
- **Statistics**: Detailed chat statistics and analytics
- **Responsive Design**: Clean, modern UI that works on all devices
- **Real-time Interface**: Live typing indicators and smooth user experience

## 🛠️ Tech Stack

### Frontend

- **React.js** - User interface framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Google Login** - Google OAuth integration
- **CSS3** - Styling with modern design patterns

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Mongoose** - MongoDB object modeling
- **OpenAI API** - AI chat functionality
- **JWT** - Authentication tokens
- **CORS** - Cross-origin resource sharing

### Database

- **MongoDB Atlas** - Cloud database service

## 📁 Project Structure

```
├── backend/                 # Node.js backend
│   ├── models/             # MongoDB models
│   │   ├── User.js         # User schema
│   │   └── ChatHistory.js  # Chat history schema
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   ├── chat.js         # Chat functionality
│   │   └── history.js      # Chat history routes
│   ├── middleware/         # Custom middleware
│   │   └── auth.js         # JWT authentication
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── env.example         # Environment variables template
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Login.js    # Login page
│   │   │   ├── Home.js     # Main chat interface
│   │   │   ├── ChatHistory.js # Chat history page
│   │   │   └── ProtectedRoute.js # Route protection
│   │   ├── contexts/       # React contexts
│   │   │   └── AuthContext.js # Authentication context
│   │   ├── services/       # API services
│   │   │   └── api.js      # API client
│   │   ├── styles/         # Global styles
│   │   │   └── App.css     # Main CSS file
│   │   ├── App.js          # Main App component
│   │   └── index.js        # Entry point
│   ├── public/             # Static files
│   ├── package.json        # Frontend dependencies
│   └── env.example         # Environment variables template
├── README.md               # This file
└── SETUP.md               # Detailed setup guide
```

## 🚀 Quick Start

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ai-chat-app
   ```

2. **Set up the backend**

   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your API keys
   npm run dev
   ```

3. **Set up the frontend**

   ```bash
   cd frontend
   npm install
   cp env.example .env
   # Edit .env with your Google Client ID
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Required Environment Variables

**Backend (.env)**

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
JWT_SECRET=your_jwt_secret_key
GOOGLE_CLIENT_ID=your_google_client_id
NODE_ENV=development
```

**Frontend (.env)**

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

## 🔒 Security Features

- JWT-based authentication
- Protected routes
- Input validation and sanitization
- Rate limiting
- CORS protection
- Secure API key handling

## 🎨 UI/UX Features

- Responsive design for all screen sizes
- Modern gradient backgrounds
- Smooth animations and transitions
- Loading states and error handling
- Typing indicators
- Clean typography and spacing

## 📊 API Endpoints

### Authentication

- `POST /api/auth/google-signin` - Google OAuth login
- `GET /api/auth/verify` - Verify JWT token

### Chat

- `POST /api/chat/send-message` - Send message to AI

### History

- `GET /api/history/user-history` - Get user's chat history
- `GET /api/history/stats` - Get user statistics
- `DELETE /api/history/delete/:id` - Delete specific chat

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. Check the SETUP.md file for detailed setup instructions
2. Verify all environment variables are correctly set
3. Ensure all services (MongoDB, OpenAI) are accessible
4. Check the browser console and server logs for errors

## 🔮 Future Enhancements

- [ ] Multiple AI model support
- [ ] File upload capabilities
- [ ] Voice chat integration
- [ ] Chat export functionality
- [ ] Advanced search and filtering
- [ ] Real-time notifications
- [ ] Multi-language support
