import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import {
    Keyboard,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    TouchableOpacity,
    View,
} from 'react-native';
import colors from '../theme/colors';

interface InputProps extends TextInputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
}

export default function Input({
  label,
  value,
  onChangeText,
  secureTextEntry,
  style,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPasswordField = Boolean(secureTextEntry);

  return (
    <View style={styles.wrapper}>
      {Boolean(label) && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          Boolean(rest.multiline) && styles.multilineContainer,
          isFocused && { borderColor: colors.primary, shadowColor: colors.primary },
        ]}
      >
        <TextInput
          style={[
            styles.input,
            Boolean(rest.multiline) && styles.multilineInput,
            Platform.OS === 'web' && ({ outlineStyle: 'none', outlineWidth: 0 } as any),
            style,
          ]}
          value={value}
          onChangeText={onChangeText}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          placeholderTextColor={colors.placeholder}
          returnKeyType={rest.returnKeyType || 'done'}
          onSubmitEditing={(e) => {
            Keyboard.dismiss();
            if (rest.onSubmitEditing) {
              rest.onSubmitEditing(e);
            }
          }}
          {...rest}
          secureTextEntry={isPasswordField && !isPasswordVisible}
        />
        {isPasswordField && (
          <TouchableOpacity
            style={[
              styles.eyeButton,
              Platform.OS === 'web' && ({ cursor: 'pointer' } as any),
            ]}
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityRole="button"
            accessibilityLabel={isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'}
          >
            <Feather
              name={isPasswordVisible ? 'eye-off' : 'eye'}
              size={20}
              color={isFocused ? colors.primary : colors.placeholder}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.background,
  },
  multilineContainer: {
    alignItems: 'flex-start',
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.textPrimary,
  },
  multilineInput: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  eyeButton: {
    paddingLeft: 10,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});