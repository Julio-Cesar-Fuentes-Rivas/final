import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";
import './boton_atras.css';

export interface BackButtonProps {
    onPress: () => void;
    accessibilityLabel?: string;
}

export function BackButton({
  onPress,
  accessibilityLabel = 'Volver atrás',
}: BackButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.glyph}>{'<'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 34,
    height: 34,
    borderRadius: 6,
    backgroundColor: '#9B6BFF',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  pressed: {
    opacity: 0.85,
  },
  glyph: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
});