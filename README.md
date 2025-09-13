# PitchSense - AI-Powered Pitch Deck Analysis Platform

A comprehensive platform that combines a modern landing page with a full-featured dashboard for AI-powered pitch deck analysis and startup discovery.

## 🚀 Features

### Landing Page
- Modern, responsive design with gradient backgrounds
- Hero section with compelling value proposition
- Problem/solution sections
- Feature highlights
- Demo section
- Call-to-action with dashboard access

### Dashboard System
- **Role-based Access**: Separate interfaces for Founders and Investors
- **Authentication**: Context-based user management
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS

### Founder Dashboard
- **Upload Interface**: Drag & drop pitch deck upload
- **Analysis Tracking**: Monitor AI analysis progress
- **Recent Uploads**: View and manage uploaded files
- **Performance Metrics**: Track analysis scores and confidence ratings
- **Export Functionality**: Download analysis reports

### Investor Dashboard
- **Startup Discovery**: Browse and filter startups by industry/stage
- **Search & Filter**: Advanced filtering capabilities
- **Portfolio Management**: Track investments and returns
- **Startup Details**: Comprehensive startup information pages
- **Risk Assessment**: AI-powered risk analysis

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Context API
- **Authentication**: Custom context-based auth

## 📁 Project Structure

```
pitchsense-landing/
├── app/                          # Next.js App Router
│   ├── founder/                  # Founder dashboard pages
│   │   ├── page.tsx             # Main founder dashboard
│   │   └── upload/page.tsx      # File upload page
│   ├── investor/                 # Investor dashboard pages
│   │   ├── page.tsx             # Main investor dashboard
│   │   └── portfolio/page.tsx   # Portfolio management
│   ├── startup/[id]/            # Dynamic startup detail pages
│   │   └── page.tsx
│   ├── login/page.tsx           # Role selection and login
│   ├── layout.tsx               # Root layout with AuthProvider
│   └── page.tsx                 # Landing page
├── components/                   # Reusable components
│   ├── ui/                      # shadcn/ui components
│   ├── AppSidebar.tsx           # Dashboard sidebar navigation
│   └── [landing-page-components]
├── context/                     # React Context providers
│   └── AuthContext.tsx          # Authentication context
├── lib/                         # Utility functions and data
│   ├── mock-data.ts            # Mock startup and pitch deck data
│   └── utils.ts                # Utility functions
└── public/                      # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pitchsense-landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎯 Usage Guide

### Landing Page
1. Visit the homepage to see the PitchSense landing page
2. Scroll through sections to learn about the platform
3. Click "Access Dashboard" to enter the application

### Dashboard Access
1. **Login Page**: Choose your role (Founder or Investor)
2. **Role Selection**: Click on your preferred role card
3. **Dashboard**: You'll be redirected to the appropriate dashboard

### Founder Workflow
1. **Dashboard**: View recent uploads and statistics
2. **Upload**: Click "Upload Deck" to add new pitch decks
3. **Analysis**: Track analysis progress and view results
4. **Export**: Download analysis reports when complete

### Investor Workflow
1. **Discover**: Browse available startups with filters
2. **Search**: Use search and filter options to find relevant startups
3. **Details**: Click on startups to view detailed information
4. **Portfolio**: Manage your investment portfolio

## 🎨 UI Components

The project uses shadcn/ui components for a consistent design system:

- **Cards**: Information display and content organization
- **Buttons**: Interactive elements with multiple variants
- **Inputs**: Form controls and search functionality
- **Badges**: Status indicators and labels
- **Sidebar**: Navigation and user interface
- **Progress**: Analysis progress indicators
- **Select**: Dropdown menus and filters

## 📊 Mock Data

The application includes comprehensive mock data for testing:

- **Startups**: 2 sample startups with detailed information
- **Pitch Decks**: 3 sample pitch deck uploads
- **Team Members**: Detailed team information
- **Financial Data**: Funding rounds, valuations, and metrics
- **Risk Assessments**: Various risk categories and severities

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Key Features Implemented

- ✅ **Responsive Design**: Mobile-first approach
- ✅ **Type Safety**: Full TypeScript implementation
- ✅ **Component Architecture**: Reusable and maintainable components
- ✅ **State Management**: Context-based authentication
- ✅ **Routing**: Next.js App Router with dynamic routes
- ✅ **UI Consistency**: shadcn/ui design system
- ✅ **Mock Data**: Comprehensive test data
- ✅ **Role-based Access**: Separate user experiences

## 🚀 Deployment

The application is ready for deployment on platforms like:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Railway**

### Build for Production

```bash
npm run build
npm run start
```

## 📱 Responsive Design

The dashboard is fully responsive and works on:

- **Desktop**: Full sidebar and multi-column layouts
- **Tablet**: Collapsible sidebar and adapted layouts
- **Mobile**: Mobile-optimized navigation and single-column layouts

## 🎯 Future Enhancements

Potential features for future development:

- **Real AI Integration**: Connect to actual AI analysis services
- **User Authentication**: Implement real user accounts
- **File Storage**: Add cloud storage for pitch decks
- **Real-time Updates**: WebSocket integration for live updates
- **Advanced Analytics**: More detailed reporting and insights
- **Collaboration**: Team features and sharing capabilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions:

1. Check the documentation
2. Review the code comments
3. Open an issue on GitHub
4. Contact the development team

---

**PitchSense** - Transform your pitch deck with AI-powered analysis and insights 🚀
