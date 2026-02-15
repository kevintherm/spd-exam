import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS, FONTS, FONT_SIZES, LAYOUT, SIZES, SPACING } from "../../constants";
import { useAuthStore } from "../../lib/stores/authStore";
import { useCourseStore } from "../../lib/stores/courseStore";
import { useMaterialStore } from "../../lib/stores/materialStore";

const handleCourseSelect = (course) => {
  router.push({
    pathname: "/(tabs)/courses",
    params: { selectedCourse: course }
  });
};

export default function Index() {
  const [selectedCourse, setSelectedCourse] = useState("All");
  const { courses, fetchCourses, isLoading: coursesLoading } = useCourseStore();
  const { materials, fetchMaterials, isLoading: materialsLoading } = useMaterialStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  useEffect(() => {
    if (courses.length > 0) {
      const courseId = selectedCourse === "All" ? courses[0]?._id : 
        courses.find(c => c.title === selectedCourse)?._id;
      if (courseId) {
        fetchMaterials(courseId);
      }
    }
  }, [courses, selectedCourse, fetchMaterials]);

  const courseNames = ["All", ...courses.map(c => c.title)];

  const displayMaterials = materials.slice(0, 4);
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={COLORS.gradientPrimary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Hi, {user?.name || "Student"}</Text>
            <Text style={styles.subGreeting}>{user ? 'What would you like to learn today?' : 'Please login to access materials'}</Text>
          </View>
          <TouchableOpacity style={styles.profileIcon} onPress={() => router.push("/(tabs)/profile")}>
            <Ionicons name="person-circle-outline" size={32} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#757575" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for.."
            placeholderTextColor="#9E9E9E"
            onSubmitEditing={(e) => router.push({ pathname: "/(tabs)/courses", params: { searchQuery: e.nativeEvent.text, selectedCourse: "All" } })}
          />
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.resumeCard}>
          <Image
            source={require("@/assets/images/banner.jpg")}
            style={styles.resumeImage}
          />
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.9)"]}
            style={styles.resumeOverlay}
          >
            <Text style={styles.resumeLabel}>Prepare Yourself</Text>
            <Text style={styles.resumeTitle}>Exam is near!</Text>
            <View style={styles.resumeBottom}>
              <View style={styles.durationContainer}>
                <Ionicons name="time-outline" size={14} color="#FFF" />
                <Text style={styles.duration}>Study Now</Text>
              </View>
              <TouchableOpacity style={styles.playButton} onPress={() => router.push("/(tabs)/courses")}>
                <Ionicons name="book" size={24} color="#000" />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>

        { }
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Courses</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {coursesLoading ? (
            <ActivityIndicator size="small" color={COLORS.primary} style={{ marginTop: 10 }} />
          ) : (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.courseTabsContainer}
              style={styles.courseTabsScroll}
            >
              {courseNames.map((course, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.courseTab,
                    selectedCourse === course && styles.courseTabActive,
                  ]}
                  onPress={() => handleCourseSelect(course)}
                >
                  <Text
                    style={[
                      styles.courseTabText,
                      selectedCourse === course && styles.courseTabTextActive,
                    ]}
                  >
                    {course}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        { }
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Latest Materials</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {materialsLoading ? (
            <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
          ) : (
            <View style={styles.materialsGrid}>
              {displayMaterials.map((material) => (
                <TouchableOpacity
                  key={material.id || material._id}
                  style={styles.materialCard}
                  onPress={() =>
                    router.push({
                      pathname:
                        material.type === "Video" ? "/video-viewer" : "/web-viewer",
                      params: {
                        materialId: material.id || material._id,
                        title: material.title,
                        courseId: material.courseId,
                        videoId: material.url || "",
                        pdfUrl: material.url || "",
                      },
                    })
                  }
                >
                  <View style={styles.materialInfo}>
                    <View style={styles.materialHeader}>
                      <Text style={styles.materialTitle} numberOfLines={2}>
                        {material.title}
                      </Text>
                      <View
                        style={[
                          styles.typeBadge,
                          material.type === "Video"
                            ? styles.typeBadgeVideo
                            : styles.typeBadgePDF,
                        ]}
                      >
                        <Ionicons
                          name={
                            material.type === "Video"
                              ? "play-circle"
                              : "document-text"
                          }
                          size={12}
                          color={COLORS.white}
                        />
                        <Text style={styles.typeBadgeText}>{material.type}</Text>
                      </View>
                    </View>
                    <Text style={styles.materialInstructor}>
                      {material.description || "No description"}
                    </Text>
                    <Text style={styles.materialCourse}>
                      {courses.find(c => c._id === material.courseId)?.title || "Course"}
                    </Text>
                    <View style={styles.materialMetaContainer}>
                      <Ionicons name="eye-outline" size={14} color={COLORS.gray400} />
                      <Text style={styles.materialMeta}>
                        {material.views || 0} • {material.createdAt ? new Date(material.createdAt).toLocaleDateString() : "Recently"}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray50,
    flexDirection: 'column',
    gap: '16px'
  },
  header: {
    paddingTop: 48,
    paddingBottom: SPACING.xl,
    paddingHorizontal: SPACING.xl,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.xl,
  },
  greeting: {
    fontSize: 22,
    fontFamily: FONTS.medium,
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  subGreeting: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: "rgba(84, 84, 84, 0.8)",
    opacity: 1,
  },
  profileIcon: {
    width: SIZES.avatarSm,
    height: SIZES.avatarSm,
    borderRadius: SIZES.radiusCircle,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 25,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },
  content: {
    flex: 1,
  },
  resumeCard: {
    margin: SPACING.xl,
    marginBottom: 10,
    borderRadius: SIZES.radiusMd,
    overflow: "hidden",
    height: LAYOUT.resumeCardHeight,
    backgroundColor: "#333",
  },
  resumeImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  resumeOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
    justifyContent: "flex-end",
  },
  resumeLabel: {
    fontSize: 12,
    fontFamily: FONTS.light,
    color: "#eeeeee",
    opacity: 1,
    marginBottom: SPACING.xs,
  },
  resumeTitle: {
    fontSize: 20,
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
  },
  resumeBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  durationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  duration: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
  },
  playButton: {
    width: SIZES.iconXxl,
    height: SIZES.iconXxl,
    borderRadius: SIZES.radiusCircle,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
  },
  section: {
    marginTop: SPACING.md,
    marginBottom: LAYOUT.sectionMarginBottom,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: "#333333",
  },
  seeAll: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: "#f472b6",
  },
  courseTabsScroll: {
    paddingLeft: SPACING.xl,
    paddingBottom: SPACING.md,
  },
  courseTabsContainer: {
    flexDirection: "row",
    gap: 16,
    paddingRight: SPACING.xl,
  },
  courseTab: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs,
    borderRadius: SIZES.radiusSm,
  },
  courseTabActive: {
  },
  courseTabText: {
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: "#a0a4ab",
  },
  courseTabTextActive: {
    color: COLORS.primary,
    fontFamily: FONTS.medium,
  },
  materialsGrid: {
    flexDirection: "column",
    paddingHorizontal: SPACING.xl,
  },
  materialCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusSm,
    marginBottom: SPACING.lg,
    overflow: "hidden",
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: 100,
  },
  materialInfo: {
    flex: 1,
    padding: SPACING.lg,
  },
  materialHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.xs,
  },
  materialTitle: {
    flex: 1,
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
    color: COLORS.black,
    marginRight: SPACING.sm,
  },
  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 4,
  },
  typeBadgeVideo: {
    backgroundColor: COLORS.primary,
  },
  typeBadgePDF: {
    backgroundColor: "#FF6B6B",
  },
  typeBadgeText: {
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  materialInstructor: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.gray500,
    marginBottom: 2,
  },
  materialCourse: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  materialMetaContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  materialMeta: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.light,
    color: COLORS.gray400,
  },
});
