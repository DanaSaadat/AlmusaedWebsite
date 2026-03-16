<template>
  <section class="hero-banner hero-banner_v2 bg-img bg-cover">
    <div class="container">
      <div class="row align-items-center gy-4">

        <!-- Text -->
        <div class="col-lg-6 hero-text">
          <h1 class="hero-title">منصة المساعد التعليمية</h1>

          <p class="hero-subtitle">
            نصنع مستقبل التعليم في قطر.
          </p>

          <div class="div-btnprimary">
            <button class="btn-primary-orange" @click="learnMore">
              تعرف اكثر
            </button>
          </div>
        </div>

        <!-- Image -->
        <div class="col-lg-6 text-center hero-img-col">
          <img
            class="img-computer"
            :src="BannerImageAlmusaed"
            alt="Banner Image"
          />
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>

import BannerImageAlmusaed from '../assets/BannerImageAlmusaed.png'


const learnMore = () => {
  console.log("Learn More Clicked")
}

</script>

<style scoped>

.hero-banner {
  margin-top: 0px;
  background-color: transparent;
  background-image: url('../assets/BannerAlmusaed.png');

  background-size: cover;
  background-repeat: no-repeat;
  position: relative;
  overflow: hidden;
  height: 712px;
}

.img-computer {
  margin: 126px auto;
}

.hero-title {
  color: #FF7C03;
  font-family: var(--font-primary);
  font-weight: 700;
  font-size: 40px;
  letter-spacing: 0px;
  text-align: center;
      margin-left: 103px;
}

.hero-subtitle {
  font-size: 18px;
  color: black;
  font-weight: 600;
  margin-left: auto;
  margin-right: 114px;
  text-align: justify;
    font-family: var(--font-primary);

}

.hero-text {
  margin-bottom: 260px;
}

.btn-primary-orange {
  background: linear-gradient(90deg, #FFA34E 0.37%, #FF7C03 99.26%);

  color: #fff;
  border: none;
  border-radius: 38px;
  padding: 12px 36px;
  font-size: 1rem;
  font-weight: 700;
  font-family: var(--font-primary);

}

.btn-contactus {
  background: #1E2939;
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 12px 36px;
  font-size: 22px;
  font-weight: 400;
  font-family: var(--font-primary);
}

.div-btnprimary {
  text-align: right;
  margin-right: 108px;
}
@media only screen and (min-width: 768px) and (max-width: 991.98px) {

.img-computer{
  margin-top: -242px;
}
}
</style>