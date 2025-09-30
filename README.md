# SmartBank - Modern Banking Solutions

<div align="center">
  <img src="frontend/src/images/logo.png" alt="SmartBank Logo" width="80" height="80">
  <h3>A comprehensive banking application built with React and Spring Boot</h3>
</div>

## 🏦 Overview

SmartBank is a modern, full-stack banking application that provides users with a seamless digital banking experience. Built with production-ready code standards, it features a sleek UI, robust backend, and comprehensive financial management tools.

## ✨ Features

- **🔐 Secure Authentication** - JWT-based login and registration
- **📊 Dashboard Analytics** - Real-time account overview and financial insights
- **💳 Transaction Management** - View, track, and manage all transactions
- **🏧 Account Management** - Multiple account support with detailed balance information
- **💰 Card Services** - Credit and debit card management
- **⚙️ Settings & Preferences** - Customizable user experience
- **📱 Responsive Design** - Mobile-first approach with desktop optimization
- **🎨 Modern UI** - Clean, intuitive interface with gradient accents

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Custom CSS** - Production-optimized styling without external dependencies
- **Axios** - HTTP client for API communication
- **Lucide React** - Modern icon library

### Backend
- **Spring Boot 3** - Enterprise-grade Java framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Data persistence layer
- **H2 Database** - Embedded database for development
- **Maven** - Build automation and dependency management

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **Java** (v17 or higher)
- **Maven** (v3.6 or higher)

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd SmartBank
   ```

2. **Start the application** (Automated)
   ```bash
   chmod +x start-dev.sh
   ./start-dev.sh
   ```

   This script will:
   - Kill any existing processes on ports 3000 and 8080
   - Start the Spring Boot backend on port 8080
   - Start the React frontend on port 3000
   - Open the application in your default browser

3. **Manual Setup** (Alternative)

   **Backend:**
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

   **Frontend:**
   ```bash
   cd frontend
   npm install
   npm start
   ```

### 🎯 Demo Credentials

Use these credentials to test the application:

```
Username: alex
Password: password123
```

## 📁 Project Structure

```
SmartBank/
├── frontend/                 # React application
│   ├── public/              # Static assets and favicon
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── common/      # Reusable components
│   │   │   └── ...          # Feature components
│   │   ├── images/          # Custom icons and logos
│   │   ├── services/        # API integration
│   │   ├── types/           # TypeScript definitions
│   │   ├── hooks/           # Custom React hooks
│   │   └── utils/           # Utility functions
│   └── package.json
├── backend/                 # Spring Boot application
│   ├── src/main/java/com/smartbank/
│   │   ├── controller/      # REST API endpoints
│   │   ├── service/         # Business logic
│   │   ├── repository/      # Data access layer
│   │   ├── model/           # Entity classes
│   │   └── config/          # Configuration classes
│   ├── src/main/resources/  # Application properties and data
│   └── pom.xml
├── start-dev.sh            # Development startup script
└── README.md
```

## 🔧 Available Scripts

### Frontend Scripts
```bash
npm start          # Start development server
npm run build      # Create production build
npm test           # Run test suite
npm run eject      # Eject from Create React App
```

### Backend Scripts
```bash
./mvnw spring-boot:run    # Start Spring Boot application
./mvnw clean package      # Build JAR file
./mvnw test              # Run tests
```

## 🎨 Design System

### Color Palette
- **Primary**: Purple gradients (`#8b5cf6` to `#e879f9`)
- **Background**: Dark slate (`#0f172a`, `#1e293b`)
- **Text**: White (`#ffffff`) with opacity variations
- **Accents**: Red for logout, purple for interactions

### Typography
- **Headings**: Bold, clean sans-serif
- **Body**: Medium weight for readability
- **UI Elements**: Consistent spacing and sizing

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Input Sanitization** - XSS protection and data validation
- **CORS Configuration** - Controlled cross-origin requests
- **Rate Limiting** - API abuse prevention
- **Secure Headers** - Enhanced security posture

## 📈 Performance Optimizations

- **Lazy Loading** - Components loaded on demand
- **Image Optimization** - Efficient asset delivery
- **Bundle Analysis** - Optimized build size
- **Error Boundaries** - Graceful error handling
- **Loading States** - Enhanced user experience

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Accounts
- `GET /api/accounts/user/{userId}` - Get user accounts
- `GET /api/accounts/{accountNumber}/balance` - Get account balance

### Transactions
- `GET /api/transactions/user/{userId}` - Get user transactions
- `POST /api/transactions` - Create new transaction

## 🚀 Production Deployment

### Frontend Deployment
1. Build the production bundle:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy the `build/` folder to your hosting service (Netlify, Vercel, AWS S3, etc.)

### Backend Deployment
1. Package the application:
   ```bash
   cd backend
   ./mvnw clean package
   ```

2. Deploy the generated JAR file:
   ```bash
   java -jar target/smartbank-0.0.1-SNAPSHOT.jar
   ```

### Environment Variables
Configure these for production:
- `SPRING_PROFILES_ACTIVE=prod`
- `JWT_SECRET=your-secret-key`
- `DATABASE_URL=your-database-url`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) section
2. Review the troubleshooting section below
3. Create a new issue with detailed information

## 🔧 Troubleshooting

### Common Issues

**Port Already in Use:**
```bash
# Kill processes on specific ports
lsof -ti:3000 | xargs kill -9
lsof -ti:8080 | xargs kill -9
```

**Database Connection Issues:**
- Ensure H2 database configuration is correct in `application.properties`
- Check if tables are being created properly

**CORS Errors:**
- Verify CORS configuration in `CorsConfig.java`
- Ensure frontend URL is whitelisted

**Build Failures:**
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

## 🏗️ Development Roadmap

- [ ] Mobile app development (React Native)
- [ ] Advanced analytics and reporting
- [ ] Investment portfolio management
- [ ] Bill payment integration
- [ ] Multi-language support
- [ ] Dark/Light theme toggle

---

<div align="center">
  <p>Built with ❤️ by the SmartBank Team</p>
  <p>© 2024 SmartBank. All rights reserved.</p>
</div>
