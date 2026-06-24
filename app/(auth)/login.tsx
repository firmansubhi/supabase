import { AuthShell } from "@/components/AuthShell";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { signIn } from "@/lib/auth";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";

export default function LoginScreen() {
	const [email, setEmail] = useState("cayden@kozii.id");
	const [password, setPassword] = useState("cayden");

	async function handleLogin() {
		const { error } = await signIn(email, password);
		if (error) return Alert.alert("Login failed", error.message);
		router.replace("/discover");
	}

	return (
		<AuthShell
			title="Welcome back"
			subtitle="Find someone and somewhere worth meeting."
		>
			<Input
				label="Email"
				value={email}
				onChangeText={setEmail}
				keyboardType="email-address"
			/>
			<Input
				label="Password"
				value={password}
				onChangeText={setPassword}
				secureTextEntry
			/>
			<Button label="Log in" onPress={handleLogin} />
			<Link href="/forgot-password">Forgot password?</Link>
			<Link href="/register">New here? Create an account</Link>
		</AuthShell>
	);
}
