import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

interface AnimatedFilterPanelProps {
  visible: boolean;
  children: React.ReactNode;
}

/**
 * Painel de filtros com animação suave de abertura e fechamento (altura, opacidade e slide).
 */
export default function AnimatedFilterPanel({
  visible,
  children,
}: AnimatedFilterPanelProps) {
  const anim = useRef(new Animated.Value(visible ? 1 : 0)).current;
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    Animated.timing(anim, {
      toValue: visible ? 1 : 0,
      duration: 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [visible, anim]);

  const maxHeight = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, contentHeight > 0 ? contentHeight + 4 : 340],
  });

  const marginBottom = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 16],
  });

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [-10, 0],
  });

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={[
        styles.wrapper,
        {
          maxHeight,
          marginBottom,
          opacity: anim,
        },
      ]}
    >
      <Animated.View
        onLayout={(e) => {
          const h = e.nativeEvent.layout.height;
          if (h > 0 && h !== contentHeight) {
            setContentHeight(h);
          }
        }}
        style={{ transform: [{ translateY }] }}
      >
        <View style={styles.card}>{children}</View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
});

