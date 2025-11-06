# 📋 Task Management App with TypeScript

A modern, feature-rich task management application built with React, TypeScript, and powered by Auth0 authentication. This app provides a comprehensive solution for organizing and tracking tasks with a beautiful, responsive interface.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)
![Auth0](https://img.shields.io/badge/Auth0-EB5424?style=for-the-badge&logo=auth0&logoColor=white)


## ✨ Features

### 🔐 **Authentication & Security**
- **Auth0 Integration**: Secure login/logout with social authentication
- **Protected Routes**: Secure access to task management features
- **User Profile**: Personalized experience with user information
- **Session Management**: Automatic token refresh and secure storage

### 📊 **Task Management**
- **CRUD Operations**: Create, read, update, and delete tasks
- **Task Status Tracking**: Todo, In Progress, Completed status management
- **Priority Levels**: High, Medium, Low priority assignment
- **Due Date Management**: Set and track task deadlines
- **Rich Descriptions**: Detailed task descriptions with full editing

### 🎨 **User Interface**
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Clean, intuitive interface with Bootstrap 5
- **Dark/Light Compatible**: Consistent theming across the application
- **Interactive Components**: Modal dialogs, form validation, and smooth transitions
- **Accessibility**: WCAG compliant with proper ARIA labels

### 📈 **Analytics & Insights**
- **Task Statistics**: Real-time completion rates and progress tracking
- **Visual Dashboards**: Interactive charts and progress indicators
- **Performance Metrics**: Task completion trends and productivity insights
- **Overdue Tracking**: Automatic identification of overdue tasks

### 🔄 **State Management**
- **Context API**: Centralized state management with TypeScript
- **localStorage Persistence**: Tasks automatically saved locally
- **Real-time Updates**: Instant UI updates across components
- **Error Handling**: Comprehensive error boundaries and recovery

### 📁 **Data Management**
- **Export/Import**: JSON-based task data export and import
- **Backup & Restore**: Easy data backup and restoration
- **Bulk Operations**: Mass delete, status updates, and management
- **Data Validation**: Robust form validation and error handling

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-management-app-typescript
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Auth0**
   - Create an Auth0 account at [auth0.com](https://auth0.com)
   - Create a new Single Page Application
   - Configure the following settings:
     - **Allowed Callback URLs**: `http://localhost:5173`
     - **Allowed Logout URLs**: `http://localhost:5173`
     - **Allowed Web Origins**: `http://localhost:5173`

4. **Set up environment variables**
   ```bash
   # Create .env file in the root directory
   VITE_AUTH0_DOMAIN=your-auth0-domain.auth0.com
   VITE_AUTH0_CLIENT_ID=your-auth0-client-id
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Architecture


### 🔧 Tech Stack

#### **Frontend Framework**
- **React 19.1.1**: Latest React with concurrent features
- **TypeScript 5.9.3**: Strong typing and enhanced developer experience
- **Vite 7.1.7**: Fast build tool with HMR support

#### **UI Framework**
- **Bootstrap 5.3.8**: Responsive CSS framework
- **React Bootstrap 2.10.10**: Bootstrap components for React
- **Custom CSS**: Additional styling for enhanced UI

#### **Routing & Navigation**
- **React Router DOM 7.9.5**: Client-side routing with TypeScript support
- **Protected Routes**: Authentication-based route protection

#### **Authentication**
- **Auth0 React SDK 2.8.0**: Secure authentication with social logins
- **JWT Tokens**: Secure token-based authentication

#### **State Management**
- **React Context API**: Centralized state management
- **useReducer**: Predictable state updates
- **localStorage**: Client-side data persistence

#### **Development Tools**
- **ESLint**: Code linting and quality assurance
- **TypeScript ESLint**: TypeScript-specific linting rules
- **Vite Plugin React**: React support for Vite

## 📱 Usage Guide

### 🔐 **Getting Started**
1. **Login**: Use the Auth0 login to authenticate
2. **Dashboard**: View your task overview and statistics
3. **Create Tasks**: Click "New Task" to create your first task
4. **Manage Tasks**: Edit, delete, or change task status as needed

### ✅ **Task Management**
- **Create**: Use the "New Task" button or quick-add form
- **Edit**: Click the edit icon on any task
- **Status**: Change status using dropdown or quick actions
- **Delete**: Remove tasks with confirmation dialog
- **Details**: Click on tasks to view detailed information

### 📊 **Dashboard Features**
- **Statistics Cards**: View completion rates and task counts
- **Recent Activity**: See your latest task updates
- **Upcoming Deadlines**: Track tasks with approaching due dates
- **Quick Actions**: Fast access to common operations

### 🔄 **Data Management**
- **Export**: Download your tasks as JSON file
- **Import**: Upload previously exported task files
- **Backup**: Regular automatic saves to localStorage
- **Sync**: Real-time updates across browser tabs

## 🛠️ Development

### **Available Scripts**

- `npm run dev` - Start development server with HMR
- `npm run build` - Build production-ready application
- `npm run lint` - Run ESLint code analysis
- `npm run preview` - Preview production build locally

### **Development Workflow**

1. **Code Structure**: Follow the established folder structure
2. **TypeScript**: Use strict typing for all components
3. **Components**: Create reusable, well-documented components
4. **State Management**: Use Context API for shared state
5. **Testing**: Test components and functionality thoroughly

### **Adding New Features**

1. **Define Types**: Add TypeScript interfaces in `types/`
2. **Create Components**: Build reusable components in `components/`
3. **Update Context**: Extend Context API if needed
4. **Add Routes**: Include new pages in routing setup
5. **Style Components**: Use Bootstrap classes and custom CSS

## 🎯 Key Features Explained

### **Context API Implementation**
The application uses React's Context API for state management:
- **Centralized State**: Single source of truth for all tasks
- **Type Safety**: Full TypeScript integration
- **Performance**: Optimized re-renders and efficient updates
- **Persistence**: Automatic localStorage integration

For detailed Context API documentation, see `CONTEXT_API_GUIDE.md`.

### **Authentication Flow**
Secure authentication powered by Auth0:
- **Social Login**: Google, GitHub, and more
- **Security**: Industry-standard JWT tokens
- **Session Management**: Automatic token refresh
- **Protected Routes**: Secure access control

### **Responsive Design**
Modern, mobile-first design approach:
- **Bootstrap Grid**: Responsive layout system
- **Mobile Optimized**: Touch-friendly interfaces
- **Cross-browser**: Consistent experience across browsers
- **Accessibility**: WCAG compliance and screen reader support

## 🔒 Security

### **Authentication Security**
- ✅ Auth0 integration with industry-standard security
- ✅ JWT token-based authentication
- ✅ Secure token storage and refresh
- ✅ Protected routes and components

### **Data Security**
- ✅ Client-side data validation
- ✅ XSS protection through React's built-in sanitization
- ✅ CSRF protection via Auth0 tokens
- ✅ Secure localStorage usage

### **Privacy**
- ✅ No server-side data storage (client-side only)
- ✅ Auth0 handles user data securely
- ✅ No tracking or analytics
- ✅ Data export/import for user control

## 📈 Performance

### **Optimization Features**
- ⚡ Vite for fast development and build times
- ⚡ React 19 concurrent features for smooth UI
- ⚡ Efficient Context API implementation
- ⚡ Lazy loading and code splitting ready
- ⚡ Optimized bundle size with tree shaking

### **Performance Metrics**
- 🎯 Fast initial load times
- 🎯 Smooth animations and transitions
- 🎯 Efficient memory usage
- 🎯 Minimal re-renders with optimized Context

## 🤝 Contributing

### **Development Setup**
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes with proper TypeScript typing
4. Test your changes thoroughly
5. Commit with descriptive messages: `git commit -m 'Add amazing feature'`
6. Push to your branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

### **Coding Standards**
- Use TypeScript for all new code
- Follow existing component patterns
- Add proper error handling
- Include comprehensive comments
- Test on multiple screen sizes
- Ensure accessibility compliance

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎉 Acknowledgments

- **React Team** - For the amazing React framework
- **Auth0** - For secure authentication services
- **Bootstrap Team** - For the excellent CSS framework
- **Vite Team** - For the fast build tool
- **TypeScript Team** - For enhanced JavaScript development

## 📞 Support

If you encounter any issues or have questions:

1. **Documentation**: Check this README and `CONTEXT_API_GUIDE.md`
2. **Issues**: Create an issue on the repository
3. **Discussions**: Use GitHub Discussions for questions
4. **Auth0 Support**: Check Auth0 documentation for authentication issues

---

**Built with ❤️ using React, TypeScript, and modern web technologies**

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
