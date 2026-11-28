<script setup>
import { ref, watch } from 'vue';
import { useStudentsStore } from '@/stores/students';

// Shows one student's information and the courses they are enrolled in
const props = defineProps({
  studentId: { type: String, required: true },
});

defineEmits(['close']);

const studentsStore = useStudentsStore();
const student = ref(null);
const loading = ref(false);
const error = ref('');

async function loadStudent() {
  loading.value = true;
  error.value = '';
  try {
    student.value = await studentsStore.getStudent(props.studentId);
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

// Load again whenever a different student is selected
watch(() => props.studentId, loadStudent, { immediate: true });
</script>

<template>
  <section class="card details">
    <div class="card-header">
      <h2 class="card-title">Student details</h2>
      <button type="button" class="btn btn-secondary btn-sm" @click="$emit('close')">Close</button>
    </div>

    <p v-if="loading" class="status-text">Loading student...</p>
    <p v-else-if="error" class="alert alert-error" role="alert">{{ error }}</p>

    <div v-else-if="student">
      <table class="info-table">
        <tbody>
          <tr><th scope="row">Name</th><td>{{ student.name }}</td></tr>
          <tr><th scope="row">Student ID</th><td>{{ student.studentId }}</td></tr>
          <tr><th scope="row">Phone</th><td>{{ student.phone }}</td></tr>
          <tr><th scope="row">ZIP code</th><td>{{ student.zip }}</td></tr>
        </tbody>
      </table>

      <h3 class="sub-title">Enrolled courses</h3>
      <ul v-if="student.courses.length">
        <li v-for="course in student.courses" :key="course._id">{{ course.courseId }} - {{ course.courseName }}</li>
      </ul>
      <p v-else class="status-text">Not enrolled in any courses yet.</p>
    </div>
  </section>
</template>

<style scoped>
.details {
  border-top: 4px solid var(--red);
}

.info-table {
  border-collapse: collapse;
  width: 100%;
}

.info-table th,
.info-table td {
  text-align: left;
  padding: 0.4rem 0.5rem;
  border-bottom: 1px solid var(--line);
}

.info-table th {
  width: 35%;
  color: var(--ink-3);
  font-weight: 600;
}

.sub-title {
  font-size: 1rem;
  margin: 1.25rem 0 0.5rem;
}
</style>
