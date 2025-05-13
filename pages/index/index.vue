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
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia animi nam fugit reiciendis perferendis modi provident inventore optio, quibusdam debitis, maxime suscipit rem tempore explicabo officia quod ratione doloribus similique sit deserunt quas illum unde? Alias obcaecati, expedita non modi illum saepe quos deleniti aliquid perspiciatis explicabo, ad repudiandae consequuntur aut nesciunt delectus fugit? Quibusdam consequatur nulla doloremque ipsam saepe qui assumenda eligendi earum voluptatum nostrum debitis, cupiditate quas nisi sit eos! Voluptates, ducimus ad, dolores voluptate aliquam reiciendis rerum doloremque odio aperiam distinctio enim quos vitae alias ex tempora sapiente fuga, dolorum praesentium voluptatum! Aut officia nisi unde quam repellat nesciunt deleniti consequuntur quibusdam voluptas aperiam! Sed incidunt dolor autem eveniet? Velit repellendus quasi vitae quae? Explicabo, sequi eligendi exercitationem voluptate non distinctio perspiciatis officiis. Ipsum maiores nesciunt totam ipsa ad quas veniam amet facere est tempore aspernatur hic corrupti facilis nemo ut quam omnis sint error dolores voluptatem, assumenda quis, doloremque harum pariatur. Dicta dolorem exercitationem cum dolore perspiciatis illo accusamus? Nam id aperiam impedit dolorem sed non, ratione obcaecati et ad optio unde, nihil repellendus quod eum nobis blanditiis mollitia porro sequi. Dolorem voluptatibus sint rerum suscipit voluptas maxime officia, velit, officiis exercitationem incidunt mollitia magnam quos, illo deleniti nostrum at. Ipsa consequuntur deleniti quidem earum! Aperiam, iste consequuntur a officia voluptatem totam voluptate explicabo accusantium dignissimos laudantium omnis officiis vero repudiandae est repellat soluta maiores expedita assumenda atque doloribus. Minima, explicabo maxime facilis quo similique qui nesciunt consequatur quidem quasi quae! Illo explicabo, fugit expedita quo aspernatur amet dolore minima quas a tenetur eveniet veniam sunt eos alias recusandae reprehenderit enim, saepe aliquid consectetur quia? Cumque non ea modi impedit, maxime fugiat fuga eius sunt autem eum et eaque assumenda harum tenetur iste quos ipsum saepe architecto inventore soluta asperiores officiis? Esse ab laborum molestiae ipsam dicta ratione ipsum quos, maiores iure, vel minus impedit exercitationem, architecto voluptas repellendus illo! Minima, asperiores. Pariatur quis aliquam ad at error animi, ab possimus perspiciatis quae voluptatum, dolorem est autem nihil cupiditate harum dolorum? Possimus perferendis eaque at voluptas est assumenda temporibus sed ducimus facere quia! Magnam maiores exercitationem explicabo recusandae iste, quia assumenda excepturi dicta nostrum facere doloremque, laboriosam dolore. Quaerat, provident? Aliquid sed obcaecati animi voluptate totam earum sint nihil laudantium! Sed sapiente iste velit temporibus? Eligendi tempore minus, facere inventore, aperiam ea facilis temporibus optio tempora a pariatur, dolorem nam iure molestias vel consequatur mollitia magni.
        </p>
        <br>
        <NuxtLink to="/other-page">
          Ir a la otra página
        </NuxtLink>
        <br>
        <div class="custom-style-element">
          <div class="icon">
            <svg fill="none" stroke-width="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path
              d="M21 5 2 12.5l7 1M21 5l-2.5 15L9 13.5M21 5 9 13.5m0 0V19l3.249-3.277"
              stroke="#7e61d6"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="stroke-000000"
            ></path></svg>
          </div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis, vero praesentium itaque iure ullam exercitationem provident aliquid sint laborum totam iste molestiae quam voluptatibus error repellendus voluptatem nisi. Facere, quam?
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
