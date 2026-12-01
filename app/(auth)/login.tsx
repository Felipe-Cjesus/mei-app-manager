import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Image,
    StyleSheet,
    View,
} from 'react-native';

import Button from '../../src/components/Button';
import Input from '../../src/components/Input';
import KeyboardDismissWrapper from '../../src/components/KeyboardDismissWrapper';
import TextView from '../../src/components/TextView';
import { showAlert } from '../../src/utils/platform';

import { useAuth } from '../../contexts/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      return showAlert('Atenção', 'Informe e-mail e senha.');
    }

    try {
      setLoading(true);
      await login(email, password);
      router.replace('/');
    } catch (error) {
      console.error(error);
      
      showAlert('Erro', 'Login inválido. Verifique seus dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardDismissWrapper>
      <View style={styles.container}>
        <Image
          source={require('../../assets/images/mei-manager-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <TextView size="xl" bold style={styles.title}>
          Bem-vindo de volta 👋
        </TextView>

        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="seuemail@exemplo.com"
          keyboardType="email-address"
        />

        <Input
          label="Senha"
          value={password}
          onChangeText={setPassword}
          placeholder="Sua senha"
          secureTextEntry
        />

        <Button
          title="Entrar"
          onPress={handleLogin}
          loading={loading}
          variant="primary"
        />

        <Button
          title="Criar conta"
          onPress={() => router.push('/(auth)/register')}
          variant="outline"
          style={{ marginTop: 12 }}
        />
      </View>
    </KeyboardDismissWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    marginBottom: 145,
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  title: {
    marginBottom: 24,
    textAlign: 'center',
  },
  logo: {
    alignSelf: 'center',
    width: 200,
    height: 200,
    marginBottom: 24,
  },
});