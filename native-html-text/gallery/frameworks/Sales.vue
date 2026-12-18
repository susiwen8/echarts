<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ amount: number }>();
const percent = computed(() => Math.round(props.amount / 10));
</script>

<template>
  <div class="sales">
    <b>{{ amount }}</b>
    <span>{{ percent }}%</span>
  </div>
</template>

<style scoped>
.sales {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 8px;
  background: #d9f8eb;
  color: #00674c;
  font: 600 12px/20px system-ui;
}
.sales b { font-size: 16px }
</style>
