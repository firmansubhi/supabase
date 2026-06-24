import { Pressable, StyleSheet, Text } from "react-native";
import { theme } from "@/lib/theme";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "ghost" | "danger";
};

export function Button({ label, onPress, variant = "primary" }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && { opacity: 0.8, transform: [{ scale: 0.99 }] }
      ]}
    >
      <Text style={[styles.text, variant === "ghost" && styles.ghostText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing.md
  },
  primary: {
    backgroundColor: theme.colors.primary
  },
  ghost: {
    backgroundColor: "transparent"
  },
  danger: {
    backgroundColor: theme.colors.danger
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700"
  },
  ghostText: {
    color: theme.colors.primary
  }
});
