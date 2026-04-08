<template>

    <nav class="navbar navbar-expand-lg almusaed-navbar">

    <a class="navbar-brand-wrap ms-0 me-auto" href="#">
        <div class="brand-text-wrap"></div>

        <div class="brand-icon">
            <img :src="logo"/>
        </div>
    </a>



    

    <button class="navbar-toggler ms-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav">
        <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="mainNav">

        <ul class="navbar-nav mx-auto align-items-lg-center gap-lg-1">

            <li class="nav-item" v-for="item in menu" :key="item.text">

              
<router-link
   class="nav-link"
   active-class="active-link"
   :to="item.link">
   {{ item.text }}
</router-link>

            </li>

        </ul>

        <div class="d-flex align-items-center mt-3 mt-lg-0 me-lg-0">
            <div class="nav-divider d-none d-lg-block"></div>

            
                <button class="btn btn-register me-lg-3">
                تسجيل الدخول
            </button>
        </div>

    </div>

</nav>
</template>

<script setup>

import logo from '../assets/logo.png'



const menu = [
 { text:"الرئيسية", link:"/" },
   { text:"من نحن", link:"/AboutUs" },

//  { text:"الدورات", link:"/courses" },
 { text:"المعلمون", link:"/teachers" }

//  { text:"نتائج طلابنا", link:"/results" },
//  { text:"تواصل معنا", link:"/contact" },
//  { text:"تطبيقاتنا", link:"/apps" }
]
</script>

<style scoped>
body{
direction: rtl;
}
.almusaed-navbar {
    background: white;
    width: 100%;
    min-height: 100px;
}

/* ?? Brand ?? */
.navbar-brand-wrap {
    display: flex;
    align-items: center;
    gap: 6px;
    text-decoration: none;
}

.brand-icon {
    display: flex;
    align-items: center;
    justify-content: center;
}

    

.almusaed-navbar .nav-link {
    font-family: var(--font-primary);

 
    font-size: 18px;
    font-weight: 500;
    color: #1a1a2e;
    padding: 6px 12px !important;
    border-radius: 8px;
    transition: color 0.2s, background 0.2s;
    white-space: nowrap;
}

    .almusaed-navbar .nav-link:hover {
        color: #FF7C03;
        background: rgba(245,137,26,0.07);
    }

    .almusaed-navbar .nav-link.active-link {
        color: #FF7C03;
        font-weight: 700;
    }

/* ?? Register Button ?? */
.btn-register {
background: linear-gradient(90deg, #FFA34E 0.37%, #FF7C03 99.26%);
    color: #fff;
    font-family: var(--font-primary);
    font-size: 18px;
    font-weight: 700;
    padding: 8px 26px;
    border-radius: 38px;
    border: none;
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
    white-space: nowrap;
}

 


/* ?? Toggler ?? */
.navbar-toggler {
    border: 1.5px solid #FF7C03;
    border-radius: 8px;
    padding: 5px 9px;
}

img{
    width: 186px;
    height: 58px;

}


</style>