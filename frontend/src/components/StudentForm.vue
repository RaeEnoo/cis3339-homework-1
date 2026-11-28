<script setup>
import { reactive, ref } from 'vue';
import FormInput from './FormInput.vue';
import { useStudentsStore } from '@/stores/students';
import { useNotificationsStore } from '@/stores/notifications';
import { validateStudent } from '@/utils/validators';

const studentsStore = useStudentsStore();
const notifications = useNotificationsStore();

const form = reactive({ name: '', studentId: '', phone: '', zip: '' });
const errors = ref({});
const serverError = ref('');
const saving = ref(false);

async function submitForm() {
  serverError.value = '';
  errors.value = validateStudent(form);
  if (Object.keys(errors.value).length > 0) return;

  saving.value = true;
  try {
    const student = await studentsStore.addStudent({ ...form });
    notifications.success(`Added ${student.name} (${student.studentId}).`);
    Object.assign(form, { name: '', studentId: '', phone: '', zip: '' });
  } catch (err) {
    // e.g. duplicate student ID -> show it under the Student ID box
    errors.value = err.details || {};
    serverError.value = err.message;
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <section class="card">
    <h2 class="card-title">Add a student</h2>
    <p class="card-subtitle">All fields are required.</p>

    <form class="form" novalidate @submit.prevent="submitForm">
      <p v-if="serverError" class="alert alert-error" role="alert">{{ serverError }}</p>

      <FormInput id="student-name" v-model="form.name" label="Name" placeholder="John" :error="errors.name" />
      <FormInput
        id="student-id"
        v-model="form.studentId"
        label="Student ID"
        placeholder="1001"
        :error="errors.studentId"
      />
      <div class="form-row">
        <FormInput
          id="student-phone"
          v-model="form.phone"
          label="Phone"
          type="tel"
          placeholder="555-1234"
          :error="errors.phone"
        />
        <FormInput
          id="student-zip"
          v-model="form.zip"
          label="ZIP code"
          placeholder="77001"
          maxlength="5"
          :error="errors.zip"
        />
      </div>

      <button type="submit" class="btn btn-primary" :disabled="saving">
        {{ saving ? 'Saving...' : 'Add student' }}
      </button>
    </form>
  </section>
</template>
