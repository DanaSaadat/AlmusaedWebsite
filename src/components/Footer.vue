<template>
<footer>
  <div class="container">
    <div class="row g-5">

      <!-- Logo + Description -->
      <div class="col-12 col-md-6 col-lg-4">
        <div class="footer-logo">
          <div class="logo-text-wrap">
            <img :src="logo" />
          </div>
        </div>

        <p class="footer-desc">
          المساعد هي منصة تعليمية قطرية مبتكرة، تأسست سنة 2023 تهدف إلى تقديم محتوى تفاعلي ومبسط لطلاب المرحلة الثانوية
        </p>

        <p class="footer-desc-secondary">
          في المساعد ،نؤمن أن التعليم يجب أن يكون متوفراً دائماً، لذلك صممنا هذه المنصة لتكون تجربة تعليمية ممتعة ومرنة ومناسبة لكل طالب.. في أي وقت ومن أي مكان
        </p>
      </div>

      <!-- Main nav links -->
      <div class="col-12 col-sm-6 col-lg-3">
        <h6 class="footer-heading">منصة المساعد التعليمية</h6>

        <ul class="footer-links">
          <li v-for="link in mainLinks" :key="link.text">
            <a :href="link.url">{{ link.text }}</a>
          </li>
        </ul>
      </div>

      <!-- Support links -->
      <div class="col-12 col-sm-6 col-lg-2">
        <h6 class="footer-heading">الدعم الفني</h6>

        <ul class="footer-links">
          <li v-for="link in supportLinks" :key="link.text">
            <a :href="link.url">{{ link.text }}</a>
          </li>
        </ul>
      </div>

      <!-- Contact -->
      <div class="col-12 col-sm-6 col-lg-2">
        <h6 class="footer-heading">تواصل معنا</h6>

        <div class="contact-phone">
           <span class="phone-icon">
            <i class="fa fa-phone"></i>
           </span> &nbsp;

          <span>{{ phone }}</span>
         
        </div>

        <div class="social-icons">
          <a href="#" class="si-telegram"><i class="fab fa-telegram-plane"></i></a>
          <a href="#" class="si-whatsapp"><i class="fab fa-whatsapp"></i></a>
          <a href="#" class="si-instagram"><i class="fab fa-instagram"></i></a>
          <a href="#" class="si-facebook"><i class="fab fa-facebook-f"></i></a>
        </div>
      </div>

    </div>

    <hr class="footer-divider" />
  </div>

  <div class="footer-bottom">
    جميع الحقوق محفوظة لمنصة المساعد | تصميم و تطوير
    <span>Devnas</span>
  </div>
</footer>
</template>

<script setup>

import logo from "../assets/logo.png"

const phone = "00962787914863"

const mainLinks = [
  { text: "الرئيسية", url: "#" },
  { text: "الدورات", url: "#" },
  { text: "المعلمين", url: "#" },
  { text: "نتائج طلابنا", url: "#" },
  { text: "من نحن", url: "#" },
  { text: "تواصل معنا", url: "#" }
]

const supportLinks = [
  { text: "الشروط والأحكام", url: "#" },
  { text: "دليل المستخدم", url: "#" },
  { text: "الأسئلة الشائعة", url: "#" },
  { text: "تواصل معنا", url: "#" }
]

</script>

<style scoped>

footer {
  background: #181818;
  padding: 60px 0 0;
  border-top: 2px solid #f47c20;
}

/* Logo */
.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.logo-text-wrap {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.footer-desc {
  font-size: 18px;
  color: white;
   line-height: 1.9; 
  margin-bottom: 18px;
   text-align: right; 
  
      font-family: var(--font-primary);
  word-spacing: 1px;


}

.footer-desc-secondary {
  font-size: 18px;
  color: white;
   font-family: var(--font-primary);

   line-height: 1.85; 
  word-spacing: 1px;
   text-align: right; 
}

/* Section titles */
.footer-heading {
  font-size: 17px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 24px;
  padding-bottom: 10px;
     font-family: var(--font-primary);

}

/* Links */
.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 12px;
}

.footer-links a {
  color: #A4A7AE;
  text-decoration: none;
  font-size: 16px;
  transition: color .2s, padding-right .2s;
  display: inline-block;
       font-family: var(--font-primary);

}

.footer-links a:hover {
  color: var(--color-primary);
  padding-right: 6px;
}

.footer-bottom{
  text-align:center;
  color:#9e9e9e;
  padding:20px;
  font-size:14px;
}
.social-icons {
    display: flex;
    gap: 5px;
    flex-wrap: nowrap;
}
.contact-phone span {
    color: white;
}

    .social-icons a {
        width: 42px;
        height: 42px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        color: #fff;
        text-decoration: none;
        transition: transform .2s, opacity .2s;
    }

        .social-icons a:hover {
            transform: translateY(-3px);
            opacity: .85;
        }

.si-telegram {
    background: #FF7C03;
}

.si-whatsapp {
    background: #FF7C03;
}

.si-instagram {
    background: #FF7C03;
}

.si-facebook {
    background: #FF7C03;
}

/* Divider */
.footer-divider {
    border-color: #333;
  
    margin: 40px 0 0;
}

/* Bottom bar */
.footer-bottom {
    background: #111;
    padding: 16px 0;
    font-size: 13px;
    color: #9e9e9e;
    text-align: center;
}

    .footer-bottom span {
        color: #f47c20;
        font-weight: 700;
    }
img{
    width: 258px;
   height: 79px;
}
/* Responsive tweaks */
@media (max-width: 767px) {
    .footer-heading {
        margin-top: 32px;
    }

    .social-icons {
        justify-content: flex-start;
    }

    .contact-phone {
        justify-content: flex-start;
    }
}
.fa-phone{
  color : #ff7c03;
}
</style>