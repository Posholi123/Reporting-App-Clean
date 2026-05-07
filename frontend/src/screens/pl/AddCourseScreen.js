import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../styles/theme';
import { fetchCourses, createCourse } from '../../services/api';

export default function AddCourseScreen() {
  const [courses, setCourses] = useState([]);
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseCode, setNewCourseCode] = useState('');
  const [newClassName, setNewClassName] = useState('');

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (error) {
      console.error('Error fetching courses:', error);
      Alert.alert('Error', 'Failed to load courses');
    }
  };

  const addCourse = async () => {
    if (!newCourseName || !newCourseCode || !newClassName) {
      Alert.alert('Error', 'Please enter course name, code, and class name');
      return;
    }
    try {
      await createCourse({
        name: newCourseName,
        code: newCourseCode,
        className: newClassName,
      });
      Alert.alert('Success', 'Course added');
      setNewCourseName('');
      setNewCourseCode('');
      setNewClassName('');
      loadCourses(); // refresh list
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add New Course</Text>
      <TextInput
        style={styles.input}
        placeholder="Course Name (e.g., Mobile Dev)"
        placeholderTextColor="#8E9AAF"
        value={newCourseName}
        onChangeText={setNewCourseName}
      />
      <TextInput
        style={styles.input}
        placeholder="Course Code (e.g., CS301)"
        placeholderTextColor="#8E9AAF"
        value={newCourseCode}
        onChangeText={setNewCourseCode}
      />
      <TextInput
        style={styles.input}
        placeholder="Class Name (e.g., BSCSMY3)"
        placeholderTextColor="#8E9AAF"
        value={newClassName}
        onChangeText={setNewClassName}
      />
      <TouchableOpacity style={styles.actionButton} onPress={addCourse}>
        <Text style={styles.whiteButtonText}> Add Course</Text>
      </TouchableOpacity>

      <Text style={styles.subtitle}>All Courses</Text>
      {courses.map(course => (
        <View key={course.id} style={styles.card}>
          <Text style={styles.courseTitle}>{course.name} ({course.code})</Text>
          <Text style={styles.whiteText}>Class: {course.className || 'Not specified'}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: 20,
    marginBottom: 10,
  },
  input: {
    backgroundColor: colors.header,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    color: '#FFFFFF',
  },
  actionButton: {
    backgroundColor: colors.buttonBg,
    paddingVertical: 10,
    borderRadius: 25,
    marginVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  whiteButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    backgroundColor: colors.header,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 5,
  },
  whiteText: {
    color: '#FFFFFF',
    marginBottom: 3,
  },
});