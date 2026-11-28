<script setup>
import { onMounted } from 'vue';
import CourseForm from '@/components/CourseForm.vue';
import CourseList from '@/components/CourseList.vue';
import { useCoursesStore } from '@/stores/courses';
import { useNotificationsStore } from '@/stores/notifications';

const coursesStore = useCoursesStore();
const notifications = useNotificationsStore();

onMounted(() => coursesStore.loadCourses());

async function deleteCourse(course) {
  const message =
    course.enrollmentCount > 0
      ? `Delete ${course.courseId}? Its ${course.enrollmentCount} enrollment(s) will also be removed.`
      : `Delete ${course.courseId}?`;
  if (!confirm(message)) return;

  try {
    const result = await coursesStore.deleteCourse(course.courseId);
    notifications.success(result.message);
  } catch (err) {
    notifications.error(err.message);
  }
}
</script>

<template>
  <h1 class="page-title">Courses</h1>
  <p class="page-subtitle">Add, list, and delete courses.</p>

  <div class="layout-2col">
    <CourseForm />

    <section class="card">
      <div class="card-header">
        <h2 class="card-title">All courses</h2>
        <span class="count-text">{{ coursesStore.count }} course(s)</span>
      </div>

      <p v-if="coursesStore.loading && coursesStore.count === 0" class="status-text">Loading courses...</p>
      <p v-else-if="coursesStore.error" class="alert alert-error" role="alert">{{ coursesStore.error }}</p>
      <p v-else-if="coursesStore.count === 0" class="empty-text">No courses yet. Add one with the form.</p>
      <CourseList v-else :courses="coursesStore.courses" @delete="deleteCourse" />
    </section>
  </div>
</template>
