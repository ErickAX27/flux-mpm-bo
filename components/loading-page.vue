<template>
  <div class="loading-overlay">
    <div class="loading-logo">
      <div class="dot dot-1" />
      <div class="dot dot-2" />
      <div class="dot dot-3" />
      <div class="main-rect">
        <div class="main-rect-corner" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style lang="scss">
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(20, 18, 22, 0.85); // Fondo oscuro translúcido
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}
.loading-logo {
  display: flex;
  align-items: center;
  gap: 2.5rem;
}
.dot {
  width: 48px;
  height: 36px;
  background: #ff6a00;
  border-radius: 8px;
  margin: 0 0.2rem;
  opacity: 0.85;
  animation: bounce 1.2s infinite;
}
.dot-1 { animation-delay: 0s; }
.dot-2 { animation-delay: 0.2s; }
.dot-3 { animation-delay: 0.4s; }

@keyframes bounce {
  0%, 100% { transform: translateY(0); opacity: 0.85; }
  50% { transform: translateY(-18px); opacity: 1; }
}

.main-rect {
  width: 120px;
  height: 72px;
  background: #ff6a00;
  border-radius: 18px;
  position: relative;
  box-shadow: 0 0 0 6px #FE9D00 inset;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  animation: pop 1.2s infinite;
  animation-delay: 0.6s;
}
@keyframes pop {
  0%, 100% { transform: scale(1); box-shadow: 0 0 0 6px #ffb733 inset; }
  50% { transform: scale(1.08); box-shadow: 0 0 0 12px #ffb733 inset; }
}
.main-rect-corner {
  width: 18px;
  height: 10px;
  background: #ffffff;
  border-radius: 4px;
  position: absolute;
  top: 10px;
  right: 10px;
  opacity: 0.85;
}
</style>
