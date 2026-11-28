<script setup>
import { ref } from 'vue';
import FormSelect from './FormSelect.vue';
import { useStudentsStore } from '@/stores/students';
import { useCoursesStore } from '@/stores/courses';
import { useEnrollmentsStore } from '@/stores/enrollments';
import { useNotificationsStore } from '@/stores/notifications';

const emit = defineEmits(['enrolled']);

const studentsStore = useStudentsStore();
const coursesStore = useCoursesStore();
const enrollmentsStore = useEnrollmentsStore();
const notifications = useNotificationsStore();

const studentId = ref('');
const courseId = ref('');
const errors = ref({});
const serverError = ref('');
const saving = ref(false);

async function submitForm() {
  serverError.value = '';
  errors.value = {};
  if (!studentId.value) errors.value.studentId = 'Please select a student.';
  if (!courseId.value) errors.value.courseId = 'Please select a course.';
  if (Object.keys(errors.value).length > 0) return;

  saving.value = true;
  try {
    const result = await enrollmentsStore.enroll(studentId.value, courseId.value);
    notifications.success(result.message);
    emit('enrolled', courseId.value);
    studentId.value = '';
  } catch (err) {
    // e.g. "John is already enrolled in CIS 3339."
    serverError.value = err.message;
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <section class="card">
    <h2 class="card-title">Enroll a student</h2>
    <p class="card-subtitle">Pick an existing student and course.</p>

    <form class="form" novalidate @submit.prevent="submitForm">
      <p v-if="serverError" class="alert alert-error" role="alert">{{ serverError }}</p>

      <FormSelect
        id="enroll-student"
        v-model="studentId"
        label="Student"
        placeholder="Select a student..."
        :options="studentsStore.studentOptions"
        :error="errors.studentId"
      />
      <FormSelect
        id="enroll-course"
        v-model="courseId"
        label="Course"
        placeholder="Select a course..."
        :options="coursesStore.courseOptions"
        :error="errors.courseId"
      />

      <button type="submit" class="btn btn-primary" :disabled="saving">
        {{ saving ? 'Enrolling...' : 'Enroll student' }}
      </button>
    </form>
  </section>
</template>
