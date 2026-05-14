/**
 * @param {string} viewName
 * @returns {string}
 */
module.exports = function viewTemplate(viewName) {
  return `
<script setup>

</script>

<template>
  <div>
    <!-- ${viewName} -->
  </div>
</template>

<style lang="scss" scoped>

</style>
`;
}