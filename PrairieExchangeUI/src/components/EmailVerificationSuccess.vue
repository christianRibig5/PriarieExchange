<template>
  <v-container fluid style="margin-top:80px; padding:0px !important">
    <v-row class="mb-3">
      <v-col cols="12" align="center" class="pa-8">
        <p>
          <v-img
            alt="System Logo"
            class="shrink mr-2"
            contain
            :src="'img/emailCheck.png'"
            transition="scale-transition"
            width="250"
          />
        </p>
        <p>
          Your email verification was succesfully. Please log in to start
          advertizing on Caj37.
        </p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "EmailVerificationSuccess",
  data() {
    return {};
  },
};
</script>
<style scoped></style>
