import { COLORS, FONT_SIZES, FONTS, SIZES, SPACING } from "@/constants";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useCourseStore } from "../../lib/stores/courseStore";
import { useMaterialStore } from "../../lib/stores/materialStore";

export default function Courses() {
  const params = useLocalSearchParams();
  const [searchQuery, setSearchQuery] = useState(params.searchQuery || "");
  const [selectedCourse, setSelectedCourse] = useState(params.selectedCourse || "All");
  const { courses, fetchCourses, isLoading: coursesLoading } = useCourseStore();
  const { materials, fetchMaterials, fetchAllMaterials, isLoading: materialsLoading } = useMaterialStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  useEffect(() => {
    if (params.selectedCourse) {
      setSelectedCourse(params.selectedCourse);
    }
  }, [params.selectedCourse]);

  useEffect(() => {
    if (courses.length > 0) {
      if (selectedCourse === "All") {
        fetchAllMaterials(courses);
      } else {
        const courseId = courses.find(c => c.title === selectedCourse)?._id;
        if (courseId) {
          fetchMaterials(courseId);
        }
      }
    }
  }, [courses, selectedCourse, fetchMaterials, fetchAllMaterials]);

  const courseNames = ["All", ...courses.map(c => c.title)];

   
  const filteredMaterials = searchQuery.trim()
    ? materials.filter(
        (material) =>
          material.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          material.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : materials;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      { }
      <View style={styles.header}>
        <Text style={styles.title}>Courses</Text>

        { }
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#757575" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search materials..."
            placeholderTextColor="#9E9E9E"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color="#757575" />
            </TouchableOpacity>
          )}
        </View>

        { }
        {coursesLoading ? (
          <ActivityIndicator size="small" color={COLORS.primary} style={{ marginVertical: 10 }} />
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.courseTabs}
          >
            {courseNames.map((course) => (
              <TouchableOpacity
                key={course}
                style={[
                  styles.courseTab,
                  selectedCourse === course && styles.courseTabActive,
                ]}
                onPress={() => setSelectedCourse(course)}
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

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        { }
        <View style={styles.materialsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Materials</Text>
            <Text style={styles.materialCount}>
              {filteredMaterials.length} items
            </Text>
          </View>

          {materialsLoading ? (
            <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
          ) : filteredMaterials.length === 0 ? (
            <View style={{ padding: 20, alignItems: 'center' }}>
              <Ionicons name="search-outline" size={64} color={COLORS.gray400} />
              <Text style={{ fontSize: FONT_SIZES.lg, fontFamily: FONTS.bold, color: COLORS.black, marginTop: 16, marginBottom: 8 }}>
                No materials found
              </Text>
              <Text style={{ fontSize: FONT_SIZES.md, color: COLORS.gray500 }}>
                {searchQuery.trim() ? "Try searching with different keywords" : "No materials available for this course"}
              </Text>
            </View>
          ) : (
            filteredMaterials.map((material) => (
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
            ))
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
  },
  header: {
    backgroundColor: COLORS.white,
    paddingTop: SIZES.headerHeight,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: FONT_SIZES.hero,
    fontFamily: FONTS.bold,
    color: COLORS.black,
    marginBottom: SPACING.lg,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.gray50,
    borderRadius: 25,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 12,
    marginBottom: SPACING.md,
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
  courseTabs: {
    marginHorizontal: -SPACING.xl,
    paddingHorizontal: SPACING.xl,
  },
  courseTab: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    marginRight: SPACING.md,
    borderRadius: SIZES.radiusLg,
    backgroundColor: COLORS.gray50,
  },
  courseTabActive: {
    backgroundColor: COLORS.primary,
  },
  courseTabText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.gray500,
  },
  courseTabTextActive: {
    color: COLORS.white,
    fontFamily: FONTS.semiBold,
  },
  content: {
    flex: 1,
  },
  materialsSection: {
    padding: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontFamily: FONTS.bold,
    color: COLORS.black,
  },
  materialCount: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.gray500,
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
