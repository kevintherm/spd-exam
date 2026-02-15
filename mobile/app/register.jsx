import Button from "@/components/Button";
import { COLORS, FONTS, SPACING } from "@/constants";
import { useAuthStore } from "@/lib/stores/authStore";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Register() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    studentId: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { register, isLoading, error } = useAuthStore();
  const [currentError, setCurrentError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleNext = async () => {
     
    const config = getStepConfig();
    const currentValue = formData[config.field];
    
    if (!currentValue && config.field !== "studentId") {
       setCurrentError("This field is required");
       return;
    }

    if (step === 4 && !/^\S+@\S+\.\S+$/.test(currentValue)) {
      setCurrentError("Please enter a valid email");
      return;
    }

    if (step === 6 && formData.password !== formData.confirmPassword) {
      setCurrentError("Passwords do not match");
      return;
    }

    setCurrentError("");

    if (step < 6) {
      setStep(step + 1);
    } else {
       
      const { confirmPassword, ...registerData } = formData;
      const { success, error } = await register(registerData);
      
      if (success) {
        Alert.alert("Success", "Account created successfully", [
          { text: "OK", onPress: () => router.push("/(tabs)") }
        ]);
      } else {
        Alert.alert("Registration Failed", error || "Failed to create account");
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const getStepConfig = () => {
    switch (step) {
      case 1:
        return {
          title: "What is your name?",
          subtitle: "",
          field: "name",
          value: formData.name,
          placeholder: "Kevin",
          keyboardType: "default",
          secureTextEntry: false,
        };
      case 2:
        return {
          title: "How old are you?",
          subtitle: "",
          field: "age",
          value: formData.age,
          placeholder: "18",
          keyboardType: "numeric",
          secureTextEntry: false,
        };
      case 3:
        return {
          title: "What is your student ID?",
          subtitle: "(Leave blank if not exists)",
          field: "studentId",
          value: formData.studentId,
          placeholder: "280254",
          keyboardType: "numeric",
          secureTextEntry: false,
        };
      case 4:
        return {
          title: "What is your email?",
          subtitle: "",
          field: "email",
          value: formData.email,
          placeholder: "kevin@gmail.com",
          keyboardType: "email-address",
          secureTextEntry: false,
        };
      case 5:
        return {
          title: "Setup your password",
          subtitle: "",
          field: "password",
          value: formData.password,
          placeholder: "••••••••••••",
          keyboardType: "default",
          secureTextEntry: true,
        };
      case 6:
        return {
          title: "Please confirm your password",
          subtitle: "",
          field: "confirmPassword",
          value: formData.confirmPassword,
          placeholder: "••••••••••••",
          keyboardType: "default",
          secureTextEntry: true,
        };
      default:
        return {
          title: "",
          subtitle: "",
          field: "",
          value: "",
          placeholder: "",
          keyboardType: "default",
          secureTextEntry: false,
        };
    }
  };

  const config = getStepConfig();
  const buttonText = step === 6 ? "Finish" : "Next";

  return (
    <View style={styles.container}>
      { }
      <LinearGradient
        colors={[COLORS.primary, '#f9a8d4', '#ffffff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientCircle}
      />

      { }
      <View style={styles.illustrationContainer}></View>

      { }
      <View style={styles.formContent}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{config.title}</Text>
          {config.subtitle && <Text style={styles.subtitle}>{config.subtitle}</Text>}
        </View>

        <View style={styles.inputWrapper}>
          <TextInput
            key={step}
            style={styles.input}
            value={config.value}
            onChangeText={(value) => {
              updateField(config.field, value);
              if (currentError) setCurrentError("");
            }}
            placeholder={config.placeholder}
            placeholderTextColor="#9ca3af"
            keyboardType={config.keyboardType}
            secureTextEntry={config.secureTextEntry && !showPassword}
            autoCapitalize="none"
          />
          {config.secureTextEntry && (
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <Eye size={24} color={COLORS.primary} />
              ) : (
                <EyeOff size={24} color={COLORS.primary} />
              )}
            </TouchableOpacity>
          )}
        </View>
        {currentError ? <Text style={styles.errorText}>{currentError}</Text> : null}
      </View>

      { }
      <View style={styles.buttonsContainer}>
        <Button variant="outline" size="large" onPress={handleBack} style={styles.button}>
          Back
        </Button>
        <Button variant="primary" size="large" onPress={handleNext} style={styles.button}>
          {buttonText}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxxl + SPACING.lg,
    justifyContent: "space-between",
    alignItems: "center",
    overflow: 'hidden'
  },
  gradientCircle: {
    position: "absolute",
    width: 797,
    height: 719,
    left: -324,
    top: -291,
    borderRadius: 400,
    opacity: 0.8,
  },
  illustrationContainer: {
    width: 286,
    height: 255,
    zIndex: 1,
  },
  illustrationImage: {
    width: "100%",
    height: "100%",
  },
  formContent: {
    alignItems: "center",
    gap: 80,
    width: "100%",
    zIndex: 1,
  },
  titleContainer: {
    alignItems: "center",
    gap: SPACING.xs,
  },
  title: {
    fontSize: 22,
    fontFamily: FONTS.medium,
    color: "#273958",
    textAlign: "center",
    letterSpacing: -1,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: "#9ca3af",
    textAlign: "center",
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: "#9ca3af",
    borderRadius: 40,
    height: 58,
    paddingHorizontal: SPACING.lg,
    width: "100%",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: "#4b5563",
    letterSpacing: 0.2,
    lineHeight: 22,
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: SPACING.lg,
    width: "100%",
    zIndex: 1,
  },
  button: {
    flex: 1,
    width: undefined,
  },
  errorText: {
    color: COLORS.red,
    fontSize: 14,
    fontFamily: FONTS.regular,
    marginTop: -70, 
    marginBottom: 20,
    textAlign: "center",
  },
});
