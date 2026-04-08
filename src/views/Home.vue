<script setup>

import Banner from '../components/Banner.vue'
import FeaturesSection  from '../components/FeaturesSection.vue';
import CategorySection  from '../components/CategorySection.vue';
import StudentsResults  from '../components/StudentsResults.vue';
import slider from '../components/slider.vue';
import TeachersSection  from '../components/TeachersSection.vue';
import VideosSection from '../components/VideosSection.vue';
import whySection from '../components/whySection.vue';
import FAQ  from '../components/FAQ.vue';
import MathSection from '../components/MathSection.vue';
import FooterMobile from '../components/FooterMobile.vue';

</script>

<template>

  <Banner/>
  <FeaturesSection /> 
  <CategorySection></CategorySection>
  <StudentsResults/>
   <slider></slider>
   <teachers-section></teachers-section>
   <VideosSection></VideosSection>
   <whySection></whySection>
   <MathSection></MathSection>
   <FAQ></FAQ>
<FooterMobile></FooterMobile>
   


</template>

<style scoped>

body{
direction: rtl;
}

</style>
