import Button from "@/components/Button";
import { COLORS, FONTS, SPACING } from "@/constants";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useAuthStore } from "../lib/stores/authStore";

export default function Login() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    try {
      const { success, error } = await login({ email, password });
      if (success) {
        router.replace("/(tabs)");
      } else {
        Alert.alert("Login Failed", error || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login error:", err);
      Alert.alert("Error", "An unexpected error occurred during login");
    }
  };

  return (
    <View style={styles.container}>
      { }
      <LinearGradient
        colors={[COLORS.primary, '#f9a8d4', '#ffffff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientCircle}
      />

      <View style={styles.illustrationContainer}></View>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        { }
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor="#999"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity 
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <Eye size={24} color={COLORS.primary} />
              ) : (
                <EyeOff size={24} color={COLORS.primary} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        { }
        <Button 
          variant="primary" 
          size="full"
          onPress={handleLogin}
          isLoading={isLoading}
        >
          Login
        </Button>
      </View>

      { }
      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Doesn&apos;t have account? </Text>
        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text style={styles.registerLink}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxxl + SPACING.md,
    justifyContent: "space-between",
    alignItems: "center",
    overflow: 'hidden'
  },
  gradientCircle: {
    position: "absolute",
    width: 797,
    height: 719,
    left: -320,
    top: -328,
    borderRadius: 400,
    opacity: 0.8,
  },
  illustrationContainer: {
    width: 292,
    height: 260.714,
    marginTop: SPACING.xl,
    zIndex: 1,
  },
  illustrationImage: {
    width: "100%",
    height: "100%",
  },
  formContainer: {
    gap: SPACING.xl,
    alignItems: "center",
    width: "100%",
    zIndex: 1,
  },
  inputGroup: {
    gap: SPACING.xs,
    width: "100%",
  },
  inputLabel: {
    fontSize: 16,
    color: COLORS.primary,
    fontFamily: FONTS.medium,
    textAlign: "left",
    marginBottom: SPACING.xs,
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: "#9ca3af",
    borderRadius: 40,
    height: 58,
    paddingHorizontal: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#111111",
    fontFamily: FONTS.regular,
  },
  eyeIcon: {
    padding: SPACING.xs,
  },
  registerContainer: {
    flexDirection: "row",
    alignItems: "center",
    zIndex: 1,
  },
  registerText: {
    fontSize: 14,
    color: "rgba(60, 60, 67, 0.6)",
    fontFamily: FONTS.regular,
  },
  registerLink: {
    fontSize: 14,
    color: "#f472b6",
    fontFamily: FONTS.regular,
  },
});
