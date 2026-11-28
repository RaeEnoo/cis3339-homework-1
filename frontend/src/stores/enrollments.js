import { defineStore } from 'pinia';
import { ref } from 'vue';
import { api } from '@/api';
import { useCoursesStore } from './courses';

// The roster (list of enrolled students) for the course selected on the Enrollments page
export const useEnrollmentsStore = defineStore('enrollments', () => {
  const selectedCourseId = ref('');
  const roster = ref([]);
  const loading = ref(false);
  const error = ref('');

  async function loadRoster(courseId) {
    selectedCourseId.value = courseId;
    roster.value = [];
    error.value = '';
    if (!courseId) return;

    loading.value = true;
    try {
      roster.value = await api.get('/enrollments?courseId=' + encodeURIComponent(courseId));
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function enroll(studentId, courseId) {
    const result = await api.post('/enrollments', { studentId, courseId });
    await useCoursesStore().loadCourses(); // updates the enrollment counts
    return result;
  }

  async function unenroll(enrollment) {
    await api.delete('/enrollments/' + enrollment._id);
    roster.value = roster.value.filter((e) => e._id !== enrollment._id);
    await useCoursesStore().loadCourses();
  }

  // Called after a student or course is deleted (the server already removed their enrollments)
  function removeStudent(studentId) {
    roster.value = roster.value.filter((e) => e.student.studentId !== studentId);
  }

  function removeCourse(courseId) {
    if (selectedCourseId.value === courseId) {
      selectedCourseId.value = '';
      roster.value = [];
    }
  }

  return { selectedCourseId, roster, loading, error, loadRoster, enroll, unenroll, removeStudent, removeCourse };
});
