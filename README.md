# HireFlow 💼

A full-stack job portal built with the MERN stack (MongoDB, Express, React, Node.js). HireFlow connects candidates with recruiters: candidates can browse jobs, save them, apply with a PDF resume and track their applications, while recruiters post and manage jobs, review applicants and update application statuses, with real-time notifications sent to candidates.

## Live Demo

https://hireflow-wxwf.onrender.com/

> Hosted on Render's free plan. If the site has been idle, the first request can take up to a minute while the server wakes up.

---

## Features

### For Candidates
- **Job Browsing**: Explore published jobs with title, company, location, salary, employment type and experience level
- **Search & Filters**: Find jobs by keyword, location and employment type (Full-Time, Part-Time, Internship, Contract, Remote)
- **Save Jobs**: Bookmark jobs to apply later and view them on the Saved Jobs page
- **Apply Online**: Submit a cover letter and a PDF resume (up to 5 MB), stored securely on Cloudinary
- **Application Tracking**: Follow every application's status (Pending, Reviewed, Accepted, Rejected) from the dashboard
- **Real-Time Notifications**: Get notified instantly when a recruiter updates your application, with an unread counter
- **Profile Management**: Update your personal details and skills

### For Recruiters
- **Job Management**: Create, edit and delete job posts with skills, salary, experience level and deadline
- **Job Status Control**: Keep jobs as Draft, Publish them, or Close them when hiring is done
- **Applicant Review**: View all applicants for each job, read cover letters and open their resumes
- **Status Updates**: Mark applications as Reviewed, Accepted or Rejected, which notifies the candidate in real time
- **Recruiter Dashboard**: Overview of your jobs and applications, grouped and filterable by status

### Security & Accounts
- **Email Verification**: New accounts receive a verification link (valid for 15 minutes) before they can log in
- **JWT Authentication**: Secure, token-based login sessions
- **Password Hashing**: Passwords are hashed with bcrypt
- **Role-Based Access**: Protected routes and APIs for candidates and recruiters

---

## User Roles

| Role | Access |
|------|--------|
| **Candidate** | Browse and search jobs, save jobs, apply with a resume, track applications, receive notifications, manage profile |
| **Recruiter** | Create, edit, publish and close jobs, view applicants, update application statuses, manage profile |
| **Guest** | View the landing page, register and log in |

---

## Technologies Used

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, React Router, Tailwind CSS, Axios, Socket.io Client |
| **Backend** | Node.js, Express 5 |
| **Database** | MongoDB Atlas with Mongoose |
| **Real-Time** | Socket.io |
| **Authentication** | JSON Web Tokens (JWT), bcrypt |
| **File Storage** | Cloudinary (resume uploads with Multer) |
| **Email** | Brevo API (online), Nodemailer with Gmail SMTP (local) |
| **Hosting** | Render (API as a Web Service, frontend as a Static Site) |

---

## Installation

### Prerequisites

- Node.js 20 or higher
- A MongoDB Atlas account (free M0 cluster)
- A Cloudinary account (free plan)
- A Gmail account with an App Password, or a Brevo account, for verification emails

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/AshwinMaharjan/hireflow-job-platform.git
   cd hireflow-job-platform
   ```

2. **Set up the backend**
   ```bash
   cd server
   npm install
   ```

   Copy `.env.example` to `.env` and fill in your own values:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/hireflow
   JWT_SECRET=<long random string>

   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=

   CLIENT_URL=http://localhost:5173

   # Local email (Gmail SMTP)
   EMAIL_USER=
   EMAIL_PASS=
   ```

   Start the API:
   ```bash
   npm run dev
   ```

3. **Set up the frontend** (in a new terminal)
   ```bash
   cd client
   npm install
   npm run dev
   ```

   The frontend uses `http://localhost:5000` by default. To point it at another API, create `client/.env` with:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

4. **Open the application**
   - Visit: `http://localhost:5173`

> Never commit your `.env` files. They contain your database password and API keys.

For deploying the project for free on Render, see [DEPLOY.md](DEPLOY.md).

---

## Usage

### Candidate
- Register as a **Candidate** and verify your email from the link sent to your inbox
- Log in and browse or search available jobs
- Save jobs you like, or open a job and click **Apply** to send your cover letter and PDF resume
- Track your application statuses on the dashboard and check the notifications bell for updates

### Recruiter
- Register as a **Recruiter** and verify your email
- Create a new job, then publish it when it's ready
- Open **My Jobs** to edit, close or delete jobs and view applicants
- Review each applicant's resume and cover letter, then mark them Reviewed, Accepted or Rejected

---

## API Overview

| Route | Description |
|-------|-------------|
| `/api/auth` | Register, log in and verify email |
| `/api/users` | Profile, saved jobs |
| `/api/jobs` | Create, list, view, update, publish/close and delete jobs |
| `/api/applications` | Apply to a job, list my applications, view applicants, update status |
| `/api/notifications` | List notifications, unread count, mark as read |

---

## Project Structure

```
hireflow-job-platform/
├── client/                 # React frontend (Vite + Tailwind CSS)
│   ├── public/
│   └── src/
│       ├── components/     # Navbar, job and application cards, protected routes
│       ├── pages/          # Home, auth, dashboards, jobs, applicants, notifications
│       ├── services/       # Axios API client and Socket.io client
│       └── config.js       # API URL configuration
├── server/                 # Express backend
│   ├── config/             # MongoDB and Cloudinary setup
│   ├── controllers/        # Route logic
│   ├── middleware/         # Auth, role checks and file uploads
│   ├── models/             # User, Job, Application, Notification
│   ├── routes/             # API routes
│   ├── utils/              # Email sending
│   ├── socket.js           # Socket.io setup
│   └── server.js           # Application entry point
├── HireFlow API/           # API request collection and sample resumes for testing
├── screenshots/            # README images
└── DEPLOY.md               # Free deployment guide (Render + MongoDB Atlas)
```

---

## Screenshots

- Landing Page: <img width="1200" alt="HireFlow landing page" src="screenshots/landing-page.png" />

> More screenshots (dashboards, job details, applicants and notifications) coming soon.

---

## Roadmap

- [ ] Admin panel for verifying companies and managing users
- [ ] Forgot password and password reset by email
- [ ] Resend verification email option
- [ ] Interview scheduling between recruiters and candidates
- [ ] Job recommendations based on candidate skills
- [ ] Pagination for job and applicant lists

---

## Contact

Have questions or want to contribute? Reach out:

- **GitHub**: [AshwinMaharjan](https://github.com/AshwinMaharjan)
- **Email**: [maharjan.ashwin098@gmail.com](mailto:maharjan.ashwin098@gmail.com)

---

> Built with 💼 and the MERN stack. HireFlow — find work that actually fits.
