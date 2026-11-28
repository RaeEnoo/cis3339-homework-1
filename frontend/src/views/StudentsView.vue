<script setup>
import { ref, computed, onMounted } from 'vue';
import StudentForm from '@/components/StudentForm.vue';
import StudentList from '@/components/StudentList.vue';
import StudentDetails from '@/components/StudentDetails.vue';
import { useStudentsStore } from '@/stores/students';
import { useNotificationsStore } from '@/stores/notifications';

const studentsStore = useStudentsStore();
const notifications = useNotificationsStore();

const searchText = ref('');
const searchResults = ref(null); // null = not searching, show everyone
const searching = ref(false);
const selectedId = ref('');

// Show search results if there is a search, otherwise the full list from the store
const visibleStudents = computed(() => searchResults.value ?? studentsStore.students);

onMounted(() => studentsStore.loadStudents());

async function search() {
  if (!searchText.value.trim()) {
    clearSearch();
    return;
  }
  searching.value = true;
  try {
    searchResults.value = await studentsStore.searchStudents(searchText.value.trim());
  } catch (err) {
    notifications.error(err.message);
  } finally {
    searching.value = false;
  }
}

function clearSearch() {
  searchText.value = '';
  searchResults.value = null;
}

async function deleteStudent(student) {
  if (!confirm(`Delete ${student.name}? Their enrollments will also be removed.`)) return;
  try {
    const result = await studentsStore.deleteStudent(student.studentId);
    notifications.success(result.message);
    if (searchResults.value) {
      searchResults.value = searchResults.value.filter((s) => s.studentId !== student.studentId);
    }
    if (selectedId.value === student.studentId) selectedId.value = '';
  } catch (err) {
    notifications.error(err.message);
  }
}
</script>

<template>
  <h1 class="page-title">Students</h1>
  <p class="page-subtitle">Add, search, view, and delete students.</p>

  <div class="layout-2col">
    <StudentForm />

    <div class="stack">
      <StudentDetails v-if="selectedId" :student-id="selectedId" @close="selectedId = ''" />

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">{{ searchResults ? 'Search results' : 'All students' }}</h2>
          <span class="count-text">{{ visibleStudents.length }} student(s)</span>
        </div>

        <form class="search" role="search" @submit.prevent="search">
          <label for="student-search" class="visually-hidden">Search by name or student ID</label>
          <input
            id="student-search"
            v-model="searchText"
            class="input"
            type="search"
            placeholder="Search by name or student ID"
          />
          <button type="submit" class="btn btn-primary" :disabled="searching">Search</button>
          <button v-if="searchResults" type="button" class="btn btn-secondary" @click="clearSearch">Clear</button>
        </form>

        <div class="list-area">
          <p v-if="studentsStore.loading || searching" class="status-text">Loading students...</p>
          <p v-else-if="studentsStore.error" class="alert alert-error" role="alert">{{ studentsStore.error }}</p>
          <p v-else-if="visibleStudents.length === 0 && searchResults" class="empty-text">
            No students match "{{ searchText }}".
          </p>
          <p v-else-if="visibleStudents.length === 0" class="empty-text">No students yet. Add one with the form.</p>
          <StudentList
            v-else
            :students="visibleStudents"
            :selected-id="selectedId"
            @view="selectedId = $event"
            @delete="deleteStudent"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.search {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.search .input {
  flex: 1 1 200px;
}

.list-area {
  margin-top: 1.25rem;
}
</style>
