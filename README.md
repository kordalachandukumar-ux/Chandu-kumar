# P Srinivas & Associates - Corporate Compliance Portal

A professional, full-stack corporate compliance and legal services portal. This application features a modern, responsive, and animated user interface for clients to explore services, read compliance blogs, book consultations, and subscribe to newsletters.

The backend is built with Node.js and Express, configured with MongoDB, and features a smart fallback system that saves submissions to local JSON files if the database is temporarily unreachable, ensuring 100% uptime.

---

## 🚀 Features

- **Dynamic Homepage**: High-performance dashboard featuring compliance metrics, testimonials, and structured services.
- **Service Catalog**: Highlights key consulting areas, including Corporate Law, ROC filings, FEMA, Secretarial Audits, and Tax compliance.
- **Enquiry & Consultation Form**: Interactive client booking system communicating with the backend API.
- **Newsletter Subscription**: Instant email subscription with double-subscription checks.
- **Interactive Compliance Blogs**: Serves real-time blogs, articles, and compliance alerts.
- **Smart Local Fallback**: When MongoDB is down, the API falls back to JSON file storage in `backend/data/` for uninterrupted service.
- **WhatsApp Integration**: Floating WhatsApp widget allowing users to chat directly with experts.
- **Smooth Animations**: Sleek transitions and scroll-triggered animations powered by Framer Motion.
- **Responsive Layout**: Designed for mobile, tablet, and desktop screens using Tailwind CSS.

---

## 🛠️ Technologies Used

### Frontend
- **React 19** - Component-based user interface library
- **Vite** - Lightning-fast frontend build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework for custom styling
- **Framer Motion** - Production-ready animation library for React
- **Lucide React** - High-quality clean icon pack

### Backend
- **Node.js** - Server-side JavaScript execution environment
- **Express** - Fast, opinionated, minimalist web framework
- **MongoDB & Mongoose** - Document-based NoSQL database & ODM
- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing middleware

---

## 📂 Folder Structure

```
├── backend/                   # Express backend server
│   ├── data/                  # Local fallback database files (gitignored)
│   ├── src/
│   │   ├── config/            # DB connection & fallback logic
│   │   ├── models/            # Mongoose schemas (Enquiry, Newsletter)
│   │   ├── routes/            # Express router (API routes)
│   │   └── server.js          # Entry point for backend server
│   ├── .env.example           # Example env variables template
│   ├── package.json           # Backend npm package definition
│   └── vercel.json            # Vercel serverless deployment config
│
├── frontend/                  # React + Vite frontend
│   ├── public/                # Static public assets
│   ├── src/
│   │   ├── components/        # Reusable layout components (Navbar, Footer, WhatsApp chat, etc.)
│   │   ├── pages/             # Page components (Home, About, Services, Team, Blog, Contact)
│   │   ├── index.css          # Main stylesheet with Tailwind directives
│   │   └── main.jsx           # React app mount & entry script
│   ├── index.html             # Main index template
│   ├── tailwind.config.js     # Tailwind customization file
│   ├── vite.config.js         # Vite environment config
│   └── package.json           # Frontend npm package definition
│
├── .gitignore                 # Specifies files for Git to ignore
├── package.json               # Root monorepo configuration (manages simultaneous runs)
└── README.md                  # Project documentation
```

---

## 🔧 Installation & Setup

Follow these steps to download, install, and run this project locally:

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/compliance-portal.git
cd compliance-portal
```

### 2. Configure Environment Variables
Inside the `backend/` directory, copy the `.env.example` file to `.env`:
```bash
cp backend/.env.example backend/.env
```
Open `backend/.env` and update the port or database URI if necessary:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/srinivas_associates
CLIENT_URL=http://localhost:5173
```

### 3. Install All Dependencies
We have configured a root script to install dependencies for both the frontend and backend simultaneously. In the **root directory**, run:
```bash
npm run install:all
```

---

## 💻 Running the Project

You can run both frontend and backend servers concurrently with a single command from the root directory:

```bash
npm run dev
```

This starts:
- **Backend Server**: running on `http://localhost:5000`
- **Frontend App**: running on `http://localhost:5173`

### Separate Execution (Optional)
If you wish to run the client and server separately:
- **Run Backend**: `npm run dev:backend` (from the root) or `npm run dev` (from inside `/backend`)
- **Run Frontend**: `npm run dev:frontend` (from the root) or `npm run dev` (from inside `/frontend`)

---

## 🖥️ Screenshots

*(Add screenshots of your application here after deployment to show off your UI)*
| Home Dashboard | Services Page |
|---|---|
| ![Home Screen](./frontend/public/screenshot-home.png) | ![Services Screen](./frontend/public/screenshot-services.png) |

---

## 👤 Author

- **P Srinivas & Associates**
- Development & Compliance Team
