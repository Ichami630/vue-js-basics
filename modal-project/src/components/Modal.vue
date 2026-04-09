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
      <slot>Default content</slot>
      <div class="actions">
        <slot name="links"></slot>
      </div>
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

.modal .actions {
    text-align: center;
    margin: 30px 0 10px 0;
}

.modal .actions a {
    color: #333;
    padding: 8px;
    border: 1px solid #000;
    border-radius: 40px;
    text-decoration: none;
    margin: 10px;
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
