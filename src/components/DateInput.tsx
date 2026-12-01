// src/components/DateInput.tsx
import Feather from '@expo/vector-icons/Feather';
import { format } from 'date-fns';
import { useState } from 'react';
import {
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import colors from '../theme/colors';

type DateInputProps = {
  label?: string;
  value: Date | null;
  onChange: (date: Date) => void;
  placeholder?: string;
};

export default function DateInput({
  label,
  value,
  onChange,
  placeholder = 'Selecionar data',
}: DateInputProps) {
  const [isPickerVisible, setPickerVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const hasValidDate = Boolean(value && !isNaN(value.getTime()));

  const handleConfirm = (date: Date) => {
    Keyboard.dismiss();
    setPickerVisible(false);
    onChange(date);
    setIsFocused(false);
  };

  const handleCancel = () => {
    Keyboard.dismiss();
    setPickerVisible(false);
    setIsFocused(false);
  };

  return (
    <View style={styles.wrapper}>
      {Boolean(label) && <Text style={styles.label}>{label}</Text>}

      <TouchableOpacity
        activeOpacity={0.75}
        style={[
          styles.input,
          isFocused && styles.inputFocused,
        ]}
        onPress={() => {
          Keyboard.dismiss();
          setPickerVisible(true);
          setIsFocused(true);
        }}
      >
        <Text
          style={hasValidDate ? styles.text : styles.placeholder}
          numberOfLines={1}
        >
          {hasValidDate && value ? format(value, 'dd/MM/yyyy') : placeholder}
        </Text>
        <Feather
          name="calendar"
          size={17}
          color={isFocused ? colors.primary : '#64748b'}
          style={styles.icon}
        />
      </TouchableOpacity>

      <DateTimePickerModal
        isVisible={isPickerVisible}
        mode="date"
        date={hasValidDate && value ? value : new Date()}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmTextIOS="Confirmar"
        cancelTextIOS="Cancelar"
        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
        locale="pt-BR"
        themeVariant={isDark ? 'dark' : 'light'}
        isDarkModeEnabled={isDark}
        buttonTextColorIOS={colors.primary}
      />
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
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    backgroundColor: colors.background,
  },
  inputFocused: {
    borderColor: colors.primary,
  },
  text: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
  },
  placeholder: {
    flex: 1,
    fontSize: 15,
    color: colors.placeholder,
  },
  icon: {
    marginLeft: 8,
  },
});
