import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Match } from "@/types";
import { theme } from "@/lib/theme";

export function MatchCard({ match, onPress }: { match: Match; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: match.user.photos[0] }} style={styles.avatar} />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{match.user.name}, {match.user.age}</Text>
        <Text style={styles.message} numberOfLines={1}>{match.lastMessage ?? "Start the conversation"}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.time}>{match.lastMessageAt}</Text>
        {!!match.unreadCount && <Text style={styles.badge}>{match.unreadCount}</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, backgroundColor: "#fff", borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.colors.border },
  avatar: { width: 64, height: 64, borderRadius: 32 },
  name: { fontSize: 17, fontWeight: "800", color: theme.colors.text },
  message: { color: theme.colors.muted, marginTop: 4 },
  right: { alignItems: "flex-end", gap: 8 },
  time: { color: theme.colors.muted, fontSize: 12 },
  badge: { backgroundColor: theme.colors.primary, color: "#fff", overflow: "hidden", borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3, fontWeight: "800" }
});
