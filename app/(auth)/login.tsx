import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  StyleSheet,
  View,
} from 'react-native';

import Toast from 'react-native-toast-message';
import Button from '../../src/components/Button';
import Input from '../../src/components/Input';
import KeyboardDismissWrapper from '../../src/components/KeyboardDismissWrapper';
import TextView from '../../src/components/TextView';
import { getApiErrorMessage } from '../../src/utils/errorMessages';

import { useAuth } from '../../contexts/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Toast.show({
        type: 'error',
        text1: 'Campos obrigatórios',
        text2: 'Informe seu e-mail e senha para entrar.',
      });
      return;
    }

    try {
      setLoading(true);
      await login(email.trim(), password);
      router.replace('/');
    } catch (error: any) {
      const isAuthError = error?.response?.status === 401 || error?.response?.status === 422;
      Toast.show({
        type: 'error',
        text1: 'Falha no login',
        text2: isAuthError
          ? 'E-mail ou senha inválidos. Verifique seus dados.'
          : getApiErrorMessage(error, 'Não foi possível conectar ao servidor.'),
      });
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