<template>
  <v-container fluid style="margin-top:70px; padding:0px !important">
    <AllProducts></AllProducts>
  </v-container>
</template>

<script>
import AllProducts from "./products/AllProducts";

export default {
  name: "StoresPage",

  components: {
    AllProducts,
  },

  data: () => ({}),
};
</script>

<style scoped></style>
