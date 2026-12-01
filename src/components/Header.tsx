// src/components/Header.tsx
import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useEnterprise } from '../../contexts/EnterpriseContext';
import colors from '../theme/colors';
import EnterprisePickerModal from './EnterprisePickerModal';
import HoverPressable from './HoverPressable';

type HeaderProps = {
  onNotificationPress?: () => void;
  onSettingsPress?: () => void;
};

export default function Header({
  onNotificationPress,
  onSettingsPress,
}: HeaderProps) {
  const { activeEnterprise } = useEnterprise();
  const [pickerVisible, setPickerVisible] = useState(false);

  const companyName = activeEnterprise?.company_name || 'Selecione uma Empresa';
  const companyCnpj = activeEnterprise?.company_id
    ? `CNPJ: ${activeEnterprise.company_id}`
    : 'Toque para selecionar';

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <TouchableOpacity
          style={styles.selectorButton}
          onPress={() => setPickerVisible(true)}
          activeOpacity={0.8}
        >
          <View style={styles.selectorTextContainer}>
            <View style={styles.companyTitleRow}>
              <Text style={styles.title} numberOfLines={1}>
                {companyName}
              </Text>
              <Feather name="chevron-down" size={18} color="#fff" style={{ marginLeft: 5 }} />
            </View>
            <Text style={styles.text} numberOfLines={1}>{companyCnpj}</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.icons}>
          <HoverPressable
            onPress={onNotificationPress}
            style={styles.iconButton}
            hoverStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.28)' }}
          >
            <Feather name="bell" size={20} color="#fff" />
          </HoverPressable>
          <HoverPressable
            onPress={onSettingsPress}
            style={styles.iconButton}
            hoverStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.28)' }}
          >
            <Feather name="user" size={20} color="#fff" />
          </HoverPressable>
        </View>
      </View>

      <EnterprisePickerModal
        visible={pickerVisible}
        onClose={() => setPickerVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    paddingTop: Platform.OS === 'ios' ? 48 : Platform.OS === 'web' ? 16 : 36,
    paddingBottom: 16,
    paddingHorizontal: 18,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 42,
  },
  selectorButton: {
    flex: 1,
    marginRight: 12,
  },
  selectorTextContainer: {
    justifyContent: 'center',
  },
  companyTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    maxWidth: '88%',
  },
  text: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.88)',
    marginTop: 2,
  },
  icons: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
