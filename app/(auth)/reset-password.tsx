import { useState } from "react";
import { Alert } from "react-native";
import { router } from "expo-router";
import { AuthShell } from "@/components/AuthShell";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

export default function ResetPasswordScreen() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  function handleSave() {
    if (password.length < 8) return Alert.alert("Weak password", "Use at least 8 characters.");
    if (password !== confirm) return Alert.alert("Mismatch", "Passwords do not match.");
    router.replace("/login");
  }

  return (
    <AuthShell title="New password" subtitle="Choose a secure password for DateSync.">
      <Input label="New password" value={password} onChangeText={setPassword} secureTextEntry />
      <Input label="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry />
      <Button label="Save password" onPress={handleSave} />
    </AuthShell>
  );
}
