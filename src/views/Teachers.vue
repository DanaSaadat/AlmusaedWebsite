
<template>

  <!-- HERO -->
  <section class="page-hero">
    <div class="container position-relative">
      <!-- <h1>المعلمون</h1>
      <p>تعرف على جميع معلمين منصة المساعد المميزين من هنا</p> -->
    </div>
  </section>



 <div class="search-wrapper">
    <div class="search-container">
     
 
      <!-- Input -->
      <input
        type="text"
         v-model="search"
        class="search-input"
        placeholder="أبحث عن المعلم.."
        aria-label="بحث عن المعلم"/>
      

       <button class="search-btn" type="button" aria-label="بحث">
        <i class="fa fa-search"></i>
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
<div>  
 <img
                class="teacherImg"
                :src="teacher.teacherImg"
                :alt="teacher.name"
              />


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

</template>

<script setup>
import { ref, computed } from "vue"


  import TeacherAlmusaedUpdate from '../assets/TeacherAlmusaedUpdate.png'
  import TeacherAlmusaed884 from '../assets/TeacherAlmusaed884.png'


const search = ref("")

const teachers = ref([
  {
    name: "مروان المنسي",
    subject: "اللغة العربية",
     image: TeacherAlmusaedUpdate,
     teacherImg : TeacherAlmusaed884
  },
  {
     name: "محمد علي",
    subject: "العلوم",
   image: TeacherAlmusaedUpdate,
    teacherImg : TeacherAlmusaed884
  },
  {
      name: "سارة يوسف",
    subject: "اللغة الإنجليزية",
    image: TeacherAlmusaedUpdate,
     teacherImg : TeacherAlmusaed884
  },
  {
      name: "عبدالله حسن",
    subject: "الفيزياء",
     image: TeacherAlmusaedUpdate,
       teacherImg : TeacherAlmusaed884
  },
  {
    name: "ليلى محمد",
    subject: "الكيمياء",
     image: TeacherAlmusaedUpdate,
       teacherImg : TeacherAlmusaed884
  },
  {
    name: " دانة سعدات",
    subject: "الحاسوب",
     image: TeacherAlmusaedUpdate,  
     teacherImg : TeacherAlmusaed884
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



  background-image: url("../assets/BannerMobileTeachers.png");
  background-size: cover;
  padding: 54px 0 40px;
  text-align: center;
  position: relative;
  overflow: hidden;

    background-repeat: no-repeat;
    /* padding: 197px; */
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

  background: #f57c00;
      border: none;
      outline: none;
      padding: 0 22px;
      height: 52px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border-radius: 0 12px 12px 0;
      transition: background 0.18s;
      flex-shrink: 0;
}
 .search-box button i {
      width: 22px;
      height: 22px;
      fill: #fff;
    }




/* testtt */

 .search-wrapper {
      width: 100%;
      max-width: 480px;
      margin: auto;
    }
 
    .search-container {
      display: flex;
      align-items: center;
      background: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.10);
      border: 1.5px solid #e5e7eb;
      transition: box-shadow 0.2s, border-color 0.2s;
          margin: 20px
    }
 
    .search-container:focus-within {
      box-shadow: 0 6px 24px rgba(245, 124, 0, 0.18);
      border-color: #f57c00;
    }
 
    .search-input {
      flex: 1;
      border: none;
      outline: none;
      padding: 14px 18px;
      font-size: 15px;
      font-family: 'Cairo', sans-serif;
      color: #374151;
      background: transparent;
      text-align: right;
      direction: rtl;
    }
 
    .search-input::placeholder {
      color: #b0b7c3;
      font-size: 14px;
    }
 
    .search-btn {
      background: #f57c00;
      border: none;
      outline: none;
      padding: 0 22px;
      height: 52px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border-radius: 0 12px 12px 0;
      transition: background 0.18s;
      flex-shrink: 0;
    }
 

    .search-btn:hover {
      background: #e65c00;
    }
 
    .search-btn i {
     color: white;
     font-size: 22px;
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
  min-height: 380px;
}

.card-badge {
  position: absolute;

  height: 65%;
  background: var(--orange);
  border-radius: 0 var(--card-radius) 0 60px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  padding: 18px 18px 0 0;
      top: 69px;
    right: 0;
    width: 49%;
}

.teacher-name {
      font-size: 16px;
    font-weight: 600;
    color: black;
    font-family: var(--font-primary);
}

.card-photo {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  /* width: 80%;
  max-width: 210px; */


  width: 251px;
    height: 354px;
}
.subject{
  color: white;
    font-size: 18px;
    font-weight: bold;
    font-family: var(--font-secondary);
}
.teachers-section{
  margin-bottom: 90px;
}
.teacherImg{
  position: absolute;
    z-index: 1;
    right: 104px;
    height: 233px;
    bottom: 0;
}

@media only screen  and (max-width: 768px){


.page-hero{
    display: block;
}

}

@media only screen and (min-width: 769px) {
    .page-hero{
    display: none;
}

}

</style>