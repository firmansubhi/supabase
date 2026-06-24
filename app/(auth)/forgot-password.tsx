import { useState } from "react";
import { Alert } from "react-native";
import { Link } from "expo-router";
import { AuthShell } from "@/components/AuthShell";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { sendPasswordReset } from "@/lib/auth";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");

  async function handleReset() {
    const { error } = await sendPasswordReset(email);
    if (error) return Alert.alert("Reset failed", error.message);
    Alert.alert("Check your email", "Password reset instructions have been sent.");
  }

  return (
    <AuthShell title="Reset access" subtitle="Enter your email and we’ll send reset instructions.">
      <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Button label="Send reset link" onPress={handleReset} />
      <Link href="/login">Back to login</Link>
    </AuthShell>
  );
}
