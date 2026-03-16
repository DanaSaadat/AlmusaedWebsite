<template>
<section class="Youtub-Section">
<div class="container">

<div class="ps-3 ps-md-4">
<button class="btn btn-YouTube">
المساعد يوتيوب
</button>
</div>

<div class="slider-wrapper carousel-section">

<div class="carousel-wrapper3">

<div class="cards-track3" ref="track">

<div
v-for="(course,index) in courses"
:key="index"
class="cousre-card"
>
<img :src="course.image" />
</div>

</div>
</div>

<!-- arrows -->

<button class="nav-btn1 nav-prev1" @click="slide(1)">
&#8250;
</button>

<button class="nav-btn1 nav-next1" @click="slide(-1)">
&#8249;
</button>

<!-- dots -->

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

import {ref,computed,onMounted,onBeforeUnmount} from "vue"

import CourseMath from "../assets/CourseMath.png"
import CourseMath2 from "../assets/CourseMath2.png"
import CourseChemistry from "../assets/CourseChemistry.png"
import ImgComputer from "../assets/BannerImageAlmusaed.png"

const track = ref(null)

const courses = [
{image:CourseMath},
{image:CourseMath2},
{image:CourseChemistry},
{image:CourseMath2},
{image:CourseChemistry},
{image:ImgComputer},
{image:CourseMath2},
{image:CourseChemistry},
{image:ImgComputer}
]

const current = ref(0)
const visibleCount = ref(3)

const getVisible = () => {

if(window.innerWidth <= 560) return 1
if(window.innerWidth <= 900) return 2

return 3

}




const dots = computed(() => {

  const pages = Math.ceil(courses.length / visibleCount.value)

  return Array.from({length: pages}, (_,i)=>i)

})

const getCardWidth = ()=>{

const card = track.value.querySelector(".cousre-card")

return card.offsetWidth + 20

}
const getPageWidth = () => {
  return track.value.clientWidth
}





const slide = (dir) => {

  const cards = track.value.querySelectorAll(".cousre-card")

  current.value += dir

  current.value = Math.max(
    0,
    Math.min(current.value, dots.value.length - 1)
  )

  const index = current.value * visibleCount.value

  track.value.scrollTo({
    left: cards[index].offsetLeft,
    behavior: "smooth"
  })
}



const goTo = (index) => {

  const cards = track.value.querySelectorAll(".cousre-card")

  current.value = index

  const cardIndex = index * visibleCount.value

  track.value.scrollTo({
    left: cards[cardIndex].offsetLeft,
    behavior: "smooth"
  })
}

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
  width: 426px;
  height: 245px;
}
.Youtub-Section{
  background:#EDEDF0;
  padding:1px;
   height: 490px;
}

.btn-YouTube{
 background: linear-gradient(90deg, #FFA34E 0%, #FF7C03 51.09%);
  font-family: var(--font-primary);
    color:#fff;
  font-weight:700;
  border-radius:50px;
  padding:12px 34px;
  margin-top:36px;
  display:flex;
}

.carousel-wrapper3{
  overflow:hidden;
  padding:20px 0 40px;
  height:300px;
}
.carousel-section {
    width: 100%;
    max-width: 1300px;
    position: relative;
}
.cards-track3{
   display:flex;
  gap:20px;
  overflow-x:auto;
  scroll-behavior:smooth;
  scrollbar-width:none; 

 
}

.cards-track3::-webkit-scrollbar{
  display:none;
}

.cousre-card{
   flex:0 0 calc(34% - 14px);
  border-radius:20px;
  overflow:hidden;
  cursor:pointer;
  transition:.3s; 

  
}

.cousre-card img{
  width:100%;
  display:block;
}

.nav-btn1{
  position:absolute;
  
      transform: translateY(-197%);
  border:none;
  background:none;
  font-size:38px;
  cursor:pointer;
      color:var(--color-primary);
}

.nav-prev1{ left:-90px }
.nav-next1{ right:-90px }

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
  transition: all 0.3s ease;
  font-size: 12px;
}

/* active dot */
.dot button.active {
    width: 50px;
    border-radius: 91px;
    background:var(--color-primary);
}
@media only screen and (min-width: 768px) and (max-width: 991.98px){
  .nav-next1{
    right: -69px;
  }
  .nav-prev1 {
    left: -69px;
}
}
</style>