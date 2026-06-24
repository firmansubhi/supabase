import { Image, StyleSheet, Text, View } from "react-native";
import { DateSpot } from "@/types";
import { theme } from "@/lib/theme";

export function DateSpotCard({ spot }: { spot: DateSpot }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: spot.imageUrl }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.name}>{spot.name}</Text>
        <Text style={styles.vibe}>{spot.vibe}</Text>
        <Text style={styles.meta}>★ {spot.rating} · {spot.distanceKm} km · {spot.category}</Text>
        <Text style={styles.address}>{spot.address}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: theme.radius.lg, overflow: "hidden", borderWidth: 1, borderColor: theme.colors.border },
  image: { height: 150, width: "100%" },
  body: { padding: theme.spacing.md },
  name: { fontSize: 20, fontWeight: "900", color: theme.colors.text },
  vibe: { color: theme.colors.muted, marginTop: 4 },
  meta: { color: theme.colors.primaryDark, fontWeight: "800", marginTop: 8 },
  address: { color: theme.colors.muted, marginTop: 6 }
});
