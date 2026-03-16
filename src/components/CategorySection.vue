<template>
  <section class="categories-section">
    <div class="container">
      <div class="row g-4 justify-content-center">

        <div
          v-for="(category, index) in categories"
          :key="index"
          class="col-6 col-md-3"
        >
          <div class="cat-card">
            <div class="cat-card-inner">
              <img :src="category.image" />
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import CategoryTawjihi from '../assets/CategoryTawjihi.png'
import CategoryBasicEducation from '../assets/CategoryBasicEducation.png'
import CategoryUniversityCourses from '../assets/CategoryUniversityCourses.png'
import CategoryGeneralCourses from '../assets/CategoryGeneralCourses.png'

const categories = [
  {
    name: "الثانوية العامة",
    image: CategoryTawjihi
  },
  {
    name: "التعليم الأساسي",
    image: CategoryBasicEducation
  },
  {
    name: "الدورات الجامعية",
    image: CategoryUniversityCourses
  },
  {
    name: "الدورات العامة",
    image: CategoryGeneralCourses
  }
]
</script>

<style scoped>
.cat-card {
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  transition: transform .3s, box-shadow .3s;
}

.cat-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

.categories-section {
  margin-top: 86px;
  background: white;
}

.cat-card-inner img {
  width: 100%;
  height: auto;
  display: block;
}
</style>