import Button from "@/components/Button";
import LogoText from "@/components/LogoText";
import { COLORS, FONT_SIZES, FONTS, SIZES, SPACING } from "@/constants";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Onboarding() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LogoText />

      <View style={styles.headerContainer}>
        <Text style={styles.welcomeText}>Welcome to</Text>
        <Text style={styles.brandText}>PREPTIME</Text>
        <Text style={styles.descriptionText}>
          Create a profile to start learning materials and save your progress!
        </Text>
      </View>

      <View style={styles.buttonsContainer}>
        <Button onPress={() => router.push('/register')}>Register</Button>

        <Button variant="outline" onPress={() => router.push('/login')}>Login</Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxxl + SPACING.md,
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoContainer: {
    height: 301,
    width: 308,
    position: "relative",
    alignItems: "center",
  },
  logoWrapper: {
    height: 256,
    width: 256,
    position: "relative",
  },
  hexagonContainer: {
    position: "relative",
    width: 256,
    height: 256,
    justifyContent: "center",
    alignItems: "center",
  },
  polygon: {
    position: "absolute",
    width: 164,
    height: 164,
  },
  polygon2: {
    left: -8,
    top: -7,
  },
  letterContainer: {
    position: "absolute",
    width: 100,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "-31deg" }],
  },
  letterP: {
    fontSize: 80,
    color: COLORS.background,
    fontWeight: "bold",
  },
  logoText: {
    fontSize: 64,
    color: COLORS.primary,
    fontWeight: "bold",
    marginTop: SPACING.md,
    textShadowColor: "rgba(0, 0, 0, 0.25)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
  },
  headerContainer: {
    gap: SPACING.xl,
    height: 154,
    alignItems: "flex-start",
    width: "100%",
  },
  welcomeText: {
    fontSize: SPACING.xxxl,
    color: "#273958",
    textAlign: "center",
    fontFamily: FONTS.regular,
    letterSpacing: -0.24,
  },
  brandText: {
    fontSize: SPACING.xl,
    color: COLORS.primary,
    fontFamily: FONTS.bold,
  },
  descriptionText: {
    fontSize: FONT_SIZES.sm,
    color: "#989ea7",
    fontFamily: FONTS.regular,
    lineHeight: FONT_SIZES.xl,
    width: "100%",
  },
  buttonsContainer: {
    gap: SPACING.md,
    alignItems: "center",
    width: "100%",
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    height: SIZES.buttonHeight,
    borderRadius: SIZES.borderRadiusLarge,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xs + SPACING.xxs,
  },
  primaryButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.regular,
    textAlign: "center",
    letterSpacing: -0.7,
    lineHeight: FONT_SIZES.xl + 2,
  },
  secondaryButton: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: "#cfcfcf",
    height: SIZES.buttonHeight,
    width: 327,
    borderRadius: SIZES.borderRadiusLarge,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xs + SPACING.xxs,
    marginTop: SPACING.md,
  },
  secondaryButtonText: {
    color: "#111",
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.regular,
    textAlign: "center",
    letterSpacing: -0.7,
    lineHeight: FONT_SIZES.xl + 2,
  },
});
