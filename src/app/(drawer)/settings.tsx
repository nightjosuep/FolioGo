import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useStockia } from '@/hooks/useStockia';
import { useTheme } from '@/hooks/use-theme';
import { ordenScreenStyles as styles } from '@/styles/global-styles';

export default function SettingsScreen() {
  const theme = useTheme();
  const { businessName, setBusinessName } = useStockia();
  const [draftName, setDraftName] = useState(businessName);
  const [saved, setSaved] = useState(false);
  const [nameError, setNameError] = useState(false);

  const saveSettings = () => {
    const cleanedName = draftName.trim();
    if (!cleanedName) {
      setSaved(false);
      setNameError(true);
      return;
    }
    setNameError(false);
    setBusinessName(cleanedName);
    setSaved(true);
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">Perfil y ajustes</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Personaliza el negocio y revisa el modo de respaldo.
            </ThemedText>
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="smallBold">Nombre del negocio o taller</ThemedText>
            <TextInput
              value={draftName}
              onChangeText={(value) => {
                setDraftName(value);
                setSaved(false);
                setNameError(false);
              }}
              placeholder="Nombre del negocio"
              placeholderTextColor={theme.textSecondary}
              style={[
                styles.input,
                { color: theme.text, borderColor: theme.textSecondary },
              ]}
            />
            {nameError && (
              <ThemedText type="small" style={{ color: '#DC2626' }}>
                Escribe el nombre del negocio antes de guardar.
              </ThemedText>
            )}

            <ThemedView
              type="backgroundElement"
              style={[localStyles.fallbackStatus, { borderColor: theme.textSecondary }]}>
              <ThemedText type="smallBold">Respaldo local</ThemedText>
              <ThemedText type="smallBold">ACTIVO</ThemedText>
            </ThemedView>
            <ThemedText type="small" themeColor="textSecondary">
              Si Gemini no está configurado o no responde, Stockia mantiene las
              sugerencias y el registro con reglas locales.
            </ThemedText>

            <Pressable
              onPress={saveSettings}
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: theme.text },
                pressed && styles.pressed,
              ]}>
              <ThemedText
                type="smallBold"
                style={[styles.buttonText, { color: theme.background }]}>
                Guardar ajustes
              </ThemedText>
            </Pressable>

            {saved && (
              <ThemedText type="small" style={styles.confirmation}>
                Preferencias guardadas para {businessName}.
              </ThemedText>
            )}
          </ThemedView>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const localStyles = StyleSheet.create({
  fallbackStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    marginVertical: Spacing.one,
  },
});
