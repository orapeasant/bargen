# Bargen - Barcode Generator Mobile App

A React Native mobile application for creating, managing, and organizing barcodes. Built with Expo, Supabase, and modern React Native development practices.

## Features

- 🔐 **Authentication**: Email and Google OAuth login via Supabase
- 📱 **Cross-platform**: Works on iOS and Android
- 🏷️ **Multiple Formats**: QR Code, Code 128, Code 39, EAN-13, EAN-8, UPC-A
- 📋 **Organization**: Group barcodes into entities for better management
- 🔍 **Search**: Quick search across all your barcodes
- 📤 **Share**: Share barcode data easily
- 💾 **Cloud Sync**: All data synced via Supabase
- 🎨 **Modern UI**: Clean interface with Tailwind CSS styling

## Tech Stack

- **Frontend**: React Native with Expo
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **State Management**: Zustand + TanStack Query
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Navigation**: React Navigation 6
- **Barcode Generation**: react-native-qrcode-svg
- **TypeScript**: Full type safety

## Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Expo CLI: `npm install -g @expo/cli`
- iOS Simulator (Mac) or Android Studio (for emulators)
- Supabase account

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd bargen
npm install
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your URL and anon key
3. Copy `.env.example` to `.env` and add your credentials:

```bash
cp .env.example .env
```

Edit `.env`:
```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 3. Database Schema

Run this SQL in your Supabase SQL Editor:

```sql
-- Profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Entities table
CREATE TABLE entities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  color TEXT DEFAULT '#3B82F6',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Barcodes table
CREATE TABLE barcodes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  entity_id UUID REFERENCES entities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  data TEXT NOT NULL,
  format TEXT NOT NULL DEFAULT 'QR',
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE barcodes ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can manage own profile" ON profiles
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage own entities" ON entities
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage barcodes in own entities" ON barcodes
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM entities 
      WHERE entities.id = barcodes.entity_id 
      AND entities.user_id = auth.uid()
    )
  );
```

### 4. Run the App

```bash
npm start
```

Then press:
- `i` for iOS simulator
- `a` for Android emulator
- Scan QR code with Expo Go app on your device

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base components (Button, Input, etc.)
│   └── barcode/        # Barcode-specific components
├── screens/            # Screen components
│   ├── auth/           # Authentication screens
│   ├── entities/       # Entity management
│   ├── barcodes/       # Barcode management
│   └── profile/        # User profile
├── services/           # API services
├── hooks/              # Custom React hooks
├── store/              # Zustand stores
├── types/              # TypeScript definitions
├── constants/          # App constants
└── navigation/         # Navigation configuration
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run lint` - Lint code
- `npm run type-check` - TypeScript type checking

## Building for Production

### Using EAS Build (Recommended)

1. Install EAS CLI: `npm install -g eas-cli`
2. Login to Expo: `eas login`
3. Configure build: `eas build:configure`
4. Build:
   ```bash
   # iOS
   eas build --platform ios
   
   # Android
   eas build --platform android
   
   # Both
   eas build --platform all
   ```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|---------|
| `EXPO_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes |

## Key Features Walkthrough

### 1. Authentication
- Email/password and Google OAuth
- Secure session management
- Profile creation and management

### 2. Entity Management
- Create entities to group related barcodes
- Color-coded organization
- Descriptions and metadata

### 3. Barcode Generation
- Support for 6 major barcode formats
- Real-time validation
- Format suggestions based on data
- Live preview during creation

### 4. Data Management
- Cloud sync via Supabase
- Offline-ready architecture
- Real-time updates
- Search and filtering

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please create an issue in this repository or contact the development team.

---

**Built with ❤️ using React Native and Supabase**