import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { api } from '@/api';
import { useCoursesStore } from './courses';
import { useEnrollmentsStore } from './enrollments';

// Student data shared by the Students page, the Enrollments page, and the Dashboard
export const useStudentsStore = defineStore('students', () => {
  const students = ref([]);
  const loading = ref(false);
  const error = ref('');

  const count = computed(() => students.value.length);

  // Options for the student dropdown on the Enrollments page
  const studentOptions = computed(() =>
    students.value.map((s) => ({ value: s.studentId, label: `${s.name} (${s.studentId})` }))
  );

  async function loadStudents() {
    loading.value = true;
    error.value = '';
    try {
      students.value = await api.get('/students');
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  // Search by name or student ID (does not change the full list above)
  function searchStudents(term) {
    return api.get('/students?search=' + encodeURIComponent(term));
  }

  function getStudent(studentId) {
    return api.get('/students/' + encodeURIComponent(studentId));
  }

  async function addStudent(student) {
    const newStudent = await api.post('/students', student);
    students.value.push(newStudent);
    students.value.sort((a, b) => a.name.localeCompare(b.name));
    return newStudent;
  }

  async function deleteStudent(studentId) {
    const result = await api.delete('/students/' + encodeURIComponent(studentId));
    students.value = students.value.filter((s) => s.studentId !== studentId);

    // The server also deleted this student's enrollments, so refresh what depends on them
    useEnrollmentsStore().removeStudent(studentId);
    useCoursesStore().loadCourses();
    return result;
  }

  return {
    students,
    loading,
    error,
    count,
    studentOptions,
    loadStudents,
    searchStudents,
    getStudent,
    addStudent,
    deleteStudent,
  };
});
