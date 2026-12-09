import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ordenScreenStyles as styles } from '@/constants/folioStyles';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function SettingsScreen() {
  const theme = useTheme();
  const [negocio, setNegocio] = useState('FolioGo Taller & Stock');
  const [respaldoLocal, setRespaldoLocal] = useState(true);
  const [guardado, setGuardado] = useState(false);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">Perfil y Ajustes</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Datos del local y reglas de respaldo automático sin conexión.
            </ThemedText>
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="smallBold">Nombre del negocio o taller</ThemedText>
            <TextInput
              value={negocio}
              onChangeText={(val) => {
                setNegocio(val);
                setGuardado(false);
              }}
              placeholderTextColor={theme.textSecondary}
              style={[
                styles.input,
                { color: theme.text, borderColor: theme.textSecondary },
              ]}
            />

            <Pressable
              onPress={() => {
                setRespaldoLocal((prev) => !prev);
                setGuardado(false);
              }}
              style={({ pressed }) => [
                localStyles.toggleRow,
                { borderColor: theme.textSecondary },
                pressed && styles.pressed,
              ]}>
              <ThemedText type="smallBold">Respaldo automático (Fallback)</ThemedText>
              <ThemedText type="smallBold">
                {respaldoLocal ? 'ACTIVO' : 'MANUAL'}
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setGuardado(true)}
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

            {guardado && (
              <ThemedText type="small" style={styles.confirmation}>
                Preferencias guardadas para {negocio}.
              </ThemedText>
            )}
          </ThemedView>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const localStyles = StyleSheet.create({
  toggleRow: {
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