<template>
  <section class="card not-found">
    <h1 class="page-title">Page not found</h1>
    <p>That page does not exist.</p>
    <RouterLink to="/" class="btn btn-primary">Back to dashboard</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  max-width: 480px;
  margin: 2rem auto;
  text-align: center;
}
</style>
