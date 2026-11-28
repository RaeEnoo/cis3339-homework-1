import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import StudentsView from '@/views/StudentsView.vue';
import CoursesView from '@/views/CoursesView.vue';
import EnrollmentsView from '@/views/EnrollmentsView.vue';
import NotFoundView from '@/views/NotFoundView.vue';

const routes = [
  { path: '/', component: HomeView },
  { path: '/students', component: StudentsView },
  { path: '/courses', component: CoursesView },
  { path: '/enrollments', component: EnrollmentsView },
  { path: '/:pathMatch(.*)*', component: NotFoundView }, // any other URL
];

// createWebHistory gives normal URLs like /courses (no #).
// The Express server sends index.html for these paths so refreshing works.
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
