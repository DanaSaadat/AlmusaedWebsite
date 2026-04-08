<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'


import NavHeader from './components/NavHeader.vue'

import Footer from './components/Footer.vue';
 import FooterMobile from './components/FooterMobile.vue'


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
   <Footer class="desktop-footer-show"></Footer>
<FooterMobile class="mobile-footer-show"></FooterMobile>

    


</template>

<style scoped>

body{
direction: rtl;
}

.mobile-footer-show{
  display: none ;
}
.desktop-footer-show{
  display: block;
}

/* mobile */
@media (max-width:768px){

  .mobile-footer-show{
    display:block;
  }

  .desktop-footer-show{
    display:none;
  }

}
@media (min-width: 769px) {
.mobile-footer-show{
  display: none !important;
}
.desktop-footer-show{
  display: block;
}
}

</style>
