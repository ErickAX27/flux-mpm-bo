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

<script setup lang="ts"></script>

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
  @media (max-width: 768px) {
    gap: 1.2rem;
  }
}
.dot {
  width: 7vw;
  max-width: 48px;
  min-width: 28px;
  height: 5vw;
  max-height: 36px;
  min-height: 20px;
  background: #ff6a00;
  border-radius: 8px;
  margin: 0 0.2rem;
  opacity: 0.85;
  animation: bounce 1.2s infinite;
}
@media (max-width: 768px) {
  .dot {
    width: 12vw;
    height: 8vw;
  }
}
.dot-1 {
  animation-delay: 0s;
}
.dot-2 {
  animation-delay: 0.2s;
}
.dot-3 {
  animation-delay: 0.4s;
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
    opacity: 0.85;
  }
  50% {
    transform: translateY(-18px);
    opacity: 1;
  }
}

.main-rect {
  width: 18vw;
  max-width: 120px;
  min-width: 60px;
  height: 11vw;
  max-height: 72px;
  min-height: 36px;
  background: #ff6a00;
  border-radius: 18px;
  position: relative;
  box-shadow: 0 0 0 6px #fe9d00 inset;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  animation: pop 1.2s infinite;
  animation-delay: 0.6s;
}
@media (max-width: 768px) {
  .main-rect {
    width: 30vw;
    height: 18vw;
  }
}
@keyframes pop {
  0%,
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 6px #ffb733 inset;
  }
  50% {
    transform: scale(1.08);
    box-shadow: 0 0 0 12px #ffb733 inset;
  }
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
