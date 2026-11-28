<script setup>
defineProps({
  students: { type: Array, required: true },
  selectedId: { type: String, default: '' },
});

defineEmits(['view', 'delete']);
</script>

<template>
  <ul class="data-list">
    <li
      v-for="student in students"
      :key="student._id"
      class="data-item"
      :class="{ selected: student.studentId === selectedId }"
    >
      <div class="data-main">
        <p class="data-title">{{ student.name }} <span class="badge badge-neutral">ID {{ student.studentId }}</span></p>
        <p class="data-meta">Phone: {{ student.phone }} &nbsp;|&nbsp; ZIP: {{ student.zip }}</p>
      </div>
      <div class="data-actions">
        <button type="button" class="btn btn-secondary btn-sm" @click="$emit('view', student.studentId)">
          View
        </button>
        <button type="button" class="btn btn-danger btn-sm" @click="$emit('delete', student)">Delete</button>
      </div>
    </li>
  </ul>
</template>
