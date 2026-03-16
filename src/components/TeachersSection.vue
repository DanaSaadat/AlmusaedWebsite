<template>
<section>
  <div class="container">

    <div class="text-center mb-2">
      <h2 class="section-title padding-header">محترفو التميز</h2>
    </div>

    <div class="slider-wrapper carousel-section">

      <div class="carousel-wrapper px-4 px-md-5">
        <div class="cards-track1" ref="track">

          <div
            v-for="(teacher,index) in teachers"
            :key="index"
            class="teacher-card"
          >
            <div class="card-info">
              <div class="subject-label">{{ teacher.subject }}</div>
              <div class="teacher-name">{{ teacher.name }}</div>
            </div>

            <div class="person-placeholder">
              <img :src="teacher.image" />
            </div>
          </div>

        </div>
      </div>

      <!-- Buttons -->
      <button class="nav-btn1 nav-prev1" @click="slide(-1)">›</button>
      <button class="nav-btn1 nav-next1" @click="slide(1)">‹</button>

      <!-- Dots -->
      
      <div class="dot">
<button
v-for="(d,index) in dots"
:key="index"
:class="{active:index===current}"
@click="goTo(index)"
></button>
</div>

    </div>
  </div>
</section>
</template>

<script setup>

import { ref, onMounted, onUnmounted, computed ,onBeforeUnmount} from "vue"
import TeacherImage from "../assets/TeacherImage.png"


const track = ref(null)

const teachers = ref([
  {name:"محمد المنسي",subject:"اللغة العربية",image:TeacherImage},
  {name:"محمد 1",subject:"اللغة العربية",image:TeacherImage},
  {name:"محمد 2",subject:"اللغة العربية",image:TeacherImage},
  {name:"محمد 3",subject:"اللغة العربية",image:TeacherImage},
  {name:"محمد 4",subject:"اللغة العربية",image:TeacherImage},
  {name:"محمد 5",subject:"اللغة العربية",image:TeacherImage},
  {name:"محمد 6",subject:"اللغة العربية",image:TeacherImage},

])

const current = ref(0)

const visibleCount = ref(4)

function getVisible(){
  if(window.innerWidth <= 560) return 1
  if(window.innerWidth <= 900) return 2
  return 4
}



const dots = computed(() => {

  const pages = Math.ceil(
    teachers.value.length / visibleCount.value
  )

  return Array.from({ length: pages }, (_, i) => i)

})
const getCardWidth = ()=>{

const card = track.value.querySelector(".teacher-card")

return card.offsetWidth + 20

}
const getPageWidth = () => {
  return track.value.clientWidth
}




function slide(dir){

  const cardWidth =
  track.value.querySelector('.teacher-card').offsetWidth + 20

  track.value.scrollBy({
    left: dir * cardWidth,
    behavior:"smooth"
  })

}










const goTo = (index) => {
  const cards = track.value.querySelectorAll(".teacher-card");
  
  // نحدد أول كرت في الصفحة المطلوبة
  const cardIndex = index * visibleCount.value;
  
  current.value = index;

  // تمرير الكرت إلى الظهور في البداية
  cards[cardIndex].scrollIntoView({
    behavior: "smooth",
    inline: "start", // البداية من اليسار
  });
};




const handleResize = ()=>{

visibleCount.value = getVisible()

}

onMounted(()=>{

visibleCount.value = getVisible()

window.addEventListener("resize",handleResize)

})

onBeforeUnmount(()=>{

window.removeEventListener("resize",handleResize)

})




</script>
<style scoped>
img{
    width: 182px;
}
.slider-wrapper {
    position: relative;
    padding: 0 10px;
}
.carousel-section {
    width: 100%;
    max-width: 1300px;
    position: relative;
}

.carousel-wrapper {
    overflow: hidden;
    padding: 0 0 40px;
}
.cards-track1 {
    display: flex;
    gap: 20px;
    transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    overflow-x: hidden;
    padding: 10px 4px 20px;
}
.teacher-card {
    flex: 0 0 calc(25% - 14px);
    background: radial-gradient(49.98% 49.98% at 50% 50%, #FFA34E 0%, #FF7C03 100%);
    border-radius: 20px;
    overflow: hidden;
    position: relative;
    height: 420px;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

    .teacher-card:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: 0 20px 50px rgba(255, 140, 0, 0.4);
    }

    /* Diagonal light overlay */
    .teacher-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%);
        z-index: 1;
        pointer-events: none;
        border-radius: 20px;
    }
.card-info {
    position: absolute;
    top: 22px;
    right: 0;
    left: 0;
    text-align: center;
    z-index: 2;
    padding: 0 16px;
}

.subject-label {
    font-size: 13px;
    font-weight: 600;
    color: rgba(255,255,255,0.9);
    letter-spacing: 1px;
    margin-bottom: 4px;
}

.teacher-name {
    font-size: 26px;
    font-weight: 900;
    color: #fff;
    line-height: 1.2;
    text-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

.teacher-image {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 85%;
    max-width: 280px;
    object-fit: cover;
    z-index: 1;
}

/* Placeholder person silhouette using CSS */
.person-placeholder {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    
}

.person-svg {
    width: 100%;
    height: 100%;
}

/* Nav buttons */
.nav-btn1 {
    position: absolute;
    border: none;
    top: 50%;
    transform: translateY(-60%);
    font-size: 25px;
    
}

    .nav-btn1:hover {
        background: #FF8C00;
        border-color: #FF8C00;
        transform: translateY(-60%) scale(1.1);
    }

.nav-prev1 {
    left: -24px;
}

.nav-next1 {
    right: -24px;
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
  background: var(--color-primary);
}

/* Teal accent line on active card */
.teacher-card.active-card::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 4px;
    z-index: 5;
}

@media (max-width: 900px) {
    .teacher-card {
        flex: 0 0 calc(50% - 9px);
    }
}

@media (max-width: 560px) {
    .teacher-card {
        flex: 0 0 85%;
    }
}
.padding-header{
    padding-top:35px;
      font-family: var(--font-primary);
font-weight: 700;
}
</style>