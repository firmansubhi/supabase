import { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MessageBubble } from "@/components/MessageBubble";
import { matches, messages as seedMessages } from "@/lib/mockData";
import { Message } from "@/types";
import { theme } from "@/lib/theme";

export default function ChatScreen() {
  const { matchId } = useLocalSearchParams<{ matchId: string }>();
  const match = matches.find((item) => item.id === matchId) ?? matches[0];
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>(seedMessages.filter((m) => m.matchId === match.id));

  const title = useMemo(() => `${match.user.name}`, [match.user.name]);

  function send() {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [
      ...current,
      {
        id: `local-${Date.now()}`,
        matchId: match.id,
        senderId: "me",
        text: trimmed,
        createdAt: "Now"
      }
    ]);
    setText("");
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}><Ionicons name="chevron-back" size={28} color={theme.colors.text} /></Pressable>
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>Plan the date, then pick a spot.</Text>
        </View>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messages}
        renderItem={({ item }) => <MessageBubble message={item} />}
      />

      <View style={styles.composer}>
        <TextInput value={text} onChangeText={setText} placeholder="Message..." style={styles.input} />
        <Pressable onPress={send} style={styles.send}><Ionicons name="send" size={20} color="#fff" /></Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg },
  header: { flexDirection: "row", alignItems: "center", gap: 12, padding: theme.spacing.md, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  title: { fontSize: 22, fontWeight: "900", color: theme.colors.text },
  subtitle: { color: theme.colors.muted },
  messages: { padding: theme.spacing.md },
  composer: { flexDirection: "row", gap: 10, padding: theme.spacing.md, borderTopWidth: 1, borderTopColor: theme.colors.border, backgroundColor: theme.colors.bg },
  input: { flex: 1, minHeight: 48, borderRadius: 999, backgroundColor: "#fff", borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 16 },
  send: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.primary, alignItems: "center", justifyContent: "center" }
});
