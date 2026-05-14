/**
 * @param {string} componentName
 * @returns {string}
 */
module.exports = function componentTemplate(componentName) {
  return `
<script setup>
  
</script>

<template>
  <div>

  </div>
</template>

<style lang="scss" scoped>
@import './index.scss';
</style>
`;
};