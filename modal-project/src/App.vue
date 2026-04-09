<script setup>
import { ref, onMounted, onUpdated, onUnmounted } from 'vue'
import Modal from './components/Modal.vue'

const title = 'my first Vue project'

const name = ref(null)

let showModal = ref(false)

const handleClick = () => {
  console.log(name.value)
  name.value.classList.add('active')
  name.value.focus();
}

const toggleModal = () => {
  showModal.value = !showModal.value
}

const products = ref([])
const count = ref(0)
const timer = ref(null)

onMounted(async () => {
  const res =  await fetch('https://dummyjson.com/products')
  products.value = await res.json()
  console.log('component is now in the DOM')
  console.log('products:', products.value)

  // Starting the timer
  timer.value = setInterval(() => {
    count.value++ // Changing count triggers an update every second
    console.log('Tick:', count.value)
  }, 1000)
}) 

onUpdated(()=> {
  console.log('the DOM has been patched and updated')
})


onUnmounted(()=> {
  // cleanup to prevent memory leaks
  clearInterval(timer.value)
  console.log('component is gone, timer cleared')
})
</script>

<template>
<div>
  <h2>{{ title }}</h2>
  <!-- <input type="text" ref="name">
  <button @click="handleClick">click me</button> -->
  <Modal v-show="showModal" title="Users Modal" theme="salex" @close="toggleModal">
    <p>This is a modal that has support for a slot</p>
    <template v-slot:links>
      <a href="#">Sign up</a><a href="#">Login</a>
    </template>
  </Modal>
  <button v-show="!showModal" @click="toggleModal">
    show modal
  </button>
</div>
</template>

<style>
  #app {
    text-align: center;
    margin-top: 60px;
    color: #2c3e50;
  }
</style>

