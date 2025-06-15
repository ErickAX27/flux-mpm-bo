<template>
  <div>
    <NuxtLayout>
      <div class="login-page-wrapper">
        <h1>
          {{ $t('welcome') }}
        </h1>
        <h2>
          {{ $t('welcome') }}
        </h2>
        <h3>
          {{ $t('welcome') }}
        </h3>
        <h4>
          {{ $t('welcome') }}
        </h4>
        <h5>
          {{ $t('welcome') }}
        </h5>
        <h6>
          {{ $t('welcome') }}
        </h6>
        <p>Esta es otra página</p>
        <br>
        <NuxtLink to="/"> Volver a la página principal </NuxtLink>
        <br>
        <div class="custom-style-element">
          <div class="icon">
            <svg
              fill="none"
              stroke-width="1.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21 5 2 12.5l7 1M21 5l-2.5 15L9 13.5M21 5 9 13.5m0 0V19l3.249-3.277"
                stroke="#7e61d6"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="stroke-000000"
              ></path>
            </svg>
          </div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis, vero praesentium
            itaque iure ullam exercitationem provident aliquid sint laborum totam iste molestiae
            quam voluptatibus error repellendus voluptatem nisi. Facere, quam? Lorem ipsum dolor sit
            amet consectetur adipisicing elit. Pariatur, dolore, quis cumque quae amet minima
            provident reiciendis totam voluptatum modi possimus sit iusto beatae optio labore
            perspiciatis ab perferendis dignissimos. Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Voluptatum corporis minus consequuntur eaque nam qui, aliquam culpa ut
            itaque error ratione velit a sapiente fugiat ipsam tempore nobis eius. Deserunt.
          </p>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script>
import controller from './index.controller'
export default controller
</script>

<style lang="scss">
@use './themes/index-light.theme';
@use './themes/index-dark.theme';
</style>

<style lang="scss" scoped>
@use './index.style.scss';
</style>
