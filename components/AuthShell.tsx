import { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "@/lib/theme";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.container}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>DS</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <View style={styles.form}>{children}</View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg },
  container: { flex: 1, padding: theme.spacing.lg, justifyContent: "center" },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing.lg
  },
  logoText: { color: "#fff", fontWeight: "900", fontSize: 24 },
  title: { fontSize: 34, fontWeight: "900", color: theme.colors.text },
  subtitle: { color: theme.colors.muted, fontSize: 16, marginTop: theme.spacing.xs },
  form: { marginTop: theme.spacing.xl, gap: theme.spacing.md }
});
