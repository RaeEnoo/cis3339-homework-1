<script setup>
import { computed } from 'vue';
import FormSelect from './FormSelect.vue';
import { useCoursesStore } from '@/stores/courses';
import { useEnrollmentsStore } from '@/stores/enrollments';
import { useNotificationsStore } from '@/stores/notifications';

// Lists every student enrolled in the selected course
const props = defineProps({
  courseId: { type: String, default: '' },
});

const emit = defineEmits(['select-course']);

const coursesStore = useCoursesStore();
const enrollmentsStore = useEnrollmentsStore();
const notifications = useNotificationsStore();

const selectedCourse = computed(() => coursesStore.courses.find((c) => c.courseId === props.courseId));

async function unenroll(enrollment) {
  if (!confirm(`Remove ${enrollment.student.name} from ${enrollment.course.courseId}?`)) return;
  try {
    await enrollmentsStore.unenroll(enrollment);
    notifications.success(`Removed ${enrollment.student.name} from ${enrollment.course.courseId}.`);
  } catch (err) {
    notifications.error(err.message);
  }
}
</script>

<template>
  <section class="card">
    <h2 class="card-title">Course roster</h2>
    <p class="card-subtitle">Select a course to see the students enrolled in it.</p>

    <FormSelect
      id="roster-course"
      :model-value="courseId"
      label="Course"
      placeholder="Select a course..."
      :options="coursesStore.courseOptions"
      @update:model-value="emit('select-course', $event)"
    />

    <div class="roster">
      <p v-if="!courseId" class="status-text">No course selected.</p>
      <p v-else-if="enrollmentsStore.loading" class="status-text">Loading roster...</p>
      <p v-else-if="enrollmentsStore.error" class="alert alert-error" role="alert">{{ enrollmentsStore.error }}</p>
      <p v-else-if="enrollmentsStore.roster.length === 0" class="empty-text">
        No students are enrolled in {{ courseId }} yet.
      </p>

      <template v-else>
        <h3 class="roster-title">
          {{ selectedCourse?.courseId }} - {{ selectedCourse?.courseName }}
          ({{ enrollmentsStore.roster.length }} enrolled)
        </h3>
        <ul class="data-list">
          <li v-for="enrollment in enrollmentsStore.roster" :key="enrollment._id" class="data-item">
            <div class="data-main">
              <p class="data-title">
                {{ enrollment.student.name }}
                <span class="badge badge-neutral">ID {{ enrollment.student.studentId }}</span>
              </p>
              <p class="data-meta">Phone: {{ enrollment.student.phone }} &nbsp;|&nbsp; ZIP: {{ enrollment.student.zip }}</p>
            </div>
            <button type="button" class="btn btn-danger btn-sm" @click="unenroll(enrollment)">Unenroll</button>
          </li>
        </ul>
      </template>
    </div>
  </section>
</template>

<style scoped>
.roster {
  margin-top: 1.25rem;
}

.roster-title {
  font-size: 1rem;
  margin-bottom: 0.75rem;
}
</style>
