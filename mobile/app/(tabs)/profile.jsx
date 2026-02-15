import { COLORS, FONT_SIZES, ICON_COLORS, SIZES, SPACING } from "@/constants";
import { useAuthStore } from "@/lib/stores/authStore";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Profile() {


  const { user, logout, token } = useAuthStore();
  
  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  const menuItems = [
    { icon: "information-circle-outline", label: "About", color: ICON_COLORS.green, onPress: () => Alert.alert("About", "This is a simple app designed to helps students to learn before their exam.") },
    { icon: "log-out-outline", label: user ? "Logout" : "Login", color: ICON_COLORS.red, onPress: handleLogout },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      { }
      <LinearGradient
        colors={COLORS.gradientPrimary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={48} color="#FFF" />
          </View>
          <Text style={styles.name}>{user?.name || ""}</Text>
          <Text style={styles.email}>{user?.email || ""}</Text>


        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuItem,
                index === menuItems.length - 1 && styles.menuItemLast,
              ]}
              onPress={item.onPress}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.color + "20" }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
            </TouchableOpacity>
          ))}
        </View>


      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray50,
  },
  header: {
    paddingTop: SIZES.headerHeight,
    paddingBottom: 30,
    paddingHorizontal: SPACING.xl,
  },
  profileSection: {
    alignItems: "center",
  },
  avatarContainer: {
    width: SIZES.avatarLg,
    height: SIZES.avatarLg,
    borderRadius: SIZES.radiusCircle,
    backgroundColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.lg,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  name: {
    fontSize: FONT_SIZES.display,
    fontWeight: "bold",
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  email: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: SPACING.xxl,
  },
  content: {
    flex: 1,
  },
  menuContainer: {
    marginTop: SPACING.xl,
    marginHorizontal: SPACING.xl,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: SPACING.lg,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    width: SIZES.avatarMd,
    height: SIZES.avatarMd,
    borderRadius: SIZES.radiusCircle,
    justifyContent: "center",
    alignItems: "center",
  },
  menuLabel: {
    flex: 1,
    fontSize: FONT_SIZES.lg,
    color: COLORS.black,
  },

});
