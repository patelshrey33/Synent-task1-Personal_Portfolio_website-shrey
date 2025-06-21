# FUTURE_FF_01 - Full Stack Web Application

A modern full-stack web application built with React frontend and Node.js/Express backend.

## 🚀 Project Structure

```
project-1/
├── client/          # React frontend application
│   ├── public/      # Static files
│   ├── src/         # React source code
│   └── package.json # Frontend dependencies
├── server/          # Node.js/Express backend
│   ├── routes/      # API routes
│   ├── public/      # Static files
│   ├── bin/         # Server startup scripts
│   └── package.json # Backend dependencies
└── README.md        # This file
```

## 🛠️ Technologies Used

### Frontend
- **React** - JavaScript library for building user interfaces
- **CSS3** - Modern styling with responsive design

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **RESTful API** - API endpoints for data communication

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 14 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Git](https://git-scm.com/) (for version control)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/patelshrey33/FUTURE_FF_01.git
cd FUTURE_FF_01
```

### 2. Install Dependencies

#### Install Backend Dependencies
```bash
cd server
npm install
```

#### Install Frontend Dependencies
```bash
cd ../client
npm install
```

## 🏃‍♂️ Running the Application

### Start the Backend Server

```bash
cd server
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your environment).

### Start the Frontend Application

Open a new terminal window and run:

```bash
cd client
npm start
```

The React app will open in your browser at `http://localhost:3000` (or the next available port).

## 📁 API Endpoints

The backend provides the following API endpoints:

- `GET /` - Home page
- `GET /users` - Get users data
- `POST /contact` - Submit contact form

## 🎨 Features

- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Modern UI** - Clean and professional user interface
- **Contact Form** - Functional contact form with backend integration
- **Project Showcase** - Display of projects and skills
- **About Section** - Professional timeline and experience

## 🔧 Development

### Project Structure Details

#### Frontend (`client/`)
- `src/App.js` - Main React component
- `src/App.css` - Styling for the application
- `public/index.html` - HTML template

#### Backend (`server/`)
- `app.js` - Main Express application
- `routes/` - API route handlers
- `bin/www` - Server startup script

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Shrey Patel**
- GitHub: [@patelshrey33](https://github.com/patelshrey33)

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js community for the robust backend framework
- All contributors and supporters

---

**Happy Coding! 🎉** 