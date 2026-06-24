import { theme } from "@/lib/theme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: theme.colors.primary,
				tabBarInactiveTintColor: theme.colors.muted,
				tabBarStyle: {
					height: 72,
					paddingBottom: 12,
					paddingTop: 8,
					borderTopColor: theme.colors.border,
				},
				tabBarLabelStyle: { fontWeight: "700" },
			}}
		>
			<Tabs.Screen
				name="discover"
				options={{
					title: "Discover",
					tabBarIcon: ({ color, size }) => (
						<Ionicons name="sparkles" color={color} size={size} />
					),
				}}
			/>
			<Tabs.Screen
				name="matches"
				options={{
					title: "Matches",
					tabBarIcon: ({ color, size }) => (
						<Ionicons name="heart" color={color} size={size} />
					),
				}}
			/>
			<Tabs.Screen
				name="date-spots"
				options={{
					title: "DateSpots",
					tabBarIcon: ({ color, size }) => (
						<Ionicons name="restaurant" color={color} size={size} />
					),
				}}
			/>
			<Tabs.Screen
				name="profile"
				options={{
					title: "Profile",
					tabBarIcon: ({ color, size }) => (
						<Ionicons name="person" color={color} size={size} />
					),
				}}
			/>
		</Tabs>
	);
}
