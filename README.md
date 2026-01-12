<p align="center">
  <img src="https://gosatprep.com/favicon.png" alt="GoSATPrep Logo" width="120" height="120"/>
</p>

<h1 align="center">GoSATPrep</h1>

<p align="center">
  <strong>AI-Powered Personalized SAT Preparation Platform</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2-61DAFB?logo=react" alt="React Version"/>
  <img src="https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Platform-Web-lightgrey" alt="Platform"/>
  <img src="https://img.shields.io/badge/Vite-5.0+-646CFF?logo=vite" alt="Vite"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/AI_Tutor-Powered-green" alt="AI Powered"/>
  <img src="https://img.shields.io/badge/Subjects-Math%20%7C%20English-blue" alt="Subjects"/>
  <img src="https://img.shields.io/badge/Dark_Mode-Supported-purple" alt="Dark Mode"/>
</p>

---

## 📖 Overview

**GoSATPrep** is a modern, AI-powered web application designed to help students achieve their target SAT scores through personalized learning experiences. The platform combines intelligent study plans, adaptive practice tests, and real-time AI tutoring to create a comprehensive SAT preparation ecosystem.

### 🎯 The Problem

Students preparing for the SAT face significant challenges:

- Lack of personalized study plans tailored to individual strengths and weaknesses
- Generic practice materials that don't adapt to learning progress
- Limited access to on-demand tutoring and explanations
- Difficulty tracking progress and maintaining study motivation
- Expensive private tutoring that isn't accessible to everyone

### 💡 The Solution

GoSATPrep provides:

- **AI-Powered Tutoring**: On-demand assistance that explains concepts and provides hints
- **Personalized Study Plans**: Adaptive learning paths for Math and English sections
- **Full-Length Mock Tests**: Digital SAT format with timed modules and instant scoring
- **Gamified Learning**: XP system, study streaks, and achievements to maintain motivation
- **Progress Analytics**: Detailed insights into performance across topics and question types

---

## 👨‍💻 My Role & Contributions

As the **Lead Frontend Developer**, I was responsible for:

### Core Development

- 🏗️ **Architected** the entire React application using feature-based modular architecture
- 📱 **Built** 25+ page components and 30+ reusable UI components
- 🤖 **Implemented** AI tutoring chat interface with real-time streaming responses
- 🎨 **Developed** comprehensive design system with dark/light theme support

### Technical Challenges Solved

- ⚡ **Performance**: Implemented lazy loading and code splitting for 60% faster initial load
- 🔐 **Authentication**: Built multi-stage auth flow (email verification, onboarding, subscription)
- 💳 **Subscriptions**: Integrated RevenueCat for web-based subscription management
- 📊 **Analytics**: Set up Hotjar heatmaps and Meta Pixel for conversion tracking

### Backend & Infrastructure

- ☁️ **Firebase**: Designed Firestore data models for users, study plans, and progress tracking
- 🔐 **Authentication**: Integrated Email/Password and Google Sign-In
- 📊 **Analytics**: Set up Firebase Analytics, Hotjar, and Meta Pixel tracking
- 💰 **Monetization**: Integrated RevenueCat for subscription payments

---

## 📊 Impact & Results

<p align="center">
  <table>
    <tr>
      <td align="center">
        <h3>25+</h3>
        <p>Page Components</p>
      </td>
      <td align="center">
        <h3>AI-Powered</h3>
        <p>Tutoring System</p>
      </td>
      <td align="center">
        <h3>Full-Length</h3>
        <p>Mock Tests</p>
      </td>
      <td align="center">
        <h3>Gamified</h3>
        <p>Learning Experience</p>
      </td>
    </tr>
  </table>
</p>

### Key Achievements

- 📈 **60%** reduction in initial page load through code splitting
- ⚡ **Sub-second** route transitions with lazy loading
- 🌙 **Seamless** dark/light theme switching without flicker
- 🔄 **Real-time** progress synchronization across sessions

---

## ✨ Key Features

### 📱 For Students

| Feature                      | Description                                                           |
| ---------------------------- | --------------------------------------------------------------------- |
| **AI Tutor**                 | On-demand assistance with hints, explanations, and concept breakdowns |
| **Personalized Study Plans** | Adaptive learning paths based on assessment results                   |
| **Practice Tests**           | Topic-specific practice with instant feedback and explanations        |
| **Full Mock Tests**          | Timed, full-length SAT simulations with adaptive modules              |
| **Progress Dashboard**       | Track performance, study streaks, and XP progression                  |
| **Tips & Tricks**            | Curated SAT strategies and test-taking techniques                     |

### 🎮 Gamification Features

| Feature               | Description                                                            |
| --------------------- | ---------------------------------------------------------------------- |
| **XP System**         | Earn XP for lessons (10), practice (2/correct), mock tests (5/correct) |
| **Study Streaks**     | Daily activity tracking with streak preservation                       |
| **Level Progression** | Level up based on accumulated XP                                       |
| **Achievements**      | Unlock badges for milestones and accomplishments                       |

### 💎 Premium Features

| Feature                | Description                              |
| ---------------------- | ---------------------------------------- |
| **Unlimited Practice** | Access to all practice tests and topics  |
| **Mock Test Library**  | Full-length SAT mock test simulations    |
| **AI Tutor Access**    | Unlimited AI tutoring sessions           |
| **Priority Support**   | Enhanced support for premium subscribers |

---

## 🏗️ Architecture

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                       GOSATPREP ARCHITECTURE                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────────────────────────────────────────────┐       │
│  │                    React Web App                         │       │
│  │          (Vite + TypeScript + Tailwind CSS)              │       │
│  └──────────────────────────┬───────────────────────────────┘       │
│                             │                                       │
│              ┌──────────────┼──────────────┐                        │
│              │              │              │                        │
│  ┌───────────▼───────────┐  │  ┌───────────▼───────────┐            │
│  │   React Context API   │  │  │    React Router       │            │
│  │   (State Management)  │  │  │    (Navigation)       │            │
│  └───────────┬───────────┘  │  └───────────────────────┘            │
│              │              │                                       │
│    ┌─────────┼─────────┬────┴────────┐                              │
│    │         │         │             │                              │
│  ┌─▼──────┐ ┌▼──────┐ ┌▼─────────┐ ┌─▼────────┐                     │
│  │Firebase│ │Revenue│ │  Hotjar  │ │Meta Pixel│                     │
│  │Backend │ │  Cat  │ │ Heatmaps │ │ Tracking │                     │
│  └─┬──────┘ └───────┘ └──────────┘ └──────────┘                     │
│    │                                                                │
│  ┌─┴────────────────────────────────────────┐                       │
│  │ • Firestore (Database)                   │                       │
│  │ • Firebase Auth (Email, Google)          │                       │
│  │ • Firebase Analytics                     │                       │
│  └──────────────────────────────────────────┘                       │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Project Structure

```
src/
├── components/               # Reusable UI components
│   ├── layout/              # Layout components
│   │   ├── AppLayout.tsx    # Main app layout wrapper
│   │   ├── AuthRoute.tsx    # Auth redirect handler
│   │   ├── EmailVerificationRoute.tsx
│   │   ├── OnboardingRoute.tsx
│   │   ├── ProtectedRoute.tsx
│   │   ├── SubscriptionRoute.tsx
│   │   ├── Navbar.tsx       # Navigation header
│   │   ├── Sidebar.tsx      # Side navigation
│   │   └── Footer.tsx       # Page footer
│   │
│   ├── ui/                  # Core UI components
│   │   ├── Button.tsx       # Button variants
│   │   ├── Input.tsx        # Form inputs
│   │   ├── Card.tsx         # Card containers
│   │   ├── Modal.tsx        # Modal dialogs
│   │   ├── Progress.tsx     # Progress indicators
│   │   └── Toast.tsx        # Toast notifications
│   │
│   ├── AIHelper.tsx         # AI tutoring chat component
│   ├── Calculator.tsx       # Built-in calculator
│   ├── LessonChat.tsx       # Lesson AI assistant
│   ├── PracticeChat.tsx     # Practice AI assistant
│   ├── StudyPlanRoadmap.tsx # Visual study plan
│   └── StreakInfoModal.tsx  # Streak details modal
│
├── contexts/                # React Context providers
│   ├── AuthContext.tsx      # Authentication state
│   ├── SubscriptionContext.tsx # Subscription state
│   └── ThemeContext.tsx     # Theme management
│
├── lib/                     # Utility libraries
│   ├── firebase.ts          # Firebase configuration
│   ├── streak.ts            # Streak calculation logic
│   ├── xp.ts                # XP/leveling system
│   ├── assessments.ts       # Assessment utilities
│   ├── tips.ts              # Tips content utilities
│   └── utils.ts             # General utilities
│
├── pages/                   # Page components (25+ pages)
│   ├── LandingPage.tsx      # 🏠 Marketing landing page
│   ├── LoginPage.tsx        # 🔐 User login
│   ├── SignupPage.tsx       # 📝 User registration
│   ├── OnboardingPage.tsx   # 👋 New user onboarding
│   ├── DashboardPage.tsx    # 📊 Main dashboard
│   ├── LessonPage.tsx       # 📖 Lesson content
│   ├── PracticePage.tsx     # 📝 Practice selection
│   ├── PracticeAttemptPage.tsx # ✏️ Practice test interface
│   ├── MockTestsPage.tsx    # 📋 Mock test listing
│   ├── MockTestAttemptPage.tsx # 📝 Mock test interface
│   ├── MockResultsPage.tsx  # 📊 Mock test results
│   ├── AITutorPage.tsx      # 🤖 AI tutoring interface
│   ├── ProfilePage.tsx      # 👤 User profile
│   ├── SubscriptionPage.tsx # 💳 Subscription plans
│   └── TipsAndTricksPage.tsx # 💡 SAT tips content
│
├── types/                   # TypeScript type definitions
│   ├── database.types.ts    # Database schemas
│   └── index.ts             # Shared types
│
└── main.tsx                 # App entry point
```

### Route Protection Pattern

The app uses a multi-layer route protection system:

```
┌──────────────────────────────────────────────────────────────┐
│                        Route Flow                             │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Unauthenticated ──► AuthRoute ──► Login/Signup              │
│                                                              │
│  Authenticated (Unverified) ──► EmailVerificationRoute       │
│                                                              │
│  Authenticated (Not Onboarded) ──► OnboardingRoute           │
│                                                              │
│  Authenticated (No Subscription) ──► SubscriptionRoute       │
│                                                              │
│  Authenticated (Full) ──► ProtectedRoute ──► Dashboard       │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🧩 Technical Challenges & Solutions

### 1. Multi-Stage Authentication Flow

**Challenge**: Handle complex auth states (unverified, needs onboarding, needs subscription).

**Solution**: Implemented layered route guards:

```typescript
// Sequential route protection with dedicated components
<EmailVerificationRoute>
  <OnboardingRoute>
    <SubscriptionRoute>
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    </SubscriptionRoute>
  </OnboardingRoute>
</EmailVerificationRoute>
```

**Result**: Seamless user flow from signup to full access.

### 2. Real-Time AI Tutoring Interface

**Challenge**: Build responsive AI chat with streaming responses and context awareness.

**Solution**:

- Built reusable chat components for different contexts (lessons, practice, general)
- Implemented suggested prompts for quick interactions
- Mobile-optimized full-screen chat experience
- Desktop sidebar integration

**Result**: Accessible AI tutoring across all devices and contexts.

### 3. Gamification System

**Challenge**: Create engaging XP and streak system that motivates daily learning.

**Solution**:

```typescript
// XP Awards
LESSON_COMPLETION: 10 XP
PRACTICE_CORRECT_ANSWER: 2 XP
MOCK_TEST_CORRECT_ANSWER: 5 XP

// Streak calculation from study plan completions
// Tolerant of missed single days to reduce frustration
```

**Result**: Engaging progression system that rewards consistent study habits.

### 4. Performance Optimization

**Challenge**: Fast initial load for a feature-rich SPA.

**Solution**:

- Lazy loading for all page components with Suspense
- Route-based code splitting
- Optimized Tailwind CSS with purging
- Preconnect hints for external resources

**Result**: Sub-second route transitions and optimized bundle size.

---

## 🛠️ Tech Stack

### Frontend

| Technology      | Purpose                               |
| --------------- | ------------------------------------- |
| React 18.2      | UI framework with concurrent features |
| TypeScript 5.0+ | Type-safe development                 |
| Vite 5.0        | Build tool and dev server             |
| Tailwind CSS    | Utility-first styling                 |
| React Router 6  | Client-side routing                   |
| Lucide React    | Icon library                          |

### Backend & Database

| Technology         | Purpose                        |
| ------------------ | ------------------------------ |
| Firebase Firestore | Real-time NoSQL database       |
| Firebase Auth      | Authentication (Email, Google) |
| Firebase Analytics | User behavior tracking         |

### Payments & Subscriptions

| Technology | Purpose                     |
| ---------- | --------------------------- |
| RevenueCat | Web subscription management |

### Analytics & Monitoring

| Technology         | Purpose                       |
| ------------------ | ----------------------------- |
| Hotjar             | Session recordings & heatmaps |
| Meta Pixel         | Conversion tracking           |
| Firebase Analytics | User analytics                |

### Development Tools

| Technology     | Purpose            |
| -------------- | ------------------ |
| ESLint         | Code linting       |
| PostCSS        | CSS processing     |
| React Markdown | Markdown rendering |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Firebase project
- RevenueCat account (for subscriptions)

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd gosatprep-webapp

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Firebase and RevenueCat keys

# 4. Run development server
npm run dev
```

### Environment Variables

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id

# RevenueCat
VITE_REVENUECAT_API_KEY=your_revenuecat_api_key
```

### Build Commands

```bash
# Development
npm run dev

# Production Build
npm run build

# Preview Production Build
npm run preview

# Type Checking
npm run typecheck

# Linting
npm run lint
```

---

## 🔐 Security & Best Practices

- ✅ **Environment Variables**: Sensitive keys managed via `.env` files
- ✅ **Firebase Security Rules**: Granular access control on Firestore
- ✅ **Input Validation**: Form validation on all user inputs
- ✅ **Route Protection**: Multi-layer authentication guards
- ✅ **XSS Prevention**: React's built-in XSS protection + sanitized markdown

---

## 🌙 Theme Support

| Theme      | Description                           |
| ---------- | ------------------------------------- |
| Light Mode | Clean, bright interface for daytime   |
| Dark Mode  | Eye-friendly dark interface for night |

Theme preference is persisted and syncs with system preference by default.

---

## 📱 Responsive Design

- **Desktop**: Full sidebar navigation, multi-column layouts
- **Tablet**: Collapsible sidebar, optimized spacing
- **Mobile**: Bottom navigation, full-screen modals, touch-optimized

---

## 🔮 Future Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Peer study groups
- [ ] Live tutoring sessions
- [ ] Score prediction model
- [ ] Expanded question bank
- [ ] Parent progress reports

---

## 📬 Contact

**Muhammad Talha**

- 📧 Email: m.talhaarshad98@gmail.com
- 💼 LinkedIn: [linkedin.com/in/tvlhv](https://linkedin.com/in/tvlhv)
- 🐙 GitHub: [github.com/mtalha101](https://github.com/mtalha101)

---

<p align="center">
  <sub>Built with ❤️ using React + TypeScript</sub>
</p>
