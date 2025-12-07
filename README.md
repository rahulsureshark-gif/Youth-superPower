# Youth SuperPower 🚀
**Vercel: https://youth-super-power.vercel.app/
🔐 Demo Login Credentials
⚠️ Only for testing. Do NOT use in production.

Email: rahul@gmail.com  
Password: rahul@2004**

**AI Co-Pilot for Youth Empowerment**

A production-ready full-stack AI platform that empowers youth with intelligent tools for career growth, safety, civic awareness, and personal development.

## ✨ Features

### 🎯 Core AI Tools

1. **Career Co-Pilot AI**
   - Smart job matching and recommendations
   - AI-powered resume building
   - Interview preparation assistance
   - Personalized career guidance
   - Skill development roadmaps

2. **Scam & Safety Detector**
   - Fake job posting detection
   - News authenticity verification
   - Scam pattern recognition
   - Safety recommendations
   - Real-time alerts

3. **Civic Rights AI Bot**
   - Legal rights information
   - Government schemes database
   - RTI (Right to Information) filing assistance
   - Civic process navigation
   - Step-by-step guidance

4. **AI Mentor & Progress Tracker**
   - SMART goal setting
   - Habit tracking
   - Progress monitoring
   - Personalized motivation
   - Achievement milestones

5. **Anti-Corruption Awareness**
   - Corruption education
   - Safe incident reporting
   - Whistleblower protection info
   - Transparency initiatives
   - Community empowerment

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: JavaScript/TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Authentication**: Firebase Auth (Email/Password)
- **Database**: Firebase Firestore
- **AI**: OpenAI GPT-4o-mini (with mock fallback)
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Yarn package manager
- Firebase account
- OpenAI API key (optional - has mock fallback)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd youth-superpower
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Configure environment variables**
   
   Create `.env.local` file in the root directory:
   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

   # OpenAI API Key (Optional)
   OPENAI_API_KEY=your_openai_key
   ```

4. **Run the development server**
   ```bash
   yarn dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
youth-superpower/
├── app/
│   ├── api/
│   │   └── [[...path]]/
│   │       └── route.js          # API routes (chat, health)
│   ├── dashboard/
│   │   └── page.js                # Main dashboard with AI tools
│   ├── login/
│   │   └── page.js                # Login page
│   ├── signup/
│   │   └── page.js                # Signup page
│   ├── layout.js                  # Root layout
│   ├── page.js                    # Landing page
│   └── globals.css                # Global styles
├── components/
│   └── ui/                        # shadcn/ui components
├── lib/
│   ├── firebaseClient.ts          # Firebase initialization
│   ├── openaiClient.ts            # OpenAI client
│   └── utils.js                   # Utility functions
├── .env.local                     # Environment variables
├── package.json
└── README.md
```

## 🎨 Design System

### Color Palette

- **Background**: `#050510`, `#070818`, `#0a0a1f`
- **Primary Gradient**: Purple (`#4f46e5`) → Cyan (`#22d3ee`)
- **Text**: White (`#ffffff`), Gray (`#9ca3af`)
- **Accents**: 
  - Purple: `#8b5cf6`, `#a855f7`
  - Cyan: `#06b6d4`, `#22d3ee`
  - Emerald: `#10b981`
  - Pink: `#ec4899`

### UI Components

- **Glassmorphism cards**: Semi-transparent backgrounds with blur effect
- **Gradient buttons**: Smooth purple-to-cyan gradients
- **Rounded corners**: `rounded-xl`, `rounded-2xl` for modern look
- **Smooth transitions**: All interactive elements have hover effects

## 🔐 Authentication Flow

1. **Signup**: Create account with email/password
2. **Login**: Sign in with existing credentials
3. **Protected Routes**: Dashboard requires authentication
4. **Logout**: Sign out and return to home

## 🤖 AI Integration

### OpenAI Integration

The app uses OpenAI's GPT-4o-mini model for intelligent responses. Each AI tool has a specialized system prompt:

- **Career Co-Pilot**: Job search and career guidance
- **Scam Detector**: Safety and verification
- **Civic Bot**: Rights and government schemes
- **Mentor**: Personal growth and goal setting
- **Awareness**: Anti-corruption education

### Mock Fallback

If OpenAI API is unavailable, the system automatically falls back to high-quality mock responses, ensuring the app always works.

## 📡 API Endpoints

### POST `/api/chat`

Chat with AI tools.

**Request:**
```json
{
  "messages": [
    {"role": "user", "content": "I need help with my resume"}
  ],
  "category": "career"
}
```

**Response:**
```json
{
  "message": "AI response here...",
  "source": "openai" // or "mock"
}
```

**Categories**: `career`, `scam`, `civic`, `mentor`, `awareness`

### GET `/api/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-12-07T04:29:49.636Z",
  "service": "Youth SuperPower API"
}
```

## 🧪 Testing

### Manual Testing

1. **Landing Page**: Visit `/` - should see hero section and features
2. **Signup**: Create new account at `/signup`
3. **Login**: Sign in at `/login`
4. **Dashboard**: Access `/dashboard` - try all 5 AI tools
5. **Chat**: Send messages in each tool category
6. **Logout**: Sign out and verify redirect

### API Testing

```bash
# Test chat endpoint
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages": [{"role": "user", "content": "Hello"}], "category": "career"}'

# Test health endpoint
curl http://localhost:3000/api/health
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

Compatible with any Next.js hosting platform:
- Netlify
- AWS Amplify
- Railway
- Render

## 🔒 Security Features

- ✅ Firebase Authentication with secure email/password
- ✅ Environment variables for sensitive data
- ✅ Server-side API routes (no client-side API keys)
- ✅ Protected routes with auth checks
- ✅ Input validation and error handling

## 🎯 Future Enhancements

- [ ] User profile management
- [ ] Chat history persistence in Firestore
- [ ] File upload for resume analysis
- [ ] Job search API integration
- [ ] Mobile app (React Native)
- [ ] Multilingual support
- [ ] Advanced analytics dashboard
- [ ] Community features (forums, mentorship matching)

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API key | Yes |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | Yes |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID | Yes |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | Yes |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID | Yes |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase app ID | Yes |
| `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` | Firebase measurement ID | No |
| `OPENAI_API_KEY` | OpenAI API key | No (has fallback) |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **OpenAI** for GPT models
- **Firebase** for authentication and database
- **Vercel** for Next.js framework
- **shadcn/ui** for beautiful UI components
- **Radix UI** for accessible primitives

## 📧 Support

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ for the next generation**

Youth SuperPower © 2025 - Empowering Youth with AI
