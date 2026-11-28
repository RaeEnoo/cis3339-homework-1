<script setup>
import { onMounted } from 'vue';
import { useStudentsStore } from '@/stores/students';
import { useCoursesStore } from '@/stores/courses';

const studentsStore = useStudentsStore();
const coursesStore = useCoursesStore();

onMounted(() => {
  studentsStore.loadStudents();
  coursesStore.loadCourses();
});
</script>

<template>
  <h1 class="page-title">Dashboard</h1>
  <p class="page-subtitle">Manage students, courses, and enrollments.</p>

  <p v-if="studentsStore.error || coursesStore.error" class="alert alert-error" role="alert">
    {{ studentsStore.error || coursesStore.error }}
  </p>

  <div class="stats">
    <RouterLink to="/students" class="card stat">
      <span class="stat-label">Students</span>
      <span class="stat-value">{{ studentsStore.count }}</span>
    </RouterLink>
    <RouterLink to="/courses" class="card stat">
      <span class="stat-label">Courses</span>
      <span class="stat-value">{{ coursesStore.count }}</span>
    </RouterLink>
    <RouterLink to="/enrollments" class="card stat">
      <span class="stat-label">Enrollments</span>
      <span class="stat-value">{{ coursesStore.enrollmentTotal }}</span>
    </RouterLink>
  </div>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat {
  display: grid;
  gap: 0.25rem;
  color: var(--ink);
  text-decoration: none;
  border-top: 4px solid var(--red);
}

.stat:hover {
  border-color: var(--red);
}

.stat-label {
  font-weight: 700;
  color: var(--ink-3);
}

.stat-value {
  font-size: 2.2rem;
  font-weight: 800;
}

@media (max-width: 600px) {
  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
