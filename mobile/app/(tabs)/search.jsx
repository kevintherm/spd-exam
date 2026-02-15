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
import { COLORS, FONTS, FONT_SIZES, SIZES, SPACING } from "../../constants";
import { useCourseStore } from "../../lib/stores/courseStore";
import { useMaterialStore } from "../../lib/stores/materialStore";

export default function Search() {
  const params = useLocalSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourseFilter, setSelectedCourseFilter] = useState(params.selectedCourse || "All");
  const { courses, fetchCourses, isLoading: coursesLoading } = useCourseStore();
  const { materials, fetchMaterials, isLoading: materialsLoading } = useMaterialStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  useEffect(() => {
    if (params.selectedCourse) {
      setSelectedCourseFilter(params.selectedCourse);
    }
  }, [params.selectedCourse]);

  useEffect(() => {
    if (courses.length > 0) {
      const courseId = selectedCourseFilter === "All" ? courses[0]?._id : 
        courses.find(c => c.title === selectedCourseFilter)?._id;
      if (courseId) {
        fetchMaterials(courseId);
      }
    }
  }, [courses, selectedCourseFilter, fetchMaterials]);

  const recentSearches = ["Physics", "Chemistry", "Mathematics", "Biology"];
  const popularTopics = [
    "Quantum Physics",
    "Organic Chemistry",
    "Calculus",
    "Cell Biology",
    "Thermodynamics",
    "Algebra",
  ];

   
  const filteredByCourse = selectedCourseFilter === "All" ? materials : materials;
  
   
  const filteredMaterials = searchQuery.trim()
    ? filteredByCourse.filter(
        (material) =>
          material.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          material.instructor?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          material.author?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : filteredByCourse;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      { }
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        
        { }
        {coursesLoading ? (
          <ActivityIndicator size="small" color={COLORS.primary} style={{ marginVertical: 10 }} />
        ) : courses.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.courseFilterContainer}
          >
            <TouchableOpacity
              style={[
                styles.courseFilterChip,
                selectedCourseFilter === "All" && styles.courseFilterChipActive,
              ]}
              onPress={() => setSelectedCourseFilter("All")}
            >
              <Text
                style={[
                  styles.courseFilterText,
                  selectedCourseFilter === "All" && styles.courseFilterTextActive,
                ]}
              >
                All
              </Text>
            </TouchableOpacity>
            {courses.map((course) => (
              <TouchableOpacity
                key={course._id}
                style={[
                  styles.courseFilterChip,
                  selectedCourseFilter === course.title && styles.courseFilterChipActive,
                ]}
                onPress={() => setSelectedCourseFilter(course.title)}
              >
                <Text
                  style={[
                    styles.courseFilterText,
                    selectedCourseFilter === course.title && styles.courseFilterTextActive,
                  ]}
                >
                  {course.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
        
        { }
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#757575" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search courses, materials..."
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
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        { }
        {materialsLoading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} />
        ) : (
          <>
            { }
            {filteredMaterials.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                  {searchQuery.trim() ? `Search Results (${filteredMaterials.length})` : `Materials (${filteredMaterials.length})`}
                </Text>
                {filteredMaterials.map((material) => (
                  <TouchableOpacity
                    key={material.id || material._id}
                    style={styles.materialCard}
                    onPress={() =>
                      router.push({
                        pathname: material.type === "Video" ? "/video-viewer" : "/web-viewer",
                        params: { 
                          materialId: material.id || material._id, 
                          title: material.title,
                          courseId: material.courseId,
                        },
                      })
                    }
                  >
                    <View style={styles.materialInfo}>
                      <View style={styles.materialHeader}>
                        <Text style={styles.materialTitle} numberOfLines={2}>
                          {material.title}
                        </Text>
                        <View style={styles.typeBadge}>
                          <Text style={styles.typeBadgeText}>{material.type}</Text>
                        </View>
                      </View>
                      <Text style={styles.materialInstructor}>
                        {material.description || "No description"}
                      </Text>
                      <Text style={styles.materialCourse}>
                        {courses.find(c => c._id === material.courseId)?.title || "Course"}
                      </Text>
                      <View style={styles.materialMeta}>
                        <Text style={styles.metaText}>
                          {material.views || 0} views • {material.createdAt ? new Date(material.createdAt).toLocaleDateString() : "Recently"}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </>
        )}

        { }
        {!materialsLoading && filteredMaterials.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={64} color={COLORS.gray400} />
            <Text style={styles.emptyStateTitle}>No materials found</Text>
            <Text style={styles.emptyStateText}>
              {searchQuery.trim() ? "Try searching with different keywords" : "No materials available for this course"}
            </Text>
          </View>
        )}

        { }
        {!searchQuery.trim() && (
          <>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
              </View>
              {recentSearches.map((search, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.searchItem}
                  onPress={() => setSearchQuery(search)}
                >
                  <Ionicons name="time-outline" size={20} color="#757575" />
                  <Text style={styles.searchText}>{search}</Text>
                  <Ionicons name="arrow-forward" size={20} color="#9E9E9E" />
                </TouchableOpacity>
              ))}
            </View>

            { }
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Popular Topics</Text>
              <View style={styles.topicsContainer}>
                {popularTopics.map((topic, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.topicChip}
                    onPress={() => setSearchQuery(topic)}
                  >
                    <Text style={styles.topicText}>{topic}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </>
        )}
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
    borderRadius: SIZES.radiusSm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },  courseFilterContainer: {
    marginBottom: SPACING.md,
  },
  courseFilterChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: SIZES.radiusSm,
    marginRight: SPACING.sm,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  courseFilterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  courseFilterText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.gray600,
  },
  courseFilterTextActive: {
    color: COLORS.white,
  },  content: {
    flex: 1,
  },
  section: {
    marginTop: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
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
    marginBottom: SPACING.lg,
  },
  clearAll: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    fontFamily: FONTS.medium,
  },
  searchItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: SIZES.radiusSm,
    marginBottom: SPACING.sm,
    gap: SPACING.md,
  },
  searchText: {
    flex: 1,
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },
  topicsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.md,
  },
  topicChip: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.xl,
    paddingVertical: 10,
    borderRadius: SIZES.radiusLg,
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  topicText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },
  materialCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusSm,
    marginBottom: SPACING.md,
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
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 4,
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
  materialMeta: {
    marginTop: 2,
  },
  metaText: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.light,
    color: COLORS.gray400,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xxxl * 2,
  },
  emptyStateTitle: {
    fontSize: FONT_SIZES.xl,
    fontFamily: FONTS.bold,
    color: COLORS.black,
    marginTop: SPACING.lg,
    marginBottom: SPACING.xs,
  },
  emptyStateText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.gray500,
    textAlign: "center",
  },
});
