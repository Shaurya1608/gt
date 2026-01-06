# GameThread - Community Gaming Platform

## 📋 Project Overview

**GameThread** is a comprehensive, gamified community platform designed to engage gaming enthusiasts through missions, competitions, rewards, and social interactions. The platform combines competitive gaming elements with community engagement features, allowing users to participate in missions, earn rewards, climb leaderboards, and connect with other gamers.

### Vision
Create an inclusive, engaging gaming community where players can test their skills, complete challenges, earn rewards, and build meaningful connections with fellow gamers.

---

## 🎮 Core Features

### 1. **Home Dashboard**
- Personalized welcome experience
- Featured game categories (Battle Royale, Puzzle, Action, etc.)
- Quick access to active missions and promotions
- Animated hero sections showcasing current campaigns

### 2. **Missions System**
- Daily and weekly mission challenges
- Multiple game categories and difficulty levels
- Detailed mission descriptions and rewards (GTC tokens)
- Proof of completion upload functionality
- Mission tracking and progress monitoring
- Reward verification system

### 3. **Rewards Store**
- Tiered reward system (Daily, Weekly, Monthly, Seasonal)
- Purchase history tracking
- Stock management for limited items
- Gaming peripherals and merchandise catalog
- GTC (GameThread Tokens) as in-game currency

### 4. **Leaderboard & Rankings**
- Real-time player rankings
- Monthly and seasonal competitions
- Performance metrics and statistics
- Top player recognition
- Performance gauges and progress tracking

### 5. **Community & Connect**
- Community cards with descriptions
- User discovery and networking
- Community-based missions and events
- Social engagement features

### 6. **User Profile**
- Customizable user profiles
- Mission history and statistics
- Achievement badges
- Performance analytics
- Steps/progress tracking
- Account management

### 7. **Chat System**
- Real-time messaging with chat rooms
- Community-based discussions
- Announcements and notifications
- Typing indicators and message status
- Rich chat interfaces

### 8. **Authentication**
- User registration and login
- Secure session management
- Account verification
- Password management

---

## 🏗️ Project Architecture

### Frontend Structure

```
game-thread/
├── frontend/                 # Main application (React + Vite)
│   ├── src/
│   │   ├── pages/           # Page components (Home, Missions, Chat, etc.)
│   │   ├── components/      # Reusable UI components
│   │   │   ├── chat/        # Chat-related components
│   │   │   ├── connect/     # Community connection components
│   │   │   ├── header/      # Header components
│   │   │   ├── home/        # Home page components
│   │   │   ├── leaderBoard/ # Leaderboard components
│   │   │   ├── mission/     # Mission components
│   │   │   ├── navigation/  # Navigation components
│   │   │   ├── profile/     # Profile components
│   │   │   └── rewards/     # Rewards components
│   │   ├── data/            # Mock data and constants
│   │   ├── App.jsx          # Main app router
│   │   └── index.css        # Global styles
│   └── vite.config.js       # Vite configuration
│
└── Login-signup/            # Authentication module (React + Vite)
    ├── src/
    │   ├── pages/
    │   │   ├── AuthLanding.jsx
    │   │   ├── LogIn.jsx
    │   │   └── SignUp.jsx
    │   └── App.jsx
    └── vite.config.js
```

### Technology Stack

**Frontend:**
- **Framework:** React 19.2.0 with React DOM
- **Build Tool:** Vite 7.2.4
- **Styling:** Tailwind CSS 4.1.18
- **Routing:** React Router DOM 7.11.0
- **Animations:** Framer Motion 12.24.0, GSAP 3.14.2
- **UI Icons:** Lucide React, React Icons
- **Carousel:** Swiper 12.0.3
- **Linting:** ESLint with React hooks support

---

## 🔗 Backend Integration Architecture

### API Endpoints Overview

The frontend will integrate with the backend through REST API endpoints. Here's the planned integration structure:

#### **Authentication Endpoints**
```
POST   /api/auth/register      - User registration
POST   /api/auth/login         - User login
POST   /api/auth/logout        - User logout
POST   /api/auth/verify        - Email/account verification
POST   /api/auth/refresh-token - Token refresh
```

#### **User Profile Endpoints**
```
GET    /api/users/:userId      - Get user profile
PUT    /api/users/:userId      - Update profile
GET    /api/users/:userId/stats - Get user statistics
GET    /api/users/:userId/achievements - Get achievements
```

#### **Missions Endpoints**
```
GET    /api/missions            - Get all missions
GET    /api/missions/:id        - Get mission details
GET    /api/missions/category/:categoryId - Get missions by category
POST   /api/missions/:id/complete - Mark mission as complete
POST   /api/missions/:id/proof  - Upload proof of completion
GET    /api/missions/user/:userId - Get user's missions
```

#### **Rewards Endpoints**
```
GET    /api/rewards             - Get all rewards
GET    /api/rewards/:period     - Get rewards by period (daily/weekly/monthly/seasonal)
GET    /api/rewards/:id         - Get reward details
POST   /api/rewards/:id/purchase - Purchase reward
GET    /api/user/:userId/rewards - Get user's purchased rewards
```

#### **Leaderboard Endpoints**
```
GET    /api/leaderboard         - Get global leaderboard
GET    /api/leaderboard/:period - Get leaderboard by period
GET    /api/leaderboard/rank/:userId - Get user's rank
GET    /api/leaderboard/top/:count - Get top players
```

#### **Community/Connect Endpoints**
```
GET    /api/communities         - Get all communities
GET    /api/communities/:id     - Get community details
POST   /api/communities         - Create new community
POST   /api/communities/:id/join - Join community
GET    /api/communities/:id/members - Get community members
```

#### **Chat Endpoints**
```
GET    /api/chat/rooms          - Get available chat rooms
GET    /api/chat/rooms/:roomId/messages - Get messages in room
POST   /api/chat/rooms/:roomId/message  - Send message
GET    /api/chat/notifications  - Get user notifications
DELETE /api/chat/messages/:messageId - Delete message
```

### Data Models Expected from Backend

#### **User Model**
```json
{
  "id": "user_id",
  "username": "string",
  "email": "string",
  "profile_image": "url",
  "gtc_balance": "number",
  "level": "number",
  "total_missions_completed": "number",
  "total_rewards_earned": "number",
  "joined_date": "timestamp",
  "badges": ["array of badge_ids"]
}
```

#### **Mission Model**
```json
{
  "id": "mission_id",
  "title": "string",
  "description": "string",
  "category_id": "number",
  "reward_amount": "number",
  "difficulty": "easy|medium|hard",
  "completion_deadline": "timestamp",
  "proof_required": "boolean",
  "image_url": "url",
  "created_at": "timestamp"
}
```

#### **Reward Model**
```json
{
  "id": "reward_id",
  "title": "string",
  "price_gtc": "number",
  "category": "daily|weekly|monthly|seasonal",
  "stock_available": "number",
  "image_url": "url",
  "description": "string",
  "created_at": "timestamp"
}
```

---

## 🚀 Running the Application

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation & Setup

#### **Frontend Application**
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

#### **Authentication Module**
```bash
# Navigate to Login-signup directory
cd Login-signup

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development Server
- Frontend runs on: `http://localhost:5173`
- Authentication runs on: `http://localhost:5174` (or next available port)

---

## 📦 Component Organization

### Pages
- **Home.jsx** - Main dashboard
- **MissionPages.jsx** - Missions listing and details
- **ConnectPages.jsx** - Community connection
- **RewardPages.jsx** - Rewards store
- **LeaderBoard.jsx** - Rankings and statistics
- **ProfilePage.jsx** - User profile management
- **ChatPageRoom.jsx** - Real-time chat interface

### Reusable Components
Each component folder is organized by feature:
- **Navigation** - Bottom navigation bar
- **Chat** - Message bubbles, input, headers, typing indicators
- **Mission** - Mission cards, stats, task display
- **Profile** - Profile layout, mission cards, stats
- **Rewards** - Reward cards, grid layout, tabs
- **LeaderBoard** - Rankings display, tabs, top player cards
- **Connect** - Community cards, discovery lists

---

## 🔄 Frontend-Backend Communication Flow

### Authentication Flow
1. User registers/logs in via Login-signup module
2. Backend returns JWT token and user data
3. Token stored in localStorage for API requests
4. Redirect to main application (frontend)
5. All subsequent API calls include authorization header

### Mission Completion Flow
1. User selects and views mission details
2. User completes mission and uploads proof (if required)
3. POST request to `/api/missions/:id/complete`
4. Backend validates completion and awards GTC
5. Frontend updates mission status and user balance

### Reward Purchase Flow
1. User browses rewards store
2. User clicks purchase on reward item
3. Frontend checks GTC balance
4. POST request to `/api/rewards/:id/purchase`
5. Backend deducts GTC and records purchase
6. Frontend updates inventory and balance

### Real-time Features (WebSocket Integration)
- Chat messages use WebSocket for real-time updates
- Leaderboard updates in real-time
- Notifications for achievements and mission completions

---

## 🎨 Styling & Design

- **Tailwind CSS** for utility-first styling
- **Responsive Design** - Mobile-first approach
- **Dark/Light Theme** ready with Tailwind configuration
- **Custom Animations** using Framer Motion for smooth UX
- **Icon Library** with Lucide React and React Icons

---

## 🔐 Security Considerations

- JWT token-based authentication
- Secure API endpoints with authorization headers
- Input validation on both frontend and backend
- CORS configuration for API calls
- Proof of completion verification system
- Rate limiting on mission completion and purchases

---

## 📊 Deployment

### Frontend Deployment Options
- **Vercel** - Recommended for Vite apps
- **Netlify** - Easy deployment from Git
- **AWS S3 + CloudFront** - For scalability
- **Docker** - Containerized deployment

### Build Commands
```bash
npm run build      # Creates optimized production build
npm run preview    # Preview production build locally
```

---

## 🛠️ Development Workflow

### Adding New Features
1. Create component in appropriate folder
2. Add page route in `App.jsx`
3. Add API endpoint call (once backend is ready)
4. Style using Tailwind CSS
5. Test responsiveness and animations

### Environment Variables (To be added)
```
VITE_API_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000
VITE_APP_NAME=GameThread
```

---

## 📝 Future Enhancements

- [ ] Push notifications system
- [ ] Social features (friend requests, following)
- [ ] Advanced matchmaking system
- [ ] Video streaming integration
- [ ] Mobile app (React Native)
- [ ] AI-powered mission recommendations
- [ ] Streaming integration (Twitch, YouTube)
- [ ] Payment gateway integration
- [ ] Analytics dashboard

---

## 🤝 Contributing

1. Follow component structure conventions
2. Use Tailwind CSS for styling
3. Keep components modular and reusable
4. Test all changes before committing
5. Follow ESLint rules

---

## 📞 Support & Documentation

For detailed component documentation, API specifications, or integration guides, refer to individual component JSDoc comments and the backend API documentation (to be provided).

---

## 📄 License

[Add your license information here]

---

**Last Updated:** January 6, 2026
**Status:** In Development
