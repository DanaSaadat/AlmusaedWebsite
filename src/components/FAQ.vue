<template>
  <section>
    <div class="faq-card">

      <!-- Header -->
      <div class="faq-header">
        <h1 class="faq-title">
          الأسئلة الشائعة - منصة <span class="highlight">المساعد</span>
        </h1>
        <p class="faq-subtitle">إجابات وافية على أكثر استفساراتكم شيوعًا</p>
      </div>

      <!-- Accordion -->
      <div class="accordion">
        <div
          v-for="(item, index) in faqs"
          :key="index"
          :class="['accordion-item', { 'active-item': openIndex === index }]"
        >
          <h2 class="accordion-header">
            <button
              class="accordion-button"
              :class="{ collapsed: openIndex !== index }"
              type="button"
              @click="toggle(index)"
            >
              <span>{{ index + 1 }}. {{ item.question }}</span>
              <span class="faq-icon">
                {{ openIndex === index ? '−' : '+' }} 
              </span>
            </button>
          </h2>

          <div
            class="accordion-collapse"
            :style="{ height: openIndex === index ? 'auto' : '0', overflow: 'hidden' }"
          >
            <div class="accordion-body">
              {{ item.answer }}
            </div>
          </div>
        </div>
      </div>
      <!-- /accordion -->

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const faqs = [
  {
    question: 'كيف يمكن أن يسهم التعلم الذكي في تحسين تجربة الطلاب؟',
    answer:
      'يعمل التعلم الذكي على تخصيص المحتوى التعليمي وفقًا لاحتياجات كل طالب، مما يُتيح له التعلم بالوتيرة المناسبة له وتلقّي تغذية راجعة فورية تُعزز فهمه وتُحفّزه على التقدم المستمر.',
  },
  {
    question: 'ما هي المزايا الرئيسية التي تقدمها المنصة للمعلمين؟',
    answer:
      'توفر المنصة للمعلمين أدوات متقدمة لمتابعة تقدم الطلاب، وإنشاء محتوى تفاعلي، وتحليل بيانات الأداء لاتخاذ قرارات تربوية أكثر فاعلية.',
  },
  {
    question: 'هل المنصة مناسبة لجميع المراحل الدراسية؟',
    answer:
      'نعم، صُمِّمت المنصة لتلبية احتياجات جميع المراحل الدراسية من الابتدائية حتى الجامعية، مع إمكانية تخصيص المحتوى والأدوات لكل مرحلة.',
  },
  {
    question: 'كيف يمكن التسجيل في المنصة والبدء في الاستخدام؟',
    answer:
      'يمكنك التسجيل بسهولة عبر الموقع الرسمي باستخدام بريدك الإلكتروني، ثم اختيار الخطة المناسبة لك. تستغرق عملية التسجيل أقل من دقيقتين.',
  },
  {
    question: 'هل تتوفر نسخة تجريبية مجانية للمنصة؟',
    answer:
      'نعم، نقدم فترة تجريبية مجانية لمدة 14 يومًا تتيح لك الوصول الكامل إلى جميع ميزات المنصة دون الحاجة إلى إدخال بيانات الدفع.',
  },
  {
    question: 'كيف يتم ضمان أمن وخصوصية بيانات المستخدمين؟',
    answer:
      'نلتزم بأعلى معايير حماية البيانات وفق اللوائح الدولية، ونستخدم تشفيرًا متقدمًا لحماية جميع المعلومات الشخصية وبيانات الاستخدام.',
  },
]

const openIndex = ref(null)

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<style scoped>
.faq-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  padding: 48px 48px 36px;
  margin: 37px auto;
  width: 985px;
}

.faq-header {
  text-align: right;
  margin-bottom: 36px;
}

.faq-title {
     font-size: 40px;
    font-weight: 700;
    color: #1a1a2e;
    line-height: 1.3;
    margin-bottom: 8px;
    font-family: Almarai;
}

.faq-title .highlight {
  color:var(--color-primary);
}

.faq-subtitle {
  color: #1a1a2e;
  font-size: 20px;
  font-weight: 500;
      font-family: var(--font-primary);

}

/* Accordion */
.accordion-item {
  border: none;
  border-top: 1px solid #e5e7eb;
  border-radius: 0 !important;
  background: transparent;
  transition: background 0.25s;
  
  opacity: 0;
  transform: translateY(12px);
  animation: fadeUp 0.4s ease forwards;
}

.accordion-item:last-child {
  border-bottom: 1px solid #e5e7eb;
}

.accordion-item.active-item {
  background: #fff4e0;
  border-radius: 10px !important;
  border-color: transparent !important;
  margin: 4px 0;
}

.accordion-item.active-item + .accordion-item {
  border-top-color: transparent;
}

.accordion-button {
      font-family: Almarai;

  font-weight: 600;
  font-size: 18px;
  color: #1a1a2e;
  background: transparent;
  padding: 20px 12px;
  direction: rtl;
  text-align: right;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  box-shadow: none !important;
  border: none;
}

.accordion-button.collapsed .faq-icon {
  background: transparent;
  border-color: #e5e7eb;
  color: #6b7280;
}
.accordion-button:not(.collapsed){
    background: #fff4e0;
}
.accordion-button .faq-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid #e5e7eb;
  flex-shrink: 0;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  font-weight: 700;
  color: #6b7280;
  line-height: 1;
}

.accordion-button:not(.collapsed) .faq-icon {
  background: #f5a623 !important;
  border-color: #f5a623;
  color: white;
}

.accordion-body {
  font-size: 17px;
  color: #323439;
        font-family: Almarai;

  line-height: 1.8;
  padding: 0 12px 20px;
  text-align: right;
  direction: rtl;
  overflow: hidden;
}

/* Stagger animation */
@keyframes fadeUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.accordion-item:nth-child(1) {
  animation-delay: 0.05s;
}

.accordion-item:nth-child(2) {
  animation-delay: 0.10s;
}

.accordion-item:nth-child(3) {
  animation-delay: 0.15s;
}

.accordion-item:nth-child(4) {
  animation-delay: 0.20s;
}

.accordion-item:nth-child(5) {
  animation-delay: 0.25s;
}

.accordion-item:nth-child(6) {
  animation-delay: 0.30s;
}

/* Responsive */
@media (max-width: 576px) {
  .faq-card {
    padding: 28px 20px 24px;
  }

  .faq-title {
    font-size: 1.5rem;
  }
}
.accordion-button::after{
    display: none;
}



@media only screen and (min-width: 768px) and (max-width: 991.98px) {
.faq-card{
  width: 768px;
}
}
</style>