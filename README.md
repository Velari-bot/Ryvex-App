# Ryvex Gaming Tweaks

A desktop application for applying system tweaks to optimize gaming performance. Built with Electron, React, TypeScript, and TailwindCSS.

## Features

- **License Key Authentication**: PRO features unlocked with valid license keys
- **Free Version**: Basic tweaks available without license
- **Category-based Tweaks**: System, Network, FPS, and Advanced optimizations
- **Dark Gaming Theme**: Optimized UI with JetBrains Mono font and neon accents
- **Real-time Feedback**: Toast notifications for all actions
- **Persistent State**: Settings and applied tweaks saved locally

## Tech Stack

- **Frontend**: React 18 + TypeScript 4.7
- **Desktop**: Electron 25
- **Styling**: TailwindCSS 3.4 with custom gaming theme
- **State Management**: Zustand
- **Icons**: React Icons 5.5
- **Notifications**: React Hot Toast
- **Backend**: Firebase (authentication & license verification)
- **Storage**: Electron Store (local persistence)

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ryvex-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase** (Optional for development)
   - Create a Firebase project
   - Update `src/config/firebase.ts` with your Firebase config
   - Set up Firestore rules for license verification

4. **Start development server**
   ```bash
   npm run dev
   ```
   This will start both React dev server and Electron app.

### Development Scripts

- `npm start` - Start React development server only
- `npm run dev` - Start both React and Electron in development mode
- `npm run build` - Build React app for production
- `npm run electron` - Start Electron with built React app
- `npm run dist` - Build and package the app for distribution

## Project Structure

```
src/
├── components/          # React components
│   ├── LoginScreen.tsx  # Authentication screen
│   ├── MainApp.tsx      # Main application interface
│   ├── Banner.tsx       # Status banner with upgrade options
│   ├── Sidebar.tsx      # Category navigation
│   └── TweakCard.tsx    # Individual tweak cards
├── store/
│   └── authStore.ts     # Zustand state management
├── data/
│   └── tweaks.ts        # Tweak definitions and data
├── config/
│   └── firebase.ts      # Firebase configuration
├── types/
│   └── electron.d.ts    # TypeScript definitions
└── index.css           # Global styles and Tailwind imports
```

## Usage

### Authentication

1. **PRO License**: Enter a valid license key to unlock all features
2. **Free Version**: Click "Try Free Version" for basic tweaks only

### License Key Testing

For development, these patterns will grant PRO access:
- Any key containing "pro" or "premium"
- Any key with 8+ characters

### Tweak Categories

- **System**: Core Windows optimizations (Game DVR, Power Plans, etc.)
- **Network**: Connection and latency improvements
- **FPS**: Frame rate and display optimizations  
- **Advanced**: Power-user tweaks (PRO only)

## Customization

### Adding New Tweaks

Edit `src/data/tweaks.ts`:

```typescript
{
  id: 'my-custom-tweak',
  title: 'Custom Tweak Name',
  description: 'What this tweak does...',
  category: 'system', // system | network | fps | advanced
  isPro: false,       // true for PRO-only tweaks
  risk: 'low'         // low | medium | high
}
```

### Styling

- Primary color: `#00FFAA` (accent green)
- Font: JetBrains Mono
- Theme: Dark mode optimized
- Modify `tailwind.config.js` for color changes

## Building for Production

```bash
# Build React app
npm run build

# Package Electron app
npm run dist
```

Built apps will be in the `dist/` directory.

## License Verification

The app includes placeholder license verification. For production:

1. Set up Firebase Authentication
2. Create Firestore collection for license keys
3. Implement server-side verification in Firebase Functions
4. Update `src/components/LoginScreen.tsx` with real API calls

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For issues and feature requests, please use the GitHub issue tracker.

---

Built with ❤️ for the gaming community
