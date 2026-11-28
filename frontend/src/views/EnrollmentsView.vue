<script setup>
import { computed, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import EnrollmentForm from '@/components/EnrollmentForm.vue';
import CourseRoster from '@/components/CourseRoster.vue';
import { useStudentsStore } from '@/stores/students';
import { useCoursesStore } from '@/stores/courses';
import { useEnrollmentsStore } from '@/stores/enrollments';

const route = useRoute();
const router = useRouter();
const studentsStore = useStudentsStore();
const coursesStore = useCoursesStore();
const enrollmentsStore = useEnrollmentsStore();

// The selected roster course is kept in the URL (?course=CIS 3339)
// so the "View roster" links work and refreshing the page keeps it selected.
const rosterCourse = computed(() => route.query.course || '');

function selectCourse(courseId) {
  router.replace({ query: { course: courseId } });
}

// The dropdowns are filled with data from the backend
onMounted(() => {
  studentsStore.loadStudents();
  coursesStore.loadCourses();
});

watch(rosterCourse, (courseId) => enrollmentsStore.loadRoster(courseId), { immediate: true });

// After enrolling, show the roster for that course
function afterEnroll(courseId) {
  if (rosterCourse.value === courseId) enrollmentsStore.loadRoster(courseId);
  else selectCourse(courseId);
}

const missingData = computed(
  () => !studentsStore.loading && !coursesStore.loading && (studentsStore.count === 0 || coursesStore.count === 0)
);
</script>

<template>
  <h1 class="page-title">Enrollments</h1>
  <p class="page-subtitle">Enroll students in courses and view each course's roster.</p>

  <p v-if="studentsStore.error || coursesStore.error" class="alert alert-error" role="alert">
    {{ studentsStore.error || coursesStore.error }}
  </p>

  <p v-if="missingData" class="alert alert-info">
    You need at least one student and one course before you can enroll anyone.
    <RouterLink to="/students">Add a student</RouterLink> or <RouterLink to="/courses">add a course</RouterLink>.
  </p>

  <div class="layout-2col">
    <EnrollmentForm @enrolled="afterEnroll" />
    <CourseRoster :course-id="rosterCourse" @select-course="selectCourse" />
  </div>
</template>
