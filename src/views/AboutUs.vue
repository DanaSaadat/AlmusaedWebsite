


<template>

      <header class="hero-header d-none d-lg-block">
    <h1>منصة المساعد التعليمية</h1>
    <p class="mt-2">نصنع  مستقبل التعليم في قطر</p>
  </header>

  <!-- HERO -->
  <section class="page-hero d-block d-lg-none">
    <div class="container position-relative">
     <h1>من نحن </h1>
      <p>

        نصنع مستقبل التعليم في قطر
      </p>
     
    </div>
  </section>



  <div class="arrow-divider"></div>

  <div class="chevron-wrap"></div>


  <section class="features-section" dir="rtl">

 
    <!-- Feature Cards Grid -->
    <div class="features-grid">
      <div
        v-for="(feature, index) in features"
        :key="feature.id"
        class=" feature-card"
        :class="[feature.className,`card-${feature.id}`, { visible: cardsVisible[index] }]"
       
        @mouseenter="hovered = feature.id"
        @mouseleave="hovered = null"
      >
        <div class="card-inner">
          <div class="card-icon-wrap">
            <div class="icon-bg"></div>
            <img :src="feature.icon" :alt="feature.title" class="card-icon" />
          </div>
         
        </div>
      </div>
    </div>
 
  
  </section>


 <!-- VALUES -->
    <section class="values-section">
      <div class="values-grid">
        <div
          class="value-card fade-up"
          v-for="(v, i) in values"
          :key="i"
          :class="`delay-${i + 1}`"
        >
           <span class="value-icon">
            
              <img :src="v.icon" />
       
          
          </span> 
             
          <div class="value-title">{{ v.title }}</div>
          <div class="value-desc">{{ v.desc }}</div>
        </div>
      </div>
    </section>


</template>
 
<script setup>
import { ref, onMounted } from 'vue'

import Frame1About from "../assets/Frame1About.png"

 import FrameZoom from "../assets/FrameZoom.png"
 import FrameTeachers from "../assets/FrameTeachers.png"
  import FrameAlmulazem from "../assets/FrameAlmulazem.png"

  import FrameAlmusaed from "../assets/FrameAlmusaed.png"
  import FrameAbout from  "../assets/FrameAbout.png"
  import Vector from  '../assets/Vector.png'
  import CheckIcon from "../assets/CheckIcon.png"
  import ContactIconNew from "../assets/ContactIconNew.png"
  import Iconpenbold from "../assets/Iconpenbold.png"

 
const logoVisible = ref(false)
const cardsVisible = ref([false, false, false, false, false])
const hovered = ref(null)
const logoRef = ref(null)

 
const features = [
  {
   
    icon: Frame1About ,
  },
  {
    icon: FrameAlmusaed ,
     className: 'Almusaed-card'
   
  },
  {
    icon: FrameZoom ,
  },
  {
    icon: FrameAlmulazem ,
  },
  {
    icon: FrameTeachers,
        className: 'Teachers-card'

  },

]
 
onMounted(() => {
  setTimeout(() => { logoVisible.value = true }, 200)
  features.forEach((_, i) => {
    setTimeout(() => {
      cardsVisible.value[i] = true
    }, 300 + i * 130)
  })
})



const values = [
   { icon:Vector, title: "تعليم مرن", desc: "   نجمع بين التقنية والمحتوى لتجربة  تعليمية فريدة  " },
  { icon: CheckIcon, title: "تبسيط للمعلومة", desc:" نحول المفاهيم المعقدة إلى أفكار سهلة وممتعة" },

  { icon:ContactIconNew, title: "تواصل مستمر", desc:"نوفر تواصل مستمر وفعال يربط جميع أطراف العملية التعليمية" },
  { icon: Iconpenbold, title: "نمكن طلابنا من التميّز ", desc: "نمنح الطالب الأدوات التي يحتاجها للنجاح بثقة" },
];
</script>
 
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@100..900&display=swap');
:root {
      --color-primary-300: #FFD7B2;
      --color-primary-400 :  #FFA24D;
      --color-primary-500: #FF8506;
      --color-primary-600: #F27520;
     
      --font-primary: 'Noto Kufi Arabic', sans-serif;

      --white: #FFFFFF;
      --gray-light: #F7F7F7;
      --gray-mid: #EFEFEF;
      --gray-text: #888;
      --dark: #1A1A1A;
      --dark-mid: #333;
     
    }
 
    html { scroll-behavior: smooth; }
 
    body {
      font-family: var(--font-primary) !important;
      background: var(--white);
      color: var(--dark);
      direction: rtl;
      overflow-x: hidden;
    }

.page-hero {

    padding: 54px;
background: linear-gradient(180deg, #F9A61A 0%, #FF8609 100%);
  text-align: center;
  position: relative;
  overflow: hidden;

    height: 200px;
}



.page-hero h1 {
  font-size: 36px;
  font-weight: 900;
  color: #fff;
}

.page-hero p {
  font-size: 16px;
  color:black;
  max-width: 500px;
  margin: 0 auto;
}
    .chevron-wrap {
      position: relative;
      height: 52px;
      z-index: 1;
    }
 
    .chevron-wrap::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 0;
      border-left: 60px solid transparent;
      border-right: 60px solid transparent;
      border-top: 52px solid white;
      translate: -60px 51px;
    }

.hero-header{
      background: radial-gradient(39.16% 39.16% at 49.84% 38.42%, #FFA34E 0%, #FF7C03 100%);
  padding:54px 0 44px;
  text-align:center;
}

.hero-header h1{
    font-family: var(--font-primary);
  font-weight:800;
  font-size:30px;
  color:#fff;
}

.hero-header p{
        font-size: 19px;
         font-family: var(--font-primary);

}

/* ARROW */
.arrow-divider{
  width:0;
  height:0;
  border-left:60px solid transparent;
  border-right:60px solid transparent;
  border-top:36px solid #ff7c03;
  margin:auto;
}


 
 
.features-section {
  font-family: var(--font-primary);
  background: url("../assets/FrameAbout.png");;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px 40px;
}
 

 
/* ─── Features Grid ─── */
.features-grid {
  display: grid;
   grid-template-columns: 1fr 1fr 1fr ;

  grid-template-rows: auto auto auto;
  gap: 28px 120px;
  width: 100%;
  position: relative;
  z-index: 5;
}
 
.feature-card {
  opacity: 0;
  transform: translateY(30px) scale(0.95);
  position: relative;
}
.feature-card.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
 

/* Top border accent */
.card-inner::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, #f97316, #fb923c, #fdba74);
  border-radius: 20px 20px 0 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}
 


.card-icon {
  object-fit: contain;
  position: relative;
  z-index: 1;
  transition: transform 0.4s cubic-bezier(0.34, 1.6, 0.64, 1);
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
}





 /* ─── VALUES SECTION ─── */
    .values-section {
      padding: 70px 48px 80px;
      background: white;
    }
 
    .values-grid {
      max-width: 1000px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }
 
    .value-card {
      background: linear-gradient(180deg, #FF8609 0%, #FF972D 100%);
      
      border-radius: 20px;
      padding: 36px 24px 32px;
      text-align: center;
      color: var(--white);
      transition: transform 0.25s, box-shadow 0.25s;
      cursor: default;
          width: 194px;
    }
 
    
 
    .value-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 16px 40px rgba(0,0,0,0.18);
    }
 
    .value-icon {
      font-size: 40px;
      margin-bottom: 16px;
      display: block;
    }
 
    .value-title {
      font-size: 18px;
      font-family: var(--font-primary) !important;
      color: white;
      font-weight: 900;
      margin-bottom: 12px;
      line-height: 1.4;
    }
 
    .value-desc {
       font-family: var(--font-primary) !important;
      font-size: 15px;
  color :black;
    }
 
/* ─── Card Text ─── */
.card-content {
  flex: 1;
  text-align: right;
}
.card-title {
  font-family: var(--font-primary);
  font-size: 18px;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 8px;
  letter-spacing: -0.3px;
}
.card-desc {
  font-family: var(--font-primary);
  font-size: 13.5px;
  line-height: 1.75;
  color: #64748b;
  font-weight: 400;
}
 
.card-connector {
  position: absolute;
  background: linear-gradient(90deg, rgba(249,115,22,0.25), rgba(249,115,22,0.05));
  height: 2px;
  top: 50%;
  pointer-events: none;
}



.Almusaed-card{
  transform: translate(10px, 130px) !important;
}

.Teachers-card{
      transform: translate(-500px, 10px)!important;

}


@media (max-width: 768px) {

  .features-grid{
        grid-template-columns: none;
  }
  .values-grid{
    grid-template-columns: repeat(1, 1fr) !important;

margin: 32px 50px;

}

.Almusaed-card{
  transform: none !important;
}

.Teachers-card{
      transform: none !important;

}


.arrow-divider{
display: none;
}
.features-section{
  background: none;
  padding: 0;
}
.feature-card img{
      width: 304px;
    position: relative;
}
}


@media only screen and  (min-width: 651px) and (max-width: 768px) {

  .values-grid{
    grid-template-columns: repeat(2, 1fr);
  }



  .features-grid {
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

 

  .mobile-card {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
  }



  .card-icon {
    width: 100%;
    height: auto;
  }

  /* TEXT BOX (RIGHT) */
  .card-content {
    background: #fff;
    padding: 16px;
    border-radius: 16px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.08);
    text-align: right;
    flex: 1;
    position: relative;
  }

  /* Speech bubble effect */
  .card-content::before {
    content: "";
    position: absolute;
    left: -10px;
    top: 20px;
    width: 0;
    height: 0;
    border-right: 10px solid white;
    border-top: 10px solid transparent;
    border-bottom: 10px solid transparent;
  }

  .card-title {
    font-size: 16px;
    margin-bottom: 6px;
  }

  .card-desc {
    font-size: 13px;
    line-height: 1.6;
  }

 
  .Almusaed-card{
  transform: none !important;
}

.Teachers-card{
      transform: none !important;

}


.values-section {
    padding: 10px 48px 110px;
}
.value-card{
  width: auto;
}
.feature-card img{
  width: 650px;
}

}

@media (min-width: 769px) and (max-width: 1024px) {
  .features-grid {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }

  .card-content {
    padding: 18px;
  }
    .Almusaed-card{
  transform: none !important;
}

.Teachers-card{
      transform: none !important;

}
}




</style>