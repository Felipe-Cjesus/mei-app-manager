// components/HeaderSecundary.tsx
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import { Platform, StyleSheet, Text, View } from 'react-native';
import colors from '../theme/colors';
import HoverPressable from './HoverPressable';

type HeaderProps = {
  title: string;
  showBackButton?: boolean;
  onBack?: () => void;
  onNotificationPress?: () => void;
  onSettingsPress?: () => void;
};

export default function Header({
  title,
  showBackButton = false,
  onBack,
}: HeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        {showBackButton ? (
          <HoverPressable
            onPress={handleBack}
            style={styles.backButton}
            hoverStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.32)' }}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Feather name="arrow-left" size={24} color="#fff" />
          </HoverPressable>
        ) : (
          <View style={styles.placeholder} />
        )}

        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        <View style={styles.placeholder} />
      </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 42,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginHorizontal: 8,
  },
  placeholder: {
    width: 38,
    height: 38,
  },
});
