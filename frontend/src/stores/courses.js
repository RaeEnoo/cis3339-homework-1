import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { api } from '@/api';
import { useEnrollmentsStore } from './enrollments';

// Course data shared by the Courses page, the Enrollments page, and the Dashboard
export const useCoursesStore = defineStore('courses', () => {
  const courses = ref([]);
  const loading = ref(false);
  const error = ref('');

  const count = computed(() => courses.value.length);
  const enrollmentTotal = computed(() => courses.value.reduce((sum, c) => sum + c.enrollmentCount, 0));

  // Options for the course dropdowns on the Enrollments page
  const courseOptions = computed(() =>
    courses.value.map((c) => ({ value: c.courseId, label: `${c.courseId} - ${c.courseName}` }))
  );

  async function loadCourses() {
    loading.value = true;
    error.value = '';
    try {
      courses.value = await api.get('/courses');
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function addCourse(course) {
    const newCourse = await api.post('/courses', course);
    courses.value.push(newCourse);
    courses.value.sort((a, b) => a.courseId.localeCompare(b.courseId));
    return newCourse;
  }

  async function deleteCourse(courseId) {
    const result = await api.delete('/courses/' + encodeURIComponent(courseId));
    courses.value = courses.value.filter((c) => c.courseId !== courseId);
    useEnrollmentsStore().removeCourse(courseId);
    return result;
  }

  return {
    courses,
    loading,
    error,
    count,
    enrollmentTotal,
    courseOptions,
    loadCourses,
    addCourse,
    deleteCourse,
  };
});
