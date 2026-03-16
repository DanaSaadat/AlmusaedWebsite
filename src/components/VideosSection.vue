<template>
  <section class="first-platformsection">
    <div class="container padding-class">
      <!-- Title -->
      <div class="text-center mb-2">
        <h2 class="section-title2">المنصة الاولى في قطر</h2>
      </div>

      <!-- Slider -->
      <div class="slider-wrapper carousel-section">
        <div class="carousel-wrapper3 px-4 px-md-5">
          <div class="cards-track4" ref="track4">
            <div class="container-card" v-for="(img, idx) in images" :key="idx">
              <div>
                <img :src="img" alt="Card Image" />
              </div>
            </div>
          </div>
        </div>

        <!-- Nav buttons -->
        <button class="nav-btn1 nav-prev1" @click="slide4(1)">&#8250;</button>
        <button class="nav-btn1 nav-next1" @click="slide4(-1)">&#8249;</button>

        <!-- Dots -->
        <div class="dot">
<button
v-for="(d,index) in dots"
:key="index"
:class="{active:index===current4}"
@click="goTo4(index)"
></button>
</div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue';
import Container from "../assets/Container.png"
import ContainerOne from "../assets/ContainerOne.png"

import ContainerTwo from "../assets/ContainerTwo.png"
import cloudAlmusaed from  "../assets/cloudAlmusaed.png"
// const track = ref(null)



// Images (replace these with your actual paths)
const images = [Container,ContainerOne,ContainerTwo,Container,ContainerOne,ContainerTwo,ContainerOne,ContainerTwo]


// Refs
const track4 = ref(null);
const current4 = ref(0);
const visibleCount4 = ref(3);

// Computed
const totalCards4 = images.length;

const dots = computed(() => {

  const pages = Math.ceil(
   totalCards4 / visibleCount4.value
  )

  return Array.from({ length: pages }, (_, i) => i)

})
// Functions
function getVisible4() {
  if (window.innerWidth <= 560) return 1;
  if (window.innerWidth <= 900) return 2;
  return 3;
}



const slide4 = (dir) => {

  const cards = track4.value.querySelectorAll(".container-card")

  current4.value += dir

  current4.value = Math.max(
    0,
    Math.min(current4.value, dots.value.length - 1)
  )

  const index = current4.value * visibleCount4.value

  track4.value.scrollTo({
    left: cards[index].offsetLeft,
    behavior: "smooth"
  })
}



const goTo4 = (index) => {

  const cards = track4.value.querySelectorAll(".container-card")

  current4.value = index

  const cardIndex = index * visibleCount4.value

  track4.value.scrollTo({
    left: cards[cardIndex].offsetLeft,
    behavior: "smooth"
  })
}



// Handle resize
window.addEventListener('resize', () => {
  visibleCount4.value = getVisible4();
  goTo4(current4.value);
});

// Initialize
onMounted(() => {
  visibleCount4.value = getVisible4();
});
</script>

<style scoped>
.slider-wrapper {
  position: relative;
  padding: 0 10px;
}

.carousel-section {
  width: 100%;
  max-width: 1300px;
  position: relative;
}

.carousel-wrapper3 {
  overflow: hidden;
  padding: 0 0 40px;
}

.first-platformsection {
  margin-top: 0;
  height: 919px;
  background-color: transparent;
  background-image: url(../assets/cloudAlmusaed.png);
  background-size: cover;
  background-repeat: no-repeat;
  position: relative;
}

.padding-class {
  padding-top: 350px;
}

.section-title2 {
  text-align: center;
  position: relative;
  margin-top: -5px;
  margin-bottom: 60px;
  color: white;
    font-family: var(--font-primary);
    font-size: 25px;
    font-weight: 700;

}

.cards-track4 {
  display: flex;
  gap: 20px;
  transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  overflow-x: hidden;
  padding: 10px 4px 20px;
}

.container-card {
  flex: 0 0 calc(34% - 14px);
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.nav-btn1 {
      color: white;
    background: none;
    font-size: 60px;
  position: absolute;
  top: 50%;
  transform: translateY(-136%);
  
  border: none;
  padding: 10px;
  cursor: pointer;
  border-radius: 50%;
}

.nav-prev1 {
  left: 10px;
}

.nav-next1 {
  right: 10px;
}

.dots{
  text-align:center;
  margin-top:15px;
}


     .dot {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 15px;
}

.dot button {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: #bbafaf;
  cursor: pointer;
  transition: 0.3s;
      font-size: 12px;

}

.dot button.active {
        width: 47px;
    border-radius: 91px;
    background:var(--color-primary);
}
</style>