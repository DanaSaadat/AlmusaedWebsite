<template>
  <section class="features-section">
    <div class="container">
      <div class="row gy-4 gx-0">

        <div
          v-for="(feature, index) in features"
          :key="index"
          class="col-12 col-md-6 col-lg feature-card feature-divider"
        >
          <div class="feature-icon-wrap">
            <img :src="feature.icon" />
          </div>

          <div class="feature-title">
            {{ feature.title }}
          </div>

          <div class="feature-desc">
            {{ feature.desc }}
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import Explanationclasses from '../assets/Explanationclasses.png'
import Zoomclasses from '../assets/Zoomclasses.png'
import IconAlmulazem from '../assets/IconAlmulazem.png'
import IconContinuousfollowup from '../assets/IconContinuousfollow-up.png'
import IconExpertteachers from '../assets/IconExpertteachers.png'

const features = [
  {
    title: "حصص شرح",
    icon: Explanationclasses,
    desc: "تحتوي على شرح المادة بكل جزئياتها وفق خطة الوزارة المعتمدة نبسط فيها المعقد ونحثث الفهم الكامل.. حصص متاحة دائماَ في أي وقت ومن أي مكان"
  },
  {
    title: "حصص الزووم",
    icon: Zoomclasses,
    desc: "تأتي لتكمل عملية التعليم بعد حصص الشرح لتوضيح أي معلومة, للإجابة على أي استفسار ولنعزز من خلالها الفهم والإستعياب"
  },
  {
    title: "الملازم",
    icon: IconAlmulazem,
    desc: "نلتزم بخطة وتعليمات وزارة التربية والتعليم ضمن ملازم خاصة تحتوي كل شيء تحتاجه من تدريبات وتمارين وأسئلة وزارية سابقة"
  },
  {
    title: "متابعة مستمرة",
    icon: IconContinuousfollowup,
    desc: "لنتأكد من تقدم الطالب بشكل دقيق مع تحليل نقاط القوة والضعف وتقديم خطة للإدارة الوقت الدراسي بشكل فعال وناجح"
  },
  {
    title: "معلمون خبراء",
    icon: IconExpertteachers,
    desc: "نضم نخبة من المعلمين ذوي الخبرة يقدمون شروحات دقيقة ومبسطة وإجابات فورية وإرشادات مهنية لتطوير فهم الطالب"
  }
]
</script>

<style scoped>
.features-section {
  background: #222;
  padding: 60px 0;
}

.feature-card {
  text-align: center;
  padding: 28px 20px;
  transition: transform .25s;
}

.feature-card:hover {
  transform: translateY(-6px);
}

.feature-icon-wrap {
  width: 64px;
  height: 64px;
  background: rgba(249,115,22,.15);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 18px;
}

.feature-icon-wrap img {
  width: 32px;
}

.feature-title {
  color: #fff;
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 12px;
  font-family: var(--font-primary);
}

.feature-desc {
  color: white;
  font-size: 15px;
  line-height: 1.8;
    font-family: var(--font-primary);

}

.feature-divider {
  border-right: 1px solid rgba(255,255,255,.1);
}



.cat-card {
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  transition: transform .3s, box-shadow .3s;
}
</style>
