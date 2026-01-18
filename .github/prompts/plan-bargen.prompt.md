# Bargen Mobile App - Technical Architecture & Research Guide

Based on my research, here's comprehensive architectural guidance for building your mobile barcode generation app with the specified tech stack:

## 🎯 **Executive Summary**

Building Bargen as a React Native app with Supabase backend is an excellent choice. The tech stack is mature, well-supported, and perfect for a cross-platform mobile app with real-time data synchronization.

---

## 🏗️ **Recommended Project Structure**

```
bargen/
├── src/
│   ├── app/                    # App Router (if using Expo Router)
│   ├── components/             # Reusable UI components
│   │   ├── ui/                # Base UI components (Button, Input, etc.)
│   │   ├── forms/             # Form-specific components
│   │   ├── barcode/           # Barcode-related components
│   │   └── layout/            # Layout components
│   ├── screens/               # Screen components
│   │   ├── auth/              # Authentication screens
│   │   ├── entities/          # Entity management screens
│   │   ├── barcodes/          # Barcode screens
│   │   └── profile/           # User profile screens
│   ├── services/              # API and external services
│   │   ├── supabase.ts        # Supabase client configuration
│   │   ├── auth.ts            # Authentication service
│   │   └── barcode.ts         # Barcode generation service
│   ├── hooks/                 # Custom React hooks
│   ├── utils/                 # Utility functions
│   ├── types/                 # TypeScript type definitions
│   ├── store/                 # State management (if using Redux/Zustand)
│   └── constants/             # App constants
├── assets/                    # Images, fonts, etc.
├── app.json                   # Expo configuration
├── babel.config.js
├── metro.config.js
├── package.json
└── tsconfig.json
```

---

## 📚 **Core Dependencies & Libraries**

### **Essential Dependencies**

```json
{
  "@supabase/supabase-js": "^2.39.0",
  "@supabase/auth-helpers-react": "^0.4.2",
  "expo": "~51.0.0",
  "expo-router": "~3.5.0",
  "react": "18.2.0",
  "react-native": "0.74.5"
}
```

### **UI & Styling (Choose One Approach)**

#### Option 1: NativeWind + React Native Reusables (Shadcn-compatible)

```json
{
  "nativewind": "^4.1.21",
  "tailwindcss": "^3.4.0",
  "react-native-reusables": "^1.0.0"
}
```

#### Option 2: Tamagui (More performant, better optimizations)

```json
{
  "@tamagui/core": "^1.95.0",
  "@tamagui/config": "^1.95.0",
  "@tamagui/animations-react-native": "^1.95.0"
}
```

### **Barcode Generation**

```json
{
  "react-native-qrcode-svg": "^6.2.0",
  "react-native-barcode-builder": "^2.0.0",
  "jsbarcode": "^3.11.5"
}
```

### **Storage & Utilities**

```json
{
  "@react-native-async-storage/async-storage": "^2.2.0",
  "expo-secure-store": "~13.0.0",
  "react-native-svg": "15.2.0"
}
```

---

## 🗄️ **Database Schema Design**

### **Supabase Tables**

```sql
-- Profiles table (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Entities table (containers for barcodes)
CREATE TABLE entities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  color TEXT DEFAULT '#3B82F6', -- For UI organization
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Barcodes table
CREATE TABLE barcodes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  entity_id UUID REFERENCES entities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  data TEXT NOT NULL, -- The actual barcode data
  format TEXT NOT NULL DEFAULT 'QR', -- QR, CODE128, etc.
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **Row Level Security (RLS)**

```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE barcodes ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Entities policies
CREATE POLICY "Users can manage own entities" ON entities
  FOR ALL USING (auth.uid() = user_id);

-- Barcodes policies
CREATE POLICY "Users can manage barcodes in own entities" ON barcodes
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM entities
      WHERE entities.id = barcodes.entity_id
      AND entities.user_id = auth.uid()
    )
  );
```

---

## 🔐 **Authentication Architecture**

### **Supabase Auth Setup**

```typescript
// src/services/supabase.ts
import { createClient } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

const supabaseUrl = "YOUR_SUPABASE_URL";
const supabaseAnonKey = "YOUR_SUPABASE_ANON_KEY";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
```

### **Authentication Service**

```typescript
// src/services/auth.ts
import { supabase } from "./supabase";

export class AuthService {
  static async signInWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "your-app://auth/callback",
      },
    });
    return { data, error };
  }

  static async signInWithEmail(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  }

  static async signUp(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { data, error };
  }

  static async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  }
}
```

---

## 🎨 **UI Architecture Recommendations**

### **Shadcn Alternative: React Native Reusables**

Since Shadcn doesn't directly support React Native, use [React Native Reusables](https://reactnativereusables.com/) which provides universal Shadcn/ui components:

```typescript
// Example component usage
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Card } from "~/components/ui/card";

export function CreateEntityForm() {
  return (
    <Card className="p-4">
      <Input placeholder="Entity name" />
      <Button>Create Entity</Button>
    </Card>
  );
}
```

### **Alternative: Tamagui (Recommended)**

For better performance and React Native optimization:

```typescript
import { Button, Card, Input, YStack } from "@tamagui/core";

export function CreateEntityForm() {
  return (
    <Card padded>
      <YStack gap="$4">
        <Input placeholder="Entity name" />
        <Button>Create Entity</Button>
      </YStack>
    </Card>
  );
}
```

---

## 📱 **Core Screens & Components**

### **Screen Architecture**

1. **Auth Flow**

   - `LoginScreen` - Email/password + Google OAuth
   - `RegisterScreen` - User registration
   - `ForgotPasswordScreen` - Password reset

2. **Main App Flow**
   - `EntitiesListScreen` - List all user entities
   - `EntityDetailScreen` - View barcodes in an entity
   - `CreateEntityScreen` - Create new entity
   - `CreateBarcodeScreen` - Create new barcode
   - `BarcodeDetailScreen` - View/edit single barcode
   - `ProfileScreen` - User profile management

### **Barcode Generation Component**

```typescript
// src/components/barcode/BarcodeGenerator.tsx
import QRCode from "react-native-qrcode-svg";
import Barcode from "react-native-barcode-builder";

interface BarcodeGeneratorProps {
  data: string;
  format: "QR" | "CODE128" | "CODE39";
  size?: number;
}

export function BarcodeGenerator({ data, format, size = 200 }: BarcodeGeneratorProps) {
  if (format === "QR") {
    return <QRCode value={data} size={size} />;
  }

  return <Barcode value={data} format={format} width={2} height={100} />;
}
```

---

## 📊 **State Management Strategy**

### **Recommended: Zustand (Lightweight)**

```typescript
// src/store/authStore.ts
import { create } from "zustand";
import { User } from "@supabase/supabase-js";

interface AuthState {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),
}));
```

### **Data Fetching Strategy**

Use React Query/TanStack Query for server state:

```typescript
// src/hooks/useEntities.ts
import { useQuery } from "@tanstack/react-query";
import { supabase } from "~/services/supabase";

export function useEntities() {
  return useQuery({
    queryKey: ["entities"],
    queryFn: async () => {
      const { data, error } = await supabase.from("entities").select("*").order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });
}
```

---

## 🔒 **Security Considerations**

### **Data Storage Security**

1. **Use Expo SecureStore** for sensitive data:

```typescript
import * as SecureStore from "expo-secure-store";

export const secureStorage = {
  async setItem(key: string, value: string) {
    await SecureStore.setItemAsync(key, value);
  },
  async getItem(key: string) {
    return await SecureStore.getItemAsync(key);
  },
};
```

2. **Validate barcode data** before generation:

```typescript
export function validateBarcodeData(data: string, format: string): boolean {
  // Implement validation based on format
  if (format === "QR") {
    return data.length > 0 && data.length <= 4296; // QR code limit
  }
  // Add other format validations
  return true;
}
```

### **API Security**

- Use Supabase RLS policies (shown above)
- Implement rate limiting for barcode generation
- Validate all user inputs on the client and server
- Use HTTPS for all network requests

---

## 🚀 **Development Workflow**

### **Setup Commands**

```bash
# Create new Expo project
npx create-expo-app@latest Bargen --template

# Install dependencies
npm install @supabase/supabase-js nativewind react-native-qrcode-svg

# Setup NativeWind
npm install --dev tailwindcss

# Start development
npx expo start
```

### **Build Configuration**

```javascript
// app.json
{
  "expo": {
    "name": "Bargen",
    "slug": "bargen",
    "version": "1.0.0",
    "orientation": "portrait",
    "platforms": ["ios", "android"],
    "scheme": "bargen",
    "plugins": [
      "expo-router",
      [
        "expo-build-properties",
        {
          "android": {
            "compileSdkVersion": 34,
            "targetSdkVersion": 34
          }
        }
      ]
    ]
  }
}
```

---

## 🧪 **Testing Strategy**

### **Testing Libraries**

```json
{
  "@testing-library/react-native": "^12.4.0",
  "@testing-library/jest-native": "^5.4.3",
  "jest": "^29.7.0"
}
```

### **Test Examples**

```typescript
// src/components/__tests__/BarcodeGenerator.test.tsx
import { render } from "@testing-library/react-native";
import { BarcodeGenerator } from "../barcode/BarcodeGenerator";

describe("BarcodeGenerator", () => {
  it("renders QR code correctly", () => {
    const { getByTestId } = render(<BarcodeGenerator data="test-data" format="QR" />);
    expect(getByTestId("qr-code")).toBeTruthy();
  });
});
```

---

## ⚡ **Performance Optimizations**

### **React Native Performance**

1. **Use React.memo** for expensive components
2. **Implement FlatList** for large lists of entities/barcodes
3. **Lazy load screens** with React Suspense
4. **Optimize images** with proper formats and sizes

### **Barcode Generation Performance**

```typescript
// Cache generated barcodes
const barcodeCache = new Map();

export function useCachedBarcode(data: string, format: string) {
  const cacheKey = `${data}-${format}`;

  return useMemo(() => {
    if (barcodeCache.has(cacheKey)) {
      return barcodeCache.get(cacheKey);
    }

    const barcode = generateBarcode(data, format);
    barcodeCache.set(cacheKey, barcode);
    return barcode;
  }, [data, format]);
}
```

---

## 🚢 **Deployment Considerations**

### **Build for Production**

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Submit to stores
eas submit --platform all
```

### **Environment Variables**

```javascript
// Use Expo environment variables
export const config = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
};
```

---

## 🎯 **Technical Challenges & Solutions**

### **Challenge 1: Shadcn/UI Compatibility**

**Solution**: Use React Native Reusables or Tamagui as alternatives that provide similar component APIs with better React Native support.

### **Challenge 2: Barcode Format Support**

**Solution**: Use multiple libraries:

- `react-native-qrcode-svg` for QR codes
- `react-native-barcode-builder` for standard barcodes
- Implement a unified interface to handle different formats

### **Challenge 3: Offline Support**

**Solution**:

- Use AsyncStorage for caching entities/barcodes
- Implement sync when network is available
- Use Supabase real-time subscriptions for live updates

### **Challenge 4: Cross-platform Consistency**

**Solution**:

- Use Expo for consistent APIs across platforms
- Test on both iOS and Android throughout development
- Use platform-specific styling when needed

---

This architectural guide provides a solid foundation for building Bargen. The combination of React Native, Supabase, and modern UI libraries will create a powerful, scalable mobile app with excellent developer experience and user performance.
