<script setup>
import { reactive, ref } from 'vue';
import FormInput from './FormInput.vue';
import { useCoursesStore } from '@/stores/courses';
import { useNotificationsStore } from '@/stores/notifications';
import { validateCourse } from '@/utils/validators';

const coursesStore = useCoursesStore();
const notifications = useNotificationsStore();

const form = reactive({ courseId: '', courseName: '' });
const errors = ref({});
const serverError = ref('');
const saving = ref(false);

async function submitForm() {
  serverError.value = '';
  errors.value = validateCourse(form);
  if (Object.keys(errors.value).length > 0) return;

  saving.value = true;
  try {
    const course = await coursesStore.addCourse({ ...form });
    notifications.success(`Added ${course.courseId} - ${course.courseName}.`);
    Object.assign(form, { courseId: '', courseName: '' });
  } catch (err) {
    errors.value = err.details || {};
    serverError.value = err.message;
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <section class="card">
    <h2 class="card-title">Add a course</h2>
    <p class="card-subtitle">All fields are required.</p>

    <form class="form" novalidate @submit.prevent="submitForm">
      <p v-if="serverError" class="alert alert-error" role="alert">{{ serverError }}</p>

      <FormInput
        id="course-id"
        v-model="form.courseId"
        label="Course ID"
        placeholder="CIS 3339"
        :error="errors.courseId"
      />
      <FormInput
        id="course-name"
        v-model="form.courseName"
        label="Course name"
        placeholder="Enterprise Applications Development"
        :error="errors.courseName"
      />

      <button type="submit" class="btn btn-primary" :disabled="saving">
        {{ saving ? 'Saving...' : 'Add course' }}
      </button>
    </form>
  </section>
</template>
