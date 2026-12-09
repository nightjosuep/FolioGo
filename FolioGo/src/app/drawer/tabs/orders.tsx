import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ordenScreenStyles as styles } from '@/constants/folioStyles';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type EstadoOrden = 'Pendiente' | 'En proceso' | 'Listo';

interface OrdenItem {
  id: string;
  titulo: string;
  detalle: string;
  tiempoEstimado: string;
  estado: EstadoOrden;
}

const ORDENES_INICIALES: OrdenItem[] = [
  {
    id: '101',
    titulo: 'Equipo mojado y sin imagen',
    detalle: 'Placa / Humedad · Limpieza ultrasónica + conector',
    tiempoEstimado: '3 días',
    estado: 'En proceso',
  },
  {
    id: '102',
    titulo: 'Pantalla fracturada con táctil parcial',
    detalle: 'Pantalla / Display · Módulo de pantalla + adhesivo',
    tiempoEstimado: '2 días',
    estado: 'Pendiente',
  },
  {
    id: '103',
    titulo: 'Descarga rápida de batería',
    detalle: 'Energía / Batería · Batería de reemplazo',
    tiempoEstimado: '1 día',
    estado: 'Listo',
  },
];

const ESTADOS: EstadoOrden[] = ['Pendiente', 'En proceso', 'Listo'];

export default function OrdersTabScreen() {
  const theme = useTheme();
  const [lista, setLista] = useState<OrdenItem[]>(ORDENES_INICIALES);
  const [filtro, setFiltro] = useState<'Todas' | EstadoOrden>('Todas');

  const cicloEstado = (id: string) => {
    setLista((prev) =>
      prev.map((orden) => {
        if (orden.id !== id) return orden;
        const idx = ESTADOS.indexOf(orden.estado);
        const siguiente = ESTADOS[(idx + 1) % ESTADOS.length];
        return { ...orden, estado: siguiente };
      })
    );
  };

  const visibles =
    filtro === 'Todas' ? lista : lista.filter((orden) => orden.estado === filtro);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">Órdenes de Trabajo</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Toca una orden para avanzar su estado y revisar tiempos estimados.
            </ThemedText>
          </ThemedView>

          <View style={localStyles.filtersRow}>
            {(['Todas', ...ESTADOS] as const).map((opcion) => {
              const activa = filtro === opcion;
              return (
                <Pressable
                  key={opcion}
                  onPress={() => setFiltro(opcion)}
                  style={[
                    localStyles.filterChip,
                    {
                      borderColor: theme.textSecondary,
                      backgroundColor: activa ? theme.text : 'transparent',
                    },
                  ]}>
                  <ThemedText
                    type="smallBold"
                    style={{ color: activa ? theme.background : theme.text }}>
                    {opcion}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>

          {visibles.map((orden) => (
            <Pressable
              key={orden.id}
              onPress={() => cicloEstado(orden.id)}
              style={({ pressed }) => [pressed && styles.pressed]}>
              <ThemedView type="backgroundElement" style={styles.recentItem}>
                <View style={localStyles.rowBetween}>
                  <ThemedText type="smallBold">{orden.titulo}</ThemedText>
                  <ThemedText type="smallBold">{orden.estado}</ThemedText>
                </View>
                <ThemedText type="small" themeColor="textSecondary">
                  {orden.detalle}
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  Entrega estimada: {orden.tiempoEstimado}
                </ThemedText>
              </ThemedView>
            </Pressable>
          ))}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const localStyles = StyleSheet.create({
  filtersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  filterChip: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
});