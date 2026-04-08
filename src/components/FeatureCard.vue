<template>

<div class="feature-card text-end">

  <!-- <div class="card-icon-wrap ms-auto">
    <i :class="card.icon"></i>
  </div>

  <h5>{{ card.title }}</h5>

  <p>
    {{ card.text }}
  </p> -->
  <div>
                <img :src="card.icon" alt="Card Image" />
              </div>
</div>

</template>

<script setup>

defineProps({
card:Object
})

</script>