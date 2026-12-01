import { format } from 'date-fns';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import colors from '../theme/colors';

type DateInputProps = {
  label?: string;
  value: Date | null;
  onChange: (date: Date) => void;
  placeholder?: string;
};

/**
 * Implementação Web do seletor de data utilizando input nativo HTML5 <input type="date">
 * com estilização alinhada ao Design System do app.
 */
export default function DateInput({
  label,
  value,
  onChange,
  placeholder = 'Selecionar data',
}: DateInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const formattedValue = value && !isNaN(value.getTime())
    ? format(value, 'yyyy-MM-dd')
    : '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (!raw) return;
    const [year, month, day] = raw.split('-').map(Number);
    if (year && month && day) {
      onChange(new Date(year, month - 1, day, 12, 0, 0));
    }
  };

  return (
    <View style={styles.wrapper}>
      {Boolean(label) && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          isFocused && { borderColor: colors.primary, borderWidth: 2 },
        ]}
      >
        <input
          type="date"
          value={formattedValue}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            width: '100%',
            border: 'none',
            outline: 'none',
            backgroundColor: 'transparent',
            fontSize: 16,
            fontFamily: 'inherit',
            color: formattedValue ? '#000' : '#999',
            paddingTop: 10,
            paddingBottom: 10,
            paddingLeft: 12,
            paddingRight: 12,
            boxSizing: 'border-box',
            cursor: 'pointer',
          }}
        />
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
    color: '#333',
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
});

