// src/components/Splash.tsx
import { Image, StyleSheet, View } from 'react-native';

export default function Splash() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/mei-manager-splash.png')}
        style={styles.logo}
        resizeMode="cover"
      />
      {/* <ActivityIndicator size="large" color="#3498db" style={{ marginTop: 20 }} /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#f5f6fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
});