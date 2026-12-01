import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Easing,
    Platform,
    Pressable,
    PressableProps,
    StyleProp,
    TouchableOpacity,
    useWindowDimensions,
    ViewStyle,
} from 'react-native';

interface HoverPressableProps extends Omit<PressableProps, 'style'> {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  wrapperStyle?: StyleProp<ViewStyle>;
  hoverStyle?: StyleProp<ViewStyle>;
  activeOpacity?: number;
  hoverScale?: number;
  hoverLift?: number;
}

/**
 * Botão interativo com animação de hover elegante exclusivamente no Desktop Web.
 * No Mobile (nativo ou navegador touch), comporta-se como botão padrão sem estado hover preso.
 */
export default function HoverPressable({
  children,
  style,
  wrapperStyle,
  hoverStyle,
  activeOpacity = 0.82,
  hoverScale = 1.02,
  hoverLift = -1.5,
  disabled,
  ...rest
}: HoverPressableProps) {
  const { width } = useWindowDimensions();
  const [hovered, setHovered] = useState(false);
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
      toValue: hovered && !disabled ? 1 : 0,
      duration: 170,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [hovered, disabled, canHoverDesktop, hoverAnim]);

  if (!canHoverDesktop) {
    return (
      <TouchableOpacity
        activeOpacity={activeOpacity}
        disabled={disabled}
        style={[wrapperStyle, style]}
        {...(rest as any)}
      >
        {children}
      </TouchableOpacity>
    );
  }

  const scale = hoverAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, hoverScale],
  });

  const translateY = hoverAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, hoverLift],
  });

  return (
    <Pressable
      disabled={disabled}
      style={wrapperStyle}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      {...rest}
    >
      {({ pressed }) => (
        <Animated.View
          style={[
            style,
            hovered && !disabled && hoverStyle,
            {
              transform: [{ translateY }, { scale }],
              opacity: pressed && !disabled ? activeOpacity : hovered && !disabled ? 0.94 : 1,
              cursor: disabled ? 'not-allowed' : 'pointer',
            } as any,
          ]}
        >
          {children}
        </Animated.View>
      )}
    </Pressable>
  );
}
