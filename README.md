# ResumeAI — AI-Powered Resume Analyzer

ResumeAI is a full-stack MERN application that uses Google's Gemini AI to analyze resumes and provide personalized feedback to help users improve their resumes.

Users can upload PDF resumes, receive AI-generated analysis, review improvement suggestions, and access their previous reports through a personalized dashboard.

## 🌐 Live Demo

[Click here to use ResumeAI](https://resume-ai-gold-three.vercel.app/)

## ✨ Features

- **User Authentication:** Secure signup and login using JWT authentication and bcrypt password hashing.
- **AI Resume Analysis:** Analyze uploaded PDF resumes using Google's Gemini AI.
- **Resume Feedback:** Get resume scores, insights, and personalized improvement suggestions.
- **Dashboard:** View resume analysis activity and previous reports.
- **Analysis History:** Save, revisit, and delete previous resume analyses.
- **Detailed Reports:** Open individual analysis reports and review results.
- **PDF Export:** Download analysis reports as PDF files.
- **Profile Management:** Update account name and email.
- **Password Management:** Change account password securely.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- Axios
- React Router
- Lucide React
- jsPDF

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Multer
- pdf-parse

### AI Integration
- Google Gemini API (`gemini-2.5-flash`)

## 📸 Screenshots

### Login Page
![ResumeAI Login](screenshots/login.png)

### Dashboard
![ResumeAI Dashboard](screenshots/dashboard.png)

### AI Analysis Report
![ResumeAI Analysis Report](screenshots/analysis-report.png)

### Settings Page
![ResumeAI Settings](screenshots/settings.png)

## 📁 Project Structure

```text
ResumeAI/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── ...
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── index.js
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── analysis-report.png
│   └── settings.png
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Krishika-25/ResumeAI.git
cd ResumeAI
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Add your own MongoDB connection string, JWT secret, and Gemini API key.

Start the backend:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend will run at:

`http://localhost:5173`

## 🔐 Environment Variables

The application requires the following environment variables:

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used for JWT authentication |
| GEMINI_API_KEY | Google Gemini API key |

**Important:** Never commit your `.env` file, API keys, database credentials, or other sensitive information to GitHub.

## 🚀 Future Scope

- Additional resume evaluation metrics.
- More detailed skill and keyword analysis.
- Further improvements to AI-generated recommendations.

## 👩‍💻 Author

**Krishika Dhiman**

- GitHub: [Krishika-25](https://github.com/Krishika-25)
- LinkedIn: [Krishika Dhiman](https://www.linkedin.com/in/krishika-dhiman-a8358028a/)

---

⭐ If you find this project interesting, consider giving the repository a star!
