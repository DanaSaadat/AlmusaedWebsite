<template>
  <footer class="mobile-footer">
    <ul class="footer-nav">

      <li
        v-for="item in navItems"
        :key="item.name"
        :class="{ active: route.name === item.route }"
      >
        <router-link class="nav-item-inner" :to="item.link">

          <!-- <div class="icon-wrap" v-html="item.icon"></div> -->
           <img :src="item.icon" />

          <span class="nav-label">
            {{ item.label }}
          </span>

        </router-link>

<!-- 
        <router-link
   class="nav-item-inner"
   active-class="active-link"
   :to="item.link">
   {{ item.label  }}
</router-link> -->


      </li>

    </ul>
  </footer>
</template>

<script setup>

import { useRoute } from "vue-router"
import HomeIcon from "../assets/HomeIcon.png"
import ContactIcon from "../assets/ContactIcon.png"

import CourseIcon from "../assets/CourseIcon.png"

import Results from "../assets/Results.png"
import AppsIcon from "../assets/AppsIcon.png"






const route = useRoute()

const navItems = [
  {
    name: "home",
    label: "الرئيسية",
    link: "/" ,
    icon: HomeIcon
  },

  {
    name: "contact",
    label: "تواصل معنا",
    link: "contact",
    icon: ContactIcon
  },

  {
    name: "courses",
    label: "الدورات",
    link: "courses",
    icon: CourseIcon
  },

  {
    name: "results",
    label: "نتائج طلابنا",
    link: "results",
    icon: Results
  },

  {
    name: "apps",
    label: "تطبيقاتنا",
    link: "apps",
    icon: AppsIcon
  }

]

</script>

<style scoped>

/* ─── FOOTER ─── */
.mobile-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;

  /* background: #fff; */
  background: linear-gradient(90deg, #FFA34E 0%, #FF7C03 100%);

  /* border-radius: 24px 24px 0 0; */
  box-shadow: 0 -4px 24px rgba(0,0,0,.10);
  padding: 10px 0 18px;
  border-radius:  0 0 20px 20px;

  /* max-width: 480px;
  margin: 0 auto; */
}

.mobile-footer::before {
  content:'';
  width:40px;
  height:4px;
  background:#e0e0e0;
  border-radius:2px;
  display:block;
  margin:0 auto 10px;
}

/* NAV */

.footer-nav{
  display:flex;
  justify-content:space-around;
  list-style:none;
  padding:0 8px;
}

.footer-nav li{
  flex:1;
  text-align:center;
}

.nav-item-inner{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:5px;
  text-decoration:none;
  color: white;
}

/* ICON */

.icon-wrap{
  width:44px;
  height:44px;
  display:flex;
  align-items:center;
  justify-content:center;
  border-radius:14px;
}

.icon-wrap svg{
  width:24px;
  height:24px;
  stroke:#aaa;
  fill:none;
  stroke-width:1.8;
}

/* LABEL */

.nav-label{
  font-size:11px;
  font-weight:600;
  color:white;
}

/* ACTIVE */

.footer-nav li.active .icon-wrap{
  background:#FF8A00;
  box-shadow:0 4px 14px rgba(255,138,0,.35);
}

.footer-nav li.active svg{
  stroke:#fff;
}

.footer-nav li.active .nav-label{
  color:#FF8A00;
}

.footer-nav li.active .nav-label::after{
  content:'';
  display:block;
  width:4px;
  height:4px;
  background:#FF8A00;
  border-radius:50%;
  margin:3px auto 0;
}

@media (min-width: 769px) {
.mobile-footer{
  display: none !important;
}

}

</style>