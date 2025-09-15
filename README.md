🎓 College Forum with Alumni

A web platform designed to connect students with alumni for mentorship, discussions, and networking.  
Built with Next.js, TypeScript, Tailwind CSS, and MongoDB Atlas, the system enables secure communication, role-based interactions, and real-time updates.

------------------------------------------------------------

🚀 Features

- User Authentication: Secure login/signup with JWT & bcrypt  
- Admin Approval System: Alumni must be approved before joining the forum  
- Role-Based Access Control: Student, Alumni, and Admin roles with different permissions  
- Forum Module: Students and alumni can create posts, comment, and engage in discussions  
- Mentorship Requests: Students can request mentorship; alumni can accept/reject  
- Notifications: Real-time updates for posts, comments, and mentorship requests  
- Profile Management: Edit user details and track activity  
- Deployment: Frontend + backend hosted on Vercel, database on MongoDB Atlas  

------------------------------------------------------------

🛠️ Tech Stack

Frontend & Backend: Next.js (React + TypeScript)  
Styling: Tailwind CSS, PostCSS  
Database: MongoDB Atlas  
Authentication: JWT (JSON Web Tokens) + bcrypt  
Hosting: Vercel (app + API routes), MongoDB Atlas (cloud DB)  
Testing: Jest  
Linting: ESLint  

------------------------------------------------------------

📂 Project Structure

college-alumni-app/  
 ├── .next/                 Next.js build output  
 ├── node_modules/          Installed dependencies  
 ├── public/                Static assets (images, icons, etc.)  
 ├── src/                   Main application source code  
 │   ├── app/               Next.js app router  
 │   ├── components/        Reusable UI components  
 │   ├── lib/               Database connection & helpers  
 │   ├── pages/api/         API routes (auth, forum, mentorship)  
 │   ├── styles/            Global Tailwind styles  
 │   └── types/             TypeScript types & interfaces  
 ├── .env                   Environment variables  
 ├── .gitignore             Git ignored files  
 ├── components.json        Component config  
 ├── eslint.config.mjs      ESLint rules  
 ├── jest.config.js         Jest testing setup  
 ├── middleware.ts          Next.js middleware (auth, RBAC, etc.)  
 ├── next-env.d.ts          Next.js TypeScript environment  
 ├── next.config.ts         Next.js project configuration  
 ├── package.json           Project dependencies & scripts  
 ├── package-lock.json      NPM lock file  
 ├── pnpm-lock.yaml         PNPM lock file (if used)  
 ├── postcss.config.mjs     PostCSS config for Tailwind  
 ├── tailwind.config.ts     Tailwind CSS configuration  
 └── tsconfig.json          TypeScript configuration  

------------------------------------------------------------

⚙️ Installation & Setup

1. Clone the repo  
   git clone https://github.com/Samiya-120/college-alumni-app.git  
   cd college-alumni-app  

2. Install dependencies  
   npm install  

3. Setup environment variables  
   Create a .env.local file in the root and add:  
   Database URL
   DATABASE_URL=MONGODB_URI=mongodb://127.0.0.1:27017/college-forum
   JWT Secret
   JWT_SECRET=b77440fbab157d6326a4c5318c3f1660b451d7983627b0b7421edb21f38a7f502a83e25d4be42d31aeb34b0031f642cca3dfffe55eba738feb51cd904b272c08  
   NEXT_PUBLIC_BASE_URL=http://localhost:3000  

4. Run the development server  
   npm run dev  
   App will be available at http://localhost:3000  

------------------------------------------------------------

🔑 API Endpoints (Examples)

Endpoint: /api/auth/register    Method: POST   Description: Register a new user  
Endpoint: /api/auth/login       Method: POST   Description: Login and receive JWT token  
Endpoint: /api/forums           Method: GET    Description: Get all forum posts  
Endpoint: /api/forums           Method: POST   Description: Create a new forum post  
Endpoint: /api/comments/:postId Method: POST   Description: Add a comment to a post  
Endpoint: /api/mentorship/request Method: POST Description: Send mentorship request  
Endpoint: /api/mentorship/respond Method: POST Description: Alumni accepts/rejects a request  

------------------------------------------------------------

🗄️ Database Schema (MongoDB)

User: id, name, email, passwordHash, role, status  
Post: id, authorId, title, content, createdAt  
Comment: id, postId, authorId, content, createdAt  
Mentorship: id, studentId, alumniId, status (pending/accepted/rejected)  
Notification: id, userId, type, message, read  

------------------------------------------------------------

✅ Testing

- API tested via Postman  
- Unit tests with Jest  
- Manual functional testing on deployed app  

------------------------------------------------------------

📦 Deployment

Frontend + Backend: Vercel  
Database: MongoDB Atlas  
CI/CD: GitHub Actions (planned)  

------------------------------------------------------------

🤝 Contributing

1. Fork the repo  
2. Create your feature branch  
   git checkout -b feature/YourFeature  
3. Commit your changes  
   git commit -m "Add YourFeature"  
4. Push to branch  
   git push origin feature/YourFeature  
5. Open a Pull Request  



------------------------------------------------------------

👩‍💻 Authors

Farwa Rashid   
Eman  
Samiya  

------------------------------------------------------------

🌐 Live Demo

College Alumni App: https://college-alumni-app.vercel.app/forums
