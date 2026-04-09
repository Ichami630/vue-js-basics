<script setup>
    const props = defineProps({
        title: String,
        theme: String
    })

    const emit = defineEmits(['close'])

    const closeModal = () => {
        emit('close')
    }
</script>

<template>
  <div class="backdrop" @click.self="closeModal">
    <div class="modal" :class="{sale: theme === 'sale'}">
      <h1>{{ title }}</h1>
      <slot></slot>
      <button @click="closeModal" class="close-modal">close</button>
    </div>
  </div>
</template>


<style scoped>
.backdrop {
  top: 0;
  left: 0; 
  position: fixed;
  background: rgba(0, 0, 0, 0.5);
  width: 100%;
  height: 100%;
  display: flex; 
  align-items: center; 
}

.modal {
  width: 400px;
  padding: 20px;
  margin: 0 auto; 
  background: white;
  border-radius: 10px;
  text-align: center;
}

.modal.sale {
    color: blue;
}
.close-modal {
    background: red;
    color: white;
    border-radius: 10px;
    padding: 2px;
}

</style>
