import { StyleSheet, Text, View } from "react-native";
import { Message } from "@/types";
import { theme } from "@/lib/theme";

export function MessageBubble({ message }: { message: Message }) {
  const mine = message.senderId === "me";
  return (
    <View style={[styles.row, mine && styles.mineRow]}>
      <View style={[styles.bubble, mine && styles.mineBubble]}>
        <Text style={[styles.text, mine && styles.mineText]}>{message.text}</Text>
        <Text style={[styles.time, mine && styles.mineText]}>{message.createdAt}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", marginBottom: 10 },
  mineRow: { justifyContent: "flex-end" },
  bubble: { maxWidth: "78%", backgroundColor: "#fff", borderRadius: 18, padding: 12, borderWidth: 1, borderColor: theme.colors.border },
  mineBubble: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  text: { color: theme.colors.text, fontSize: 16 },
  mineText: { color: "#fff" },
  time: { marginTop: 4, color: theme.colors.muted, fontSize: 11 }
});
