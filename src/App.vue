<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'


import NavHeader from './components/NavHeader.vue'

import Footer from './components/Footer.vue';

// export default {
//   components: { NavHeader },

//   computed: {
//     showHeader() {
//       if (window.innerWidth <= 768 && this.$route.meta.hideHeaderOnMobile) {
//         return false
//       }
//       return true
//     }
//   }
// }
const route = useRoute()

const windowWidth = ref(window.innerWidth)

// Update windowWidth when resizing
const handleResize = () => {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})


const showHeader = computed(() => {
  return !(windowWidth.value <= 768 && route.meta.hideHeaderOnMobile)
})

</script>

<template>

  <!-- <NavHeader /> -->
    <NavHeader v-if="showHeader" />


   <router-view />
   <Footer></Footer>

    


</template>

<style scoped>

body{
direction: rtl;
}

</style>
