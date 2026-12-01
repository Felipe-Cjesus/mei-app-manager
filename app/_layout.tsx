// app/_layout.tsx
import { Redirect, Slot, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    LogBox,
    Platform,
    StyleSheet,
    useWindowDimensions,
    View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { EnterpriseProvider } from '../contexts/EnterpriseContext';
import { toastConfig } from '../src/components/CustomToast';
import Splash from '../src/components/Splash';

// Suprime o warning de depreciação do onChange mantido pela lib react-native-modal-datetime-picker no terminal e LogBox
if (__DEV__) {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('DateTimePicker: `onChange` is deprecated')
    ) {
      return;
    }
    originalWarn(...args);
  };
}

// Ignora aviso de depreciação do onChange no DateTimePicker mantido internamente pelo react-native-modal-datetime-picker
LogBox.ignoreLogs([
  'DateTimePicker: `onChange` is deprecated',
]);

function ResponsiveWebShell({ children }: { children: React.ReactNode }) {
  const { width } = useWindowDimensions();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDesktopWeb = Platform.OS === 'web' && mounted && width > 768;

  if (!isDesktopWeb) {
    return <View style={styles.mobileContainer}>{children}</View>;
  }

  return (
    <View style={styles.desktopBackdrop}>
      <View style={styles.desktopShell}>{children}</View>
    </View>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <EnterpriseProvider>
        <ResponsiveWebShell>
          <AuthGate />
          <Toast
            config={toastConfig}
            topOffset={Platform.OS === 'ios' ? 56 : Platform.OS === 'web' ? 16 : 40}
          />
        </ResponsiveWebShell>
      </EnterpriseProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  mobileContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  desktopBackdrop: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  desktopShell: {
    flex: 1,
    width: '100%',
    height: '100%',
    maxWidth: 540,
    backgroundColor: '#f8fafc',
    overflow: 'hidden',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#cbd5e1',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
  },
});

function AuthGate() {
  const { user, loading } = useAuth();
  const segments = useSegments();

  const isInAuthGroup = segments[0] === '(auth)';

  if (loading) {
    // return (
    //   <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    //     <Text>Carregando...</Text>
    //   </View>
    // );
    if (loading) {
      return <Splash />;
    }
  }

  if (!user && !isInAuthGroup) {
    // redireciona para login se não estiver autenticado
    return <Redirect href="/(auth)/login" />;
  }

  return <Slot />;
}