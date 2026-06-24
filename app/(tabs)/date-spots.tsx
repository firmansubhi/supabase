import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { DateSpotCard } from "@/components/DateSpotCard";
import { dateSpots } from "@/lib/mockData";
import { theme } from "@/lib/theme";

const filters = ["all", "coffee", "dinner", "drinks", "activity"] as const;

export default function DateSpotsScreen() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const visible = filter === "all" ? dateSpots : dateSpots.filter((spot) => spot.category === filter);

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>DateSpots</Text>
      <Text style={styles.subtitle}>AI-ready date ideas based on your match.</Text>
      <View style={styles.filters}>
        {filters.map((item) => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, filter === item && styles.activeFilter]}>
            <Text style={[styles.filterText, filter === item && styles.activeFilterText]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
        renderItem={({ item }) => <DateSpotCard spot={item} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg, padding: theme.spacing.md },
  title: { fontSize: 32, fontWeight: "900", color: theme.colors.text },
  subtitle: { color: theme.colors.muted, marginTop: 4 },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: theme.spacing.lg },
  filter: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, backgroundColor: "#fff", borderWidth: 1, borderColor: theme.colors.border },
  activeFilter: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  filterText: { color: theme.colors.text, fontWeight: "800", textTransform: "capitalize" },
  activeFilterText: { color: "#fff" },
  list: { paddingVertical: theme.spacing.lg }
});
