import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { UserProfile } from "@/types";
import { theme } from "@/lib/theme";

export function SwipeCard({ profile, onLike, onPass }: { profile: UserProfile; onLike: () => void; onPass: () => void }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: profile.photos[0] }} style={styles.image} />
      <View style={styles.overlay}>
        <Text style={styles.name}>{profile.name}, {profile.age}</Text>
        <Text style={styles.bio}>{profile.bio}</Text>
        <View style={styles.tags}>
          {profile.foodPreferences.map((tag) => (
            <Text key={tag} style={styles.tag}>{tag}</Text>
          ))}
        </View>
      </View>
      <View style={styles.actions}>
        <Pressable onPress={onPass} style={[styles.action, styles.pass]}><Text style={styles.actionText}>×</Text></Pressable>
        <Pressable onPress={onLike} style={[styles.action, styles.like]}><Text style={styles.actionText}>♥</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderRadius: 32, overflow: "hidden", backgroundColor: theme.colors.card },
  image: { width: "100%", height: "100%" },
  overlay: { position: "absolute", left: 0, right: 0, bottom: 100, padding: theme.spacing.lg },
  name: { color: "#fff", fontSize: 34, fontWeight: "900" },
  bio: { color: "#fff", fontSize: 16, marginTop: theme.spacing.xs },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: theme.spacing.md },
  tag: { backgroundColor: "rgba(255,255,255,0.88)", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, fontWeight: "700" },
  actions: { position: "absolute", bottom: 24, alignSelf: "center", flexDirection: "row", gap: 24 },
  action: { width: 64, height: 64, borderRadius: 32, alignItems: "center", justifyContent: "center" },
  pass: { backgroundColor: "#333" },
  like: { backgroundColor: theme.colors.primary },
  actionText: { color: "#fff", fontSize: 32, fontWeight: "900" }
});
