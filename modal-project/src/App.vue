<script setup>
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
import { ref } from 'vue'

const title = 'my first Vue project'

const name = ref(null)

const handleClick = () => {
  console.log(name.value)
  name.value.classList.add('active')
  name.value.focus();
}
</script>

<template>
<div>
  <h2>{{ title }}</h2>
  <input type="text" ref="name">
  <button @click="handleClick">click me</button>
</div>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
