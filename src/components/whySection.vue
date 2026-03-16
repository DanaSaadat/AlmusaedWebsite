<template>
  <section class="why-section">
    <div class="container-xl px-4">

      <!-- Heading -->
      <h2 class="section-heading">لماذا المساعد خيارك الأول؟</h2>

      <div class="row align-items-end gx-4 gy-0">

        <!-- Cards Column -->
        <div class="col-lg-8 cards-col">
          <div class="row g-3">
            <div 
              v-for="(card, index) in cards" 
              :key="index" 
              class="col-12 col-sm-4 card-wrap"
            >
              <div class="feature-card1">
                <div class="icon-wrap">
                  <img :src="card.icon" :alt="card.title" />
                </div>
                <h3 class="card-title">{{ card.title }}</h3>
                <p class="card-desc">{{ card.desc }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Person Column -->
        <div class="col-lg-4 person-col pb-0">
          <img :src="personAlmusaed2" class="person-img" alt="Person Image" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import Vector from "../assets/Vector.png"
import SettingIcon from "../assets/SettingIcon.png"

import VolumIcon from "../assets/VolumIcon.png"

import QuestionIcon from "../assets/QuestionIcon.png"

import CheckIcon from "../assets/CheckIcon.png"

import technologyIcon from "../assets/technologyIcon.png"
import personAlmusaed2 from "../assets/personAlmusaed2.png"




// Props or reactive state for dynamic content
const props = defineProps({
  personImage: {
    type: String,
    default: '@personAlmusaed'
  },
  cards: {
    type: Array,
    default: () => [
      { icon: Vector, title: 'تعليم مرن', desc: 'نتيح للطلبة سهولة الوصول للمعلومة في أي وقت وأي مكان لتحقيق الاستفادة الكاملة' },
      { icon: SettingIcon, title: 'جودة عالية', desc: 'فيديوهات بجودة عالية وتواصل مباشر مع الأستاذ لتحقيق الفهم الكامل' },
      { icon: VolumIcon, title: 'صوت واضح', desc: 'دروس مسجلة بصوت واضح ونقي لتسهيل وصول المعلومة' },
      { icon: QuestionIcon, title: 'تبسيط المعلومة', desc: 'نسعى لتبسيط كل المنهاج لتصبح المعرفة سهلة ويسيرة' },
      { icon: CheckIcon, title: 'إلتزام الخطة', desc: 'الإلتزام بخطة الوزارة السنوية والتعليمات الخاصة لكل دفعة بخصوص المنهاج والمواضيع الإثرائية' },
      { icon: technologyIcon, title: 'تقنية عالية', desc: 'منصة متطورة تواكب أحدث التقنيات تضمن لك تجربة سلسة ومريحة' }
    ]
  }
})
</script>

<style scoped>
.why-section {
  background: linear-gradient(135deg, #E86B00 0%, #F58A10 40%, #F07200 70%, #D96200 100%);
  position: relative;
  overflow: hidden;
  padding: 60px 0 70px;
  margin-top: 20px;
}

.section-heading {
  color: white;
  font-size: 36px;
  font-weight: 500;
  text-align: right;
  margin-bottom: 48px;
  padding-right: 210px;
  font-family: var(--font-primary);
}

/* Person Image */
.person-col {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.person-img {
  max-width: 420px;
  object-fit: contain;
  filter: drop-shadow(0 20px 40px rgba(0,0,0,0.25));
  animation: floatUp 0.9s ease both;
}

/* Cards Grid */
.cards-col {
  position: relative;
  z-index: 1;
}

.feature-card1 {
  background: rgba(255,255,255,0.18);
  border: 1.5px solid rgba(255,255,255,0.35);
  border-radius: 18px;
  padding: 26px 22px 22px;
  text-align: center;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition: transform 0.28s ease, background 0.28s ease, box-shadow 0.28s ease;
  animation: fadeInCard 0.6s ease both;
  height: 100%;
}

.feature-card1:hover {
  transform: translateY(-6px) scale(1.02);
  background: rgba(255,255,255,0.26);
}

.card-wrap:nth-child(1) .feature-card1 { animation-delay: 0.10s; }
.card-wrap:nth-child(2) .feature-card1 { animation-delay: 0.20s; }
.card-wrap:nth-child(3) .feature-card1 { animation-delay: 0.30s; }
.card-wrap:nth-child(4) .feature-card1 { animation-delay: 0.40s; }
.card-wrap:nth-child(5) .feature-card1 { animation-delay: 0.50s; }
.card-wrap:nth-child(6) .feature-card1 { animation-delay: 0.60s; }

.icon-wrap {
  width: 35px;
  margin: 0 auto 14px;
}

.card-title {
  color: white;
  font-size: 1.15rem;
  font-weight: 800;
  margin-bottom: 8px;
  direction: rtl;
    font-family: var(--font-primary);

}

.card-desc {
  color: white;
  font-size: 16px;
  line-height: 1.7;
  direction: rtl;
}

/* Animations */
@keyframes fadeInCard {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes floatUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Responsive */
@media (max-width: 991px) {
  .person-col { display: none; }
}

@media (max-width: 575px) {
  .feature-card1 { padding: 20px 14px 18px; }
  .card-title { font-size: 1rem; }
}
</style>