<script setup>
defineProps({
  courses: { type: Array, required: true },
});

defineEmits(['delete']);
</script>

<template>
  <ul class="data-list">
    <li v-for="course in courses" :key="course._id" class="data-item">
      <div class="data-main">
        <p class="data-title"><span class="badge">{{ course.courseId }}</span> {{ course.courseName }}</p>
        <p class="data-meta">{{ course.enrollmentCount }} student(s) enrolled</p>
      </div>
      <div class="data-actions">
        <RouterLink class="btn btn-secondary btn-sm" :to="'/enrollments?course=' + encodeURIComponent(course.courseId)">
          View roster
        </RouterLink>
        <button type="button" class="btn btn-danger btn-sm" @click="$emit('delete', course)">Delete</button>
      </div>
    </li>
  </ul>
</template>
