import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  useWindowDimensions,
  Alert,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// import * as DocumentPicker from 'expo-document-picker';

interface TaskItem {
  id: string;
  title: string;
  description: string;
  type: 'upload' | 'action';
  completed: boolean;
  fileName?: string;
}

export default function OnboardingTasksScreen() {
  const { width } = useWindowDimensions();
  const scale = (size: number) => (width / 375) * size;
  const isTablet = width >= 600;

  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: '1',
      title: 'Upload Real Estate License',
      description: 'PDF or PNG copy of your active state broker or agent license.',
      type: 'upload',
      completed: false,
    },
    {
      id: '2',
      title: 'Brokerage & Identification',
      description: 'Upload government-issued ID for identity verification.',
      type: 'upload',
      completed: false,
    },
    {
      id: '3',
      title: 'Configure AI Studio Preferences',
      description: 'Set default tone, listing automated channels, and target markets.',
      type: 'action',
      completed: false,
    },
  ]);

  // Calculate Progress Percentage
  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  // File Upload Handler
//   const handleFileUpload = async (taskId: string) => {
//     try {
//       const result = await DocumentPicker.getDocumentAsync({
//         type: ['application/pdf', 'image/*'],
//       });

//       if (!result.canceled && result.assets && result.assets.length > 0) {
//         const pickedFile = result.assets[0];
//         setTasks((prev) =>
//           prev.map((t) =>
//             t.id === taskId
//               ? { ...t, completed: true, fileName: pickedFile.name }
//               : t
//           )
//         );
//       }
//     } catch (error) {
//       Alert.alert('Upload Error', 'Failed to select document. Please try again.');
//     }
//   };

  // Toggle Action Task Handler
  const handleToggleAction = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0D17" />

      <ScrollView
        contentContainerStyle={[
          styles.container,
          {
            paddingHorizontal: scale(20),
            maxWidth: isTablet ? 560 : '100%',
            alignSelf: isTablet ? 'center' : 'stretch',
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={[styles.title, { fontSize: scale(22) }]}>Agent Onboarding</Text>
          <Text style={[styles.subtitle, { fontSize: scale(13) }]}>
            Complete your profile setup to unlock AI Studio automation tools.
          </Text>
        </View>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={[styles.progressTitle, { fontSize: scale(13) }]}>Setup Progress</Text>
            <Text style={[styles.progressBadgeText, { fontSize: scale(13) }]}>
              {completedCount}/{tasks.length} Completed
            </Text>
          </View>

          {/* Progress Bar Container */}
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>
        </View>

        {/* AI Assistant Banner */}
        <View style={styles.aiBanner}>
          <View style={styles.aiIconBadge}>
            <MaterialCommunityIcons name="robot-happy-outline" size={scale(20)} color="#FFFFFF" />
          </View>
          <View style={styles.aiTextContainer}>
            <Text style={[styles.aiTitle, { fontSize: scale(13) }]}>Onboarding AI Companion</Text>
            <Text style={[styles.aiSubtitle, { fontSize: scale(11) }]}>
              Need help verifying license requirements? Tap to ask your assistant.
            </Text>
          </View>
        </View>

        {/* Task List Section */}
        <Text style={[styles.sectionTitle, { fontSize: scale(14) }]}>Required Verification Tasks</Text>

        <View style={styles.taskList}>
          {tasks.map((task) => (
            <View key={task.id} style={styles.taskCard}>
              <View style={styles.taskHeader}>
                <View style={styles.taskTitleRow}>
                  <Ionicons
                    name={task.completed ? 'checkmark-circle' : 'ellipse-outline'}
                    size={scale(20)}
                    color={task.completed ? '#10B981' : '#6B7280'}
                  />
                  <Text style={[styles.taskTitle, { fontSize: scale(14) }]}>{task.title}</Text>
                </View>
              </View>

              <Text style={[styles.taskDescription, { fontSize: scale(12) }]}>
                {task.description}
              </Text>

              {/* Upload Button */}
              {task.type === 'upload' && (
                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    task.completed && styles.actionButtonCompleted,
                  ]}
                //   onPress={() => handleFileUpload(task.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={task.completed ? 'document-text-outline' : 'cloud-upload-outline'}
                    size={scale(16)}
                    color="#FFFFFF"
                  />
                  <Text style={[styles.actionButtonText, { fontSize: scale(12) }]}>
                    {task.completed ? `Uploaded: ${task.fileName || 'Document'}` : 'Upload File'}
                  </Text>
                </TouchableOpacity>
              )}

              {/* Action Button */}
              {task.type === 'action' && (
                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    task.completed && styles.actionButtonCompleted,
                  ]}
                  onPress={() => handleToggleAction(task.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={task.completed ? 'checkmark' : 'options-outline'}
                    size={scale(16)}
                    color="#FFFFFF"
                  />
                  <Text style={[styles.actionButtonText, { fontSize: scale(12) }]}>
                    {task.completed ? 'Preferences Configured' : 'Configure Preferences'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>

        {/* Submit / Finish Button */}
        <TouchableOpacity
          style={[
            styles.submitButton,
            completedCount < tasks.length && styles.disabledSubmit,
          ]}
          disabled={completedCount < tasks.length}
          onPress={() => Alert.alert('Success', 'Onboarding completed! Welcome to RealtyAI Studio.')}
          activeOpacity={0.8}
        >
          <Text style={[styles.submitButtonText, { fontSize: scale(14) }]}>
            Complete Onboarding
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B0D17',
  },
  container: {
    paddingVertical: 24,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: '#9CA3AF',
    marginTop: 6,
    lineHeight: 18,
  },
  progressCard: {
    backgroundColor: '#131629',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#232742',
    marginBottom: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressTitle: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  progressBadgeText: {
    color: '#6366F1',
    fontWeight: '700',
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: '#1E233A',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6366F1',
    borderRadius: 4,
  },
  aiBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1B4B',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#312E81',
    marginBottom: 24,
    gap: 12,
  },
  aiIconBadge: {
    backgroundColor: '#6366F1',
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiTextContainer: {
    flex: 1,
  },
  aiTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  aiSubtitle: {
    color: '#A5B4FC',
    marginTop: 2,
    lineHeight: 16,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 12,
  },
  taskList: {
    gap: 12,
    marginBottom: 28,
  },
  taskCard: {
    backgroundColor: '#131629',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#232742',
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  taskTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  taskTitle: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  taskDescription: {
    color: '#9CA3AF',
    lineHeight: 18,
    marginBottom: 12,
    paddingLeft: 28,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6366F1',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    gap: 8,
    alignSelf: 'flex-start',
    marginLeft: 28,
  },
  actionButtonCompleted: {
    backgroundColor: '#059669',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#6366F1',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  disabledSubmit: {
    backgroundColor: '#232742',
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});