import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { profiles } from "@/lib/mockData";
import { signOut } from "@/lib/auth";
import { theme } from "@/lib/theme";

export default function ProfileScreen() {
  const me = profiles[2];

  async function handleLogout() {
    await signOut();
    router.replace("/login");
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Profile</Text>
        <Image source={{ uri: me.photos[0] }} style={styles.photo} />
        <Text style={styles.name}>{me.name}, {me.age}</Text>
        <Text style={styles.bio}>{me.bio}</Text>

        <Section title="Interests" items={me.interests} />
        <Section title="Food Preferences" items={me.foodPreferences} />
        <Section title="Looking For" items={me.lookingFor} />

        <Button label="Edit profile" onPress={() => {}} />
        <Button label="Log out" variant="ghost" onPress={handleLogout} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.tags}>
        {items.map((item) => <Text key={item} style={styles.tag}>{item}</Text>)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing.md, gap: theme.spacing.md },
  title: { fontSize: 32, fontWeight: "900", color: theme.colors.text },
  photo: { width: "100%", height: 360, borderRadius: 32 },
  name: { fontSize: 30, fontWeight: "900", color: theme.colors.text },
  bio: { color: theme.colors.muted, fontSize: 16, lineHeight: 22 },
  section: { backgroundColor: "#fff", borderRadius: theme.radius.lg, padding: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border },
  sectionTitle: { fontWeight: "900", fontSize: 18, marginBottom: 10 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: { backgroundColor: theme.colors.bg, color: theme.colors.text, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, fontWeight: "700" }
});
