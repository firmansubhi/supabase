import { FlatList, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MatchCard } from "@/components/MatchCard";
import { matches } from "@/lib/mockData";
import { theme } from "@/lib/theme";

export default function MatchesScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>Matches</Text>
      <Text style={styles.subtitle}>People who want to plan something with you.</Text>
      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => <MatchCard match={item} onPress={() => router.push(`/chat/${item.id}`)} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg, padding: theme.spacing.md },
  title: { fontSize: 32, fontWeight: "900", color: theme.colors.text },
  subtitle: { color: theme.colors.muted, marginTop: 4 },
  list: { paddingVertical: theme.spacing.lg }
});
