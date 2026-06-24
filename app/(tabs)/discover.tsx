import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SwipeCard } from "@/components/SwipeCard";
import { profiles } from "@/lib/mockData";
import { theme } from "@/lib/theme";

export default function DiscoverScreen() {
  const [index, setIndex] = useState(0);
  const profile = profiles[index];

  function next() {
    setIndex((current) => (current + 1) % profiles.length);
  }

  function like() {
    Alert.alert("Liked", `You liked ${profile.name}. Mutual likes become matches.`);
    next();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>DateSync</Text>
        <Text style={styles.subtitle}>Match by chemistry and food taste.</Text>
      </View>
      <View style={styles.cardWrap}>
        <SwipeCard profile={profile} onLike={like} onPass={next} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg, padding: theme.spacing.md },
  header: { paddingVertical: theme.spacing.md },
  title: { fontSize: 32, fontWeight: "900", color: theme.colors.text },
  subtitle: { color: theme.colors.muted, marginTop: 4 },
  cardWrap: { flex: 1, paddingBottom: theme.spacing.md }
});
