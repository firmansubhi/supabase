import { useState } from "react";
import { Alert } from "react-native";
import { Link, router } from "expo-router";
import { AuthShell } from "@/components/AuthShell";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { signUp } from "@/lib/auth";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister() {
    if (!name.trim()) return Alert.alert("Missing name", "Please enter your name.");
    const { error } = await signUp(email, password);
    if (error) return Alert.alert("Registration failed", error.message);
    router.replace("/discover");
  }

  return (
    <AuthShell title="Create profile" subtitle="Start matching around tastes, plans, and date spots.">
      <Input label="Name" value={name} onChangeText={setName} />
      <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <Button label="Register" onPress={handleRegister} />
      <Link href="/login">Already have an account? Log in</Link>
    </AuthShell>
  );
}
