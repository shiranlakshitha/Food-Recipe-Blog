# 🍳 Food Recipe Blog

A full-stack web application for food enthusiasts to discover, share, and create recipes. This platform combines traditional recipe sharing with AI-powered recipe generation, creating a modern cooking companion for home chefs.

## ✨ Features

### 🎨 User Features
- **Recipe Discovery**: Browse through a diverse collection of recipes categorized by meal type (breakfast, lunch, dinner, snack, dessert)
- **AI Recipe Generator**: Generate custom recipes using AI (powered by Cohere AI) - simply describe what you want to cook
- **Recipe Details**: Comprehensive recipe information including ingredients, directions, nutritional facts, prep time, and cooking time
- **Blog Posts**: Read and share cooking tips, food stories, and culinary experiences
- **Interactive AI Chat**: Chat with an AI assistant for cooking advice and recipe suggestions
- **User Authentication**: Secure login and signup functionality with JWT authentication
- **Recipe Management**: Add, edit, and share your own recipes with the community
- **Blog Management**: Create and publish your own blog posts
- **Contact Form**: Email integration for user inquiries and feedback
- **Newsletter Subscription**: Stay updated with the latest recipes and blog posts
- **Responsive Design**: Fully responsive UI built with Tailwind CSS for seamless experience across all devices

### 🔐 Security Features
- JWT-based authentication
- Password encryption with bcryptjs
- Secure cookie handling
- Protected API routes with middleware

### 🖼️ Media Management
- Cloudinary integration for image uploads
- Optimized image storage and delivery
- Support for recipe and blog post images

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI library with latest features
- **React Router DOM** - Client-side routing
- **Vite** - Fast build tool and development server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **React Icons** - Icon library
- **React Toastify** - Toast notifications
- **Typewriter Effect** - Animated text effects
- **ESLint** - Code linting and formatting

### Backend
- **Node.js** - JavaScript runtime
- **Express 5** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Cohere AI** - AI-powered recipe generation
- **OpenAI** - Additional AI capabilities
- **Cloudinary** - Cloud-based image management
- **Multer** - File upload handling
- **Nodemailer** - Email sending functionality
- **Cookie Parser** - Cookie handling middleware
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

### Deployment
- **Vercel** - Frontend and backend deployment
- **MongoDB Atlas** - Cloud database hosting

## 📁 Project Structure

```
Food-Recipe-Blog/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   │   ├── AddBlogModal.jsx
│   │   │   ├── AddRecipeModal.jsx
│   │   │   ├── BlogCard.jsx
│   │   │   ├── Chat.jsx
│   │   │   ├── EmailBox.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── RecipeCard.jsx
│   │   │   └── SmallCard.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── About.jsx
│   │   │   ├── AiChat.jsx
│   │   │   ├── BlogList.jsx
│   │   │   ├── BlogPost.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── RecipeDetails.jsx
│   │   │   ├── Recipes.jsx
│   │   │   └── Signup.jsx
│   │   ├── context/         # React Context for state management
│   │   ├── assets/          # Images and static assets
│   │   ├── App.jsx          # Main App component
│   │   └── main.jsx         # Application entry point
│   ├── public/              # Public static files
│   ├── package.json
│   └── vite.config.js       # Vite configuration
│
├── backend/                 # Express backend application
│   ├── api/                 # API utilities
│   ├── config/              # Configuration files
│   │   └── db.js           # Database connection
│   ├── controllers/         # Request handlers
│   │   ├── ai.controller.js
│   │   ├── email.controller.js
│   │   ├── posts.controller.js
│   │   ├── recipe.controller.js
│   │   └── user.controller.js
│   ├── middlewares/         # Custom middleware
│   ├── models/              # Mongoose models
│   │   ├── post.js
│   │   ├── recipe.js
│   │   ├── subscriber.js
│   │   └── user.js
│   ├── routes/              # API routes
│   │   ├── ai.route.js
│   │   ├── email.route.js
│   │   ├── posts.route.js
│   │   ├── recipe.route.js
│   │   └── user.route.js
│   ├── services/            # Business logic services
│   │   ├── ai.service.js
│   │   └── email.service.js
│   ├── server.js            # Express server entry point
│   └── package.json
│
└── README.md                # Project documentation
```

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shiranlakshitha/Food-Recipe-Blog.git
   cd Food-Recipe-Blog
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

### Environment Variables

#### Backend (.env file in /backend directory)

Create a `.env` file in the backend directory with the following variables:

```env
# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string

# JWT Secret
JWT_SECRET=your_jwt_secret_key

# Port Configuration
PORT=3000
NODE_ENV=development

# AI Service (Cohere)
CHAT_API_KEY=your_cohere_api_key

# OpenAI (if using)
OPENAI_API_KEY=your_openai_api_key

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Email Configuration (Nodemailer)
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

#### Frontend (.env file in /frontend directory)

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:3000
```

### Running the Application

#### Development Mode

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend server will run on http://localhost:3000

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on http://localhost:5173

#### Production Build

1. **Build the Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Start the Backend in Production**
   ```bash
   cd backend
   npm start
   ```

## 📡 API Documentation

### Base URL
```
Development: http://localhost:3000
Production: https://your-backend-url.vercel.app
```

### Authentication Endpoints

#### Register User
```http
POST /api/users/signup
Content-Type: application/json

{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

#### Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "string",
  "password": "string"
}
```

#### Logout User
```http
POST /api/users/logout
```

### Recipe Endpoints

#### Get All Recipes
```http
GET /api/recipes
```

#### Get Recipe by ID
```http
GET /api/recipes/:id
```

#### Create Recipe
```http
POST /api/recipes
Authorization: Bearer {token}
Content-Type: multipart/form-data

{
  "title": "string",
  "description": "string",
  "type": "breakfast|lunch|dinner|snack|dessert",
  "content": "string",
  "ingredients": [{"name": "string", "quantity": "string"}],
  "directions": [{"step": "string"}],
  "nutritionalInfo": {
    "calories": "number",
    "protein": "number",
    "carbs": "number",
    "fats": "number"
  },
  "prepTime": "number",
  "cookTime": "number",
  "image": "file"
}
```

#### Update Recipe
```http
PUT /api/recipes/:id
Authorization: Bearer {token}
```

#### Delete Recipe
```http
DELETE /api/recipes/:id
Authorization: Bearer {token}
```

### Blog Post Endpoints

#### Get All Posts
```http
GET /api/posts
```

#### Get Post by ID
```http
GET /api/posts/:id
```

#### Create Post
```http
POST /api/posts
Authorization: Bearer {token}
Content-Type: multipart/form-data

{
  "title": "string",
  "content": "string",
  "description": "string",
  "image": "file"
}
```

#### Update Post
```http
PUT /api/posts/:id
Authorization: Bearer {token}
```

#### Delete Post
```http
DELETE /api/posts/:id
Authorization: Bearer {token}
```

### AI Endpoints

#### Generate Recipe with AI
```http
POST /api/ai-chat
Content-Type: application/json

{
  "foodName": "string"
}
```

### Email Endpoints

#### Send Contact Email
```http
POST /api/email/contact
Content-Type: application/json

{
  "name": "string",
  "email": "string",
  "message": "string"
}
```

#### Subscribe to Newsletter
```http
POST /api/email/subscribe
Content-Type: application/json

{
  "email": "string"
}
```

## 🌐 Deployment

### Frontend Deployment (Vercel)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy

The frontend is configured with a `vercel.json` file for proper routing:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Backend Deployment (Vercel)

1. Configure environment variables in Vercel dashboard
2. Deploy the backend directory

The backend is configured with a `vercel.json` file:
```json
{
  "version": 2,
  "builds": [
    { "src": "server.js", "use": "@vercel/node" }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "/server.js" }
  ]
}
```

### Database (MongoDB Atlas)

1. Create a MongoDB Atlas account
2. Set up a cluster
3. Get your connection string
4. Add it to your environment variables

## 🔧 Development

### Code Linting

Frontend linting:
```bash
cd frontend
npm run lint
```

### Code Style
- Follow React best practices
- Use functional components with hooks
- Follow ESLint configuration
- Use meaningful variable and function names
- Add comments for complex logic

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Contribution Guidelines
- Write clean, maintainable code
- Follow the existing code style
- Test your changes thoroughly
- Update documentation as needed
- Write clear commit messages

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Shiran Lakshitha** - [GitHub Profile](https://github.com/shiranlakshitha)

## 🙏 Acknowledgments

- Cohere AI for recipe generation capabilities
- Cloudinary for image management
- MongoDB for database solutions
- Vercel for hosting and deployment
- All contributors and users of this application

## 📧 Contact

For questions, suggestions, or support:
- GitHub Issues: [Create an issue](https://github.com/shiranlakshitha/Food-Recipe-Blog/issues)
- Email: Contact through the application's contact form

## 🔮 Future Enhancements

- [ ] Recipe rating and review system
- [ ] Social sharing features
- [ ] Advanced recipe search and filtering
- [ ] Meal planning calendar
- [ ] Shopping list generator
- [ ] User profile customization
- [ ] Recipe bookmarking and favorites
- [ ] Multi-language support
- [ ] Mobile application (React Native)
- [ ] Recipe video tutorials

---

Made with ❤️ by food lovers, for food lovers!
