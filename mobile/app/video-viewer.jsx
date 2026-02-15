import { COLORS, FONTS, SPACING } from "@/constants";
import { useAuthStore } from "@/lib/stores/authStore";
import { useMaterialStore } from "@/lib/stores/materialStore";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { VideoView, useVideoPlayer } from "expo-video";
import React, { useEffect, useMemo } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VideoViewer() {
    const params = useLocalSearchParams();
    const { title, materialId, courseId } = params;
     
    const videoUrl = params.url || params.videoId || params.videoUrl;
    
     
    const player = useVideoPlayer(videoUrl ? { uri: videoUrl } : null, (player) => {
        player.loop = false;
    });
    
     
    const { user, isAuthenticated } = useAuthStore();
    const { materials, fetchMaterials } = useMaterialStore();
    
     
    useEffect(() => {
        if (!isAuthenticated) {
            router.replace("/login");
        }
    }, [isAuthenticated]);

     
    useEffect(() => {
        if (courseId) {
            fetchMaterials(courseId);
        }
    }, [courseId]);

    const nextMaterials = useMemo(() => {
        return materials.filter(m => m.id !== materialId).slice(0, 5);
    }, [materials, materialId]);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.container}>
                <StatusBar style="dark" />

                    { }
                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.headerBackButton}
                            onPress={() => router.back()}
                        >
                            <Ionicons name="arrow-back" size={24} color={COLORS.black} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Video</Text>
                        <View style={{ width: 24 }} />
                    </View>

                    { }
                    <View style={styles.videoSection}>
                    
                    {videoUrl ? (
                        <VideoView
                            style={styles.video}
                            player={player}
                            fullscreenOptions={{}}
                            allowsPictureInPicture
                        />
                    ) : (
                        <View style={styles.videoPlaceholder}>
                            <Ionicons name="videocam-outline" size={64} color={COLORS.gray400} />
                            <Text style={styles.placeholderText}>No video URL provided</Text>
                        </View>
                    )}
                </View>

                { }
                <ScrollView
                    style={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.contentPadding}>
                        { }
                        <Text style={styles.videoTitle}>Physics #1: Introduction</Text>

                        { }
                        <View style={styles.instructorSection}>
                            <View style={styles.instructorAvatar} />
                            <View style={styles.instructorInfo}>
                                <Text style={styles.instructorName}>Prof. Fikri Fisika</Text>
                                <Text style={styles.instructorMeta}>
                                    729x views • 23 hours ago
                                </Text>
                            </View>
                        </View>

                        { }
                        <View style={styles.descriptionSection}>
                            <Text style={styles.sectionTitle}>Description</Text>
                            <Text style={styles.description}>
                                Lorem Ipsum is simply dummy text of the printing and typesetting
                                industry. Lorem Ipsum has been the industry&apos;s...
                            </Text>
                        </View>



                        { }
                        <View style={styles.nextMaterialsSection}>
                            <View style={styles.nextMaterialsHeader}>
                                <Text style={styles.nextMaterialsTitle}>Next Materials</Text>
                            </View>
                            <View style={styles.materialsGrid}>
                                {nextMaterials.map((material) => (
                                    <TouchableOpacity
                                        key={material.id}
                                        style={styles.materialCard}
                                        onPress={() => {
                                            router.push({
                                                pathname: material.type === "Video" ? "/video-viewer" : "/web-viewer",
                                                params: {
                                                    materialId: material.id,
                                                    title: material.title,
                                                    courseId: material.courseId,
                                                    videoId: material.url || "",
                                                    pdfUrl: material.url || "",
                                                },
                                            });
                                        }}
                                    >
                                        <View style={styles.materialInfo}>
                                            <View style={styles.materialRow}>
                                                <View style={styles.materialAvatar} />
                                                <View style={styles.materialTextContainer}>
                                                    <Text style={styles.materialTitle}>
                                                        {material.title}
                                                    </Text>
                                                    <Text style={styles.materialInstructor}>
                                                        {material.description || "No description"}
                                                    </Text>
                                                    <Text style={styles.materialMeta}>
                                                        {material.views || 0} {material.type || "views"} •{" "}
                                                        {material.createdAt ? new Date(material.createdAt).toLocaleDateString() : "Recently"}
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </View>
                </ScrollView>
                

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray200,
    },
    headerBackButton: {
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: FONTS.semiBold,
        color: COLORS.black,
    },
    videoSection: {
        width: "100%",
        height: 275,
        position: "relative",
        backgroundColor: COLORS.black,
    },
    video: {
        width: "100%",
        height: "100%",
    },
    videoPlaceholder: {
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.gray100,
    },
    placeholderText: {
        marginTop: 16,
        fontSize: 16,
        fontFamily: FONTS.regular,
        color: COLORS.gray500,
    },
    videoBackground: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    videoGradient: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        top: 0,
    },
    backButton: {
        position: "absolute",
        top: 8,
        left: 10,
        width: 24,
        height: 24,
        justifyContent: "center",
        alignItems: "center",
    },
    playButton: {
        position: "absolute",
        top: "50%",
        left: "50%",
        marginTop: -32,
        marginLeft: -32,
        width: 64,
        height: 64,
        borderRadius: 40,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },
    controls: {
        position: "absolute",
        bottom: 16,
        left: 10,
        right: 10,
    },
    progressBarContainer: {
        position: "relative",
        height: 8,
        marginBottom: 10,
    },
    progressBar: {
        position: "absolute",
        left: 0,
        right: 0,
        height: 8,
        backgroundColor: COLORS.white,
        borderRadius: 16,
    },
    progressFilled: {
        position: "absolute",
        left: 0,
        width: 150,
        height: 8,
        backgroundColor: COLORS.primary,
        borderRadius: 16,
    },
    controlsBottom: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    timeText: {
        fontSize: 10,
        fontFamily: FONTS.light,
        color: "#eeeeee",
    },
    controlButtons: {
        flexDirection: "row",
        gap: 8,
    },
    controlIcon: {
        width: 18,
        height: 18,
        justifyContent: "center",
        alignItems: "center",
    },
    content: {
        flex: 1,
    },
    contentPadding: {
        padding: SPACING.lg,
        gap: 16,
    },
    videoTitle: {
        fontSize: 20,
        fontFamily: FONTS.semiBold,
        color: "#333333",
    },
    instructorSection: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    instructorAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.gray200,
    },
    instructorInfo: {
        flex: 1,
        paddingHorizontal: 3,
    },
    instructorName: {
        fontSize: 10,
        fontFamily: FONTS.regular,
        color: COLORS.black,
    },
    instructorMeta: {
        fontSize: 10,
        fontFamily: FONTS.light,
        color: "#7c7c7c",
    },
    descriptionSection: {
        gap: 10,
    },
    sectionTitle: {
        fontSize: 14,
        fontFamily: FONTS.semiBold,
        color: COLORS.black,
    },
    description: {
        fontSize: 12,
        fontFamily: FONTS.light,
        color: COLORS.black,
        lineHeight: 16.8,
    },

    nextMaterialsSection: {
        gap: 10,
    },
    nextMaterialsHeader: {
        paddingVertical: 6,
    },
    nextMaterialsTitle: {
        fontSize: 16,
        fontFamily: FONTS.semiBold,
        color: "#333333",
    },
    materialsGrid: {
        flexDirection: "column",
    },
    materialCard: {
        width: "100%",
        backgroundColor: COLORS.white,
        borderRadius: 20,
        overflow: "hidden",
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 2,
        marginBottom: 16,
        minHeight: 90,
    },
    materialInfo: {
        padding: SPACING.lg,
    },
    materialRow: {
        flexDirection: "row",
        gap: 8,
    },
    materialAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.gray200,
    },
    materialTextContainer: {
        flex: 1,
        paddingHorizontal: 4,
    },
    materialTitle: {
        fontSize: 15,
        fontFamily: FONTS.semiBold,
        color: COLORS.black,
        marginBottom: 4,
    },
    materialInstructor: {
        fontSize: 12,
        fontFamily: FONTS.regular,
        color: COLORS.gray500,
        marginBottom: 4,
    },
    materialMeta: {
        fontSize: 11,
        fontFamily: FONTS.light,
        color: "#7c7c7c",
    },

});
