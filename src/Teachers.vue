
<template>
      <!-- <NavHeader /> -->

  <!-- HERO -->
  <section class="page-hero">
    <div class="container position-relative">
      <h1>المعلمون</h1>
      <p>تعرف على جميع معلمين منصة المساعد المميزين من هنا</p>
    </div>
  </section>

  <!-- SEARCH -->
  <div class="search-wrap mb-5">
    <div class="search-box">
      <input
        type="text"
        v-model="search"
        placeholder="ابحث عن المعلم..."
      />
      <button type="button">
        <i class="bi bi-search"></i>
      </button>
    </div>
  </div>

  <!-- TEACHERS -->
  <section class="teachers-section">
    <div class="container">
      <div class="row g-4 justify-content-center">

        <div
          v-for="(teacher, index) in filteredTeachers"
          :key="index"
          class="col-12 col-sm-6 col-lg-4"
        >
          <div class="teacher-card">
            <div class="card-inner">

              <!-- Badge -->
              <div v-if="teacher.subject" class="card-badge">
                <span class="subject">{{ teacher.subject }}</span>
                <span class="teacher-name">{{ teacher.name }}</span>
              </div>

              <!-- Photo -->
              <img
                class="card-photo"
                :src="teacher.image"
                :alt="teacher.name"
              />

            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
     <!-- <Footer></Footer> -->

</template>

<script setup>
import { ref, computed } from "vue"

// import NavHeader from './components/NavHeader.vue'

// import Footer from './components/Footer.vue';

 import TeacherAlmusaed from './assets/TeacherAlmusaed.png'


const search = ref("")

const teachers = ref([
  {
    name: "مروان المنسي",
    subject: "اللغة العربية",
     image: TeacherAlmusaed
  },
  {
    name: "أحمد خالد",
    subject: "الرياضيات",
   image: TeacherAlmusaed
  },
  {
    name: "محمد علي",
    subject: "العلوم",
    image: TeacherAlmusaed
  },
  {
    name: "سارة يوسف",
    subject: "اللغة الإنجليزية",
     image: TeacherAlmusaed
  },
  {
    name: "عبدالله حسن",
    subject: "الفيزياء",
     image: TeacherAlmusaed
  },
  {
    name: "ليلى محمد",
    subject: "الكيمياء",
     image: TeacherAlmusaed
  }
])

const filteredTeachers = computed(() => {
  return teachers.value.filter(t =>
    t.name.includes(search.value)
  )
})
</script>

<style scoped>

/* ─── PAGE HERO ─── */
.page-hero {
  background: var(--orange);
  padding: 54px 0 40px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.page-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

.page-hero h1 {
  font-size: 36px;
  font-weight: 900;
  color: #fff;
}

.page-hero p {
  font-size: 16px;
  color: rgba(255,255,255,.88);
  max-width: 500px;
  margin: 0 auto;
}

/* SEARCH */

.search-wrap {
  max-width: 500px;
  margin: -26px auto 0;
  padding: 0 16px;
  position: relative;
  z-index: 5;
}

.search-box {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 50px;
  box-shadow: 0 6px 30px rgba(0,0,0,.12);
  padding: 6px 6px 6px 20px;
  gap: 8px;
}

.search-box input {
  flex: 1;
  border: none;
  outline: none;
  font-family: 'Cairo', sans-serif;
  font-size: 15px;
  background: transparent;
  text-align: right;
}

.search-box button {
  background: var(--orange);
  border: none;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  color: #fff;
}

/* TEACHER CARD */

.teacher-card {
  border-radius: var(--card-radius);
  cursor: pointer;
  transition: transform .3s;
}

.teacher-card:hover {
  transform: translateY(-6px);
}

.card-inner {
  position: relative;
  border-radius: var(--card-radius);
  overflow: hidden;
  min-height: 280px;
  background: #e8e8e8;
}

.card-badge {
  position: absolute;
  top: 0;
  right: 0;
  width: 62%;
  height: 65%;
  background: var(--orange);
  border-radius: 0 var(--card-radius) 0 60px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  padding: 18px 18px 0 0;
}

.teacher-name {
  font-size: 17px;
  font-weight: 900;
  color: #fff;
}

.card-photo {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  max-width: 210px;
}

</style>