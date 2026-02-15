import { COLORS, FONTS, SPACING } from "@/constants";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const buttonIconBg = require("@/assets/images/button-icon-bg.png");
const buttonIconArrow = require("@/assets/images/button-icon-arrow.png");

 
export default function Button({
  variant = "primary",
  size = "large",
  withIcon = false,
  children = "Button",
  onPress,
  disabled = false,
  style,
  ...props
}) {
  const containerStyle = [
    styles.base,
    styles[`${variant}Container`],
    styles[`${size}Container`],
    disabled && styles.disabledContainer,
    style,
  ];

  const textStyle = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
  ];

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      {...props}
    >
      <View style={styles.content}>
        <Text style={textStyle}>{children}</Text>
        {withIcon && (
          <View style={styles.iconContainer}>
            <Image source={buttonIconBg} style={styles.iconBg} />
            <Image source={buttonIconArrow} style={styles.iconArrow} />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  
   
  primaryContainer: {
    backgroundColor: COLORS.primary,
    borderRadius: 40,
  },
  outlineContainer: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#CFCFCF",
    borderRadius: 40,
  },
  ghostContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 40,
  },
  
  
  fullContainer: {
    width: '100%',
    height: 58,
  },
  largeContainer: {
    height: 58,
    width: 327,
  },
  mediumContainer: {
    height: 48,
    width: 240,
  },
  smallContainer: {
    height: 38,
    width: 87,
  },
  
   
  text: {
    textAlign: "center",
  },
  
   
  primaryText: {
    color: COLORS.white,
  },
  outlineText: {
    color: "#111111",
  },
  ghostText: {
    color: "#111111",
  },
  
   
  fullText: {
    fontSize: 18,
    fontFamily: FONTS.regular,
    lineHeight: 26,
    letterSpacing: -0.7,
  },
  largeText: {
    fontSize: 18,
    fontFamily: FONTS.regular,
    lineHeight: 26,
    letterSpacing: -0.7,
  },
  mediumText: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    lineHeight: 22,
  },
  smallText: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    lineHeight: 20,
  },
  
   
  disabledContainer: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.6,
  },
  
   
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  
   
  iconContainer: {
    width: 32,
    height: 32,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  iconBg: {
    position: "absolute",
    width: 32,
    height: 32,
    resizeMode: "contain",
  },
  iconArrow: {
    position: "absolute",
    width: 32,
    height: 32,
    resizeMode: "contain",
  },
});
