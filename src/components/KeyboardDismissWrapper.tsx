import React from 'react';
import { Keyboard, Platform, TouchableWithoutFeedback } from 'react-native';

type Props = {
  children: React.ReactNode;
};

/**
 * Fecha o teclado virtual ao tocar fora dos inputs no iOS/Android.
 * Na Web, passa os filhos diretamente para não interceptar cliques do mouse no desktop.
 */
export default function KeyboardDismissWrapper({ children }: Props) {
  if (Platform.OS === 'web') {
    return <>{children}</>;
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      {children}
    </TouchableWithoutFeedback>
  );
}

