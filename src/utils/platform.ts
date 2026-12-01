import { Alert, Platform } from 'react-native';

/**
 * Exibe um alerta simples compatível com Mobile e Web.
 */
export function showAlert(title: string, message?: string): void {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') {
      window.alert(message ? `${title}\n\n${message}` : title);
    }
    return;
  }
  Alert.alert(title, message);
}

/**
 * Solicita confirmação do usuário compatível com Mobile (Alert nativo) e Web (window.confirm).
 */
export function confirmAction(
  title: string,
  message: string,
  onConfirm: () => void | Promise<void>,
  confirmLabel = 'Confirmar'
): void {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.confirm(`${title}\n\n${message}`)) {
      void onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    {
      text: confirmLabel,
      style: 'destructive',
      onPress: () => {
        void onConfirm();
      },
    },
  ]);
}

/**
 * Anexa um arquivo do expo-document-picker ao FormData tratando diferenças entre Web e Nativo.
 */
export async function appendPickedFileToFormData(
  formData: FormData,
  fieldName: string,
  pickedFile: any
): Promise<void> {
  if (!pickedFile) return;

  if (Platform.OS === 'web') {
    if (pickedFile.file instanceof File || pickedFile.file instanceof Blob) {
      formData.append(fieldName, pickedFile.file, pickedFile.name || 'document');
      return;
    }
    if (pickedFile.uri) {
      const response = await fetch(pickedFile.uri);
      const blob = await response.blob();
      formData.append(fieldName, blob, pickedFile.name || 'document');
    }
    return;
  }

  formData.append(fieldName, {
    uri: Platform.OS === 'ios' ? pickedFile.uri.replace('file://', '') : pickedFile.uri,
    name: pickedFile.name,
    type: pickedFile.mimeType || 'application/octet-stream',
  } as any);
}

