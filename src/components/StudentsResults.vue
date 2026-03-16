<template>
  <section class="students-section">
    <div class="container">

      <!-- Header -->
      <div class="text-center mb-2">
        <h2 class="section-title">نتائج طلابنا</h2>
        <p class="section-subtitle">
          منصة المساعد تأسست عام 2023 كأول منصة تعليمية في قطر وحصل
          طلابنا على أكثر من 100 درجة كاملة في مختلف المواد
        </p>
      </div>

      <!-- Slider -->
      <div class="slider-wrapper px-4 px-md-5">

        <button class="nav-btn nav-next" @click="slide(1)">
          &#8249;
        </button>

        <button class="nav-btn nav-prev" @click="slide(-1)">
          &#8250;
        </button>

        <div class="cards-track" ref="cardsTrack">

          <div
            v-for="(student,index) in students"
            :key="index"
            class="student-card"
          >
            <div class="card-img-wrap">
              <div class="student-photo" :class="student.photoClass">
                🎓
              </div>
            </div>

            <div class="card-label">
              <span class="batch">{{ student.batch }}</span>
              <span v-if="student.semester" class="semester">
                {{ student.semester }}
              </span>
            </div>

          </div>

        </div>
      </div>

      <!-- CTA -->
      <div class="text-end ps-3 ps-md-4">
        <button class="btn btn-more">شاهد المزيد</button>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from "vue"

const cardsTrack = ref(null)

const slide = (direction) => {
  const scrollAmount = 300
  cardsTrack.value.scrollLeft += direction * scrollAmount
}

const students = [
  {
    batch: "دفعة 2026",
    semester: "فصل أول",
    photoClass: "ph1"
  },
  {
    batch: "دفعة 2025",
    semester: "فصل ثاني",
    photoClass: "ph2"
  },
  {
    batch: "دفعة 2025",
    semester: "فصل أول",
    photoClass: "ph3"
  },
  {
    batch: "دفعة 2024",
    semester: "",
    photoClass: "ph4"
  },
  {
    batch: "دفعة 2023",
    semester: "",
    photoClass: "ph5"
  }
]
</script>

<style scoped>
:root {
     --font-primary: 'Noto Kufi Arabic';
      --color-primary: #FF7C03 !important;

}

.students-section {
  padding: 70px 0 60px;
  background: white;
  position: relative;
  overflow: hidden;
}

.student-photo {
  width: 100%;
  min-height: 390px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 6rem;
}

.ph1 { background: linear-gradient(160deg,#b0b8c0,#7a8490); }
.ph2 { background: linear-gradient(160deg,#c5b090,#957050); }
.ph3 { background: linear-gradient(160deg,#9ab0c5,#607080); }
.ph4 { background: linear-gradient(160deg,#b0bfc9,#7a8896); }
.ph5 { background: linear-gradient(160deg,#a0c0b0,#608070); }

/* titles */

.section-title {
  font-size: 30px;
  font-family: var(--font-primary);
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
}

.section-subtitle {
     font-size: 18px;
    color: #000000;
    line-height: 1.8;
    width: 548px;
    margin: 0 auto 40px;
    font-family: var(--font-primary);

}

/* slider */

.slider-wrapper {
  position: relative;
}

.cards-track {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-behavior: smooth;
  scrollbar-width: none;
}

.cards-track::-webkit-scrollbar {
  display: none;
}

/* card */

.student-card {
  flex: 0 0 calc(25% - 15px);
  min-width: 220px;
  border-radius: 18px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 8px 30px rgba(0,0,0,0.12);
  transition: .3s;
  cursor: pointer;
}

.student-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.18);
}

.card-img-wrap {
  width: 100%;
  aspect-ratio: 3/4;
}

/* label */

.card-label {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background-image: url(../assets/Ellipse.png);
  color: white;
  padding: 10px 16px;
  text-align: center;
}

.batch {
  font-size: 25px;
  font-weight: 700;
  display: block;
  font-family: Almarai;
}

.semester {
  font-size: 25px;

  font-weight: 700;
    font-family: Almarai;

}

/* arrows */

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-60%);
  background: none;
  border: none;
  font-size: 2rem;
  color: #00bcd4;
  cursor: pointer;
}

.nav-next { right: -18px; }
.nav-prev { left: -18px; }

/* button */

.btn-more {
  background: linear-gradient(90deg, #FFA34E 0%, #FF7C03 100%);

  color: white;
  font-weight: 700;
  border-radius: 50px;
  padding: 12px 34px;
  margin-top: 36px;
  border: none;
  font-family: var(--font-primary);
      font-size: 18px;

}
</style>