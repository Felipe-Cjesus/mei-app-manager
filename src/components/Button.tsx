import React, { useEffect, useRef } from 'react';
import {
    ActivityIndicator,
    Animated,
    Easing,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextStyle,
    useWindowDimensions,
    ViewStyle,
} from 'react-native';
import colors from '../theme/colors';

type Variant = 'primary' | 'secondary' | 'outline';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
}: ButtonProps) {
  const { width } = useWindowDimensions();
  const [hovered, setHovered] = React.useState(false);
  const hoverAnim = useRef(new Animated.Value(0)).current;

  const canHoverDesktop =
    Platform.OS === 'web' &&
    width > 768 &&
    (typeof window === 'undefined' ||
      !window.matchMedia ||
      window.matchMedia('(hover: hover)').matches);

  useEffect(() => {
    if (!canHoverDesktop) return;
    Animated.timing(hoverAnim, {
      toValue: hovered && !disabled && !loading ? 1 : 0,
      duration: 180,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [hovered, disabled, loading, canHoverDesktop, hoverAnim]);

  const getBackgroundColor = () => {
    if (variant === 'primary') {
      return hovered && canHoverDesktop ? '#1d4ed8' : colors.primaryBackgroundButton;
    }
    return hovered && canHoverDesktop ? '#eff6ff' : 'transparent';
  };

  const getTextColor = () => {
    if (variant === 'outline') return colors.primaryBackgroundButton;
    return '#ffffff';
  };

  const getBorder = () => {
    if (variant === 'outline') {
      return { borderWidth: 1.5, borderColor: colors.primaryBackgroundButton };
    }
    return {};
  };

  const getShadow = () => {
    if (variant === 'outline') return {};

    return Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
      web: {
        shadowColor: '#1e3a8a',
        shadowOffset: { width: 0, height: hovered ? 6 : 2 },
        shadowOpacity: hovered ? 0.24 : 0.12,
        shadowRadius: hovered ? 12 : 4,
      },
    });
  };

  const scale = hoverAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.015],
  });

  const translateY = hoverAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -1.5],
  });

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      onHoverIn={() => canHoverDesktop && setHovered(true)}
      onHoverOut={() => canHoverDesktop && setHovered(false)}
      style={Platform.OS === 'web' ? ({ cursor: disabled || loading ? 'not-allowed' : 'pointer' } as any) : undefined}
    >
      {({ pressed }) => (
        <Animated.View
          style={[
            styles.button,
            { backgroundColor: getBackgroundColor() },
            getBorder(),
            getShadow(),
            canHoverDesktop && { transform: [{ translateY }, { scale }] },
            pressed && !disabled && { opacity: 0.85 },
            disabled && styles.disabled,
            style,
          ]}
        >
          {loading ? (
            <ActivityIndicator color={getTextColor()} />
          ) : (
            <Text style={[styles.text, { color: getTextColor() }, textStyle]}>
              {title}
            </Text>
          )}
        </Animated.View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  disabled: {
    opacity: 0.6,
  },
});
