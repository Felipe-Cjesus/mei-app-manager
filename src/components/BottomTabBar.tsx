import { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../theme/colors';

interface CustomTabBarProps {
  state: any;
  descriptors: any;
  navigation?: any;
  emitter?: any;
  navigateToTab?: (routeKey: string) => void;
  insets?: any;
}

function TabBarItem({
  route,
  options,
  isFocused,
  onPress,
}: {
  route: any;
  options: any;
  isFocused: boolean;
  onPress: () => void;
}) {
  const scaleAnim = useRef(new Animated.Value(isFocused ? 1.08 : 1)).current;

  useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: isFocused ? 1.08 : 1,
      duration: 220,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [isFocused, scaleAnim]);

  const label =
    options.tabBarLabel !== undefined
      ? options.tabBarLabel
      : options.title !== undefined
      ? options.title
      : route.name;

  const iconName = options.tabBarIcon
    ? typeof options.tabBarIcon === 'function'
      ? options.tabBarIcon({
          focused: isFocused,
          color: isFocused ? '#ffffff' : colors.primary,
          size: 21,
        })
      : options.tabBarIcon
    : null;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.tab}
      activeOpacity={0.8}
    >
      <Animated.View
        style={[
          styles.iconWrapper,
          isFocused && styles.iconWrapperActive,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        {iconName}
      </Animated.View>

      {typeof label === 'function' ? (
        label({
          focused: isFocused,
          color: isFocused ? colors.primary : '#94a3b8',
          position: 'below-icon',
          children: '',
        })
      ) : (
        <Text
          style={[styles.label, isFocused && styles.labelActive]}
          numberOfLines={1}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
  emitter,
  navigateToTab,
}: CustomTabBarProps) {
  return (
    <View style={styles.container}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = emitter
            ? emitter.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              })
            : navigation?.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

          if (!isFocused && !event?.defaultPrevented) {
            if (navigateToTab) {
              navigateToTab(route.key);
            } else if (navigation) {
              navigation.navigate(route.name);
            }
          }
        };

        return (
          <TabBarItem
            key={route.key}
            route={route}
            options={options}
            isFocused={isFocused}
            onPress={onPress}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: Platform.OS === 'ios' ? 80 : 72,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderColor: '#e2e8f0',
    justifyContent: 'space-around',
    alignItems: 'center',
    shadowColor: '#0f172a',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: -3 },
    shadowRadius: 8,
    elevation: 8,
    paddingTop: 6,
    paddingBottom: Platform.OS === 'ios' ? 14 : 6,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
  },
  iconWrapperActive: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.28,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
    color: '#94a3b8',
  },
  labelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
});
