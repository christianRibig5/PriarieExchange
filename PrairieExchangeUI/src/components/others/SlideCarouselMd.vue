<template>
  <v-row wrap class="hidden-sm-and-down">
    <v-col cols="12" style="padding:0px;">
      <v-carousel cycle hide-delimiters :show-arrows="false" height="320">
        <v-carousel-item
          v-for="(item, i) in slides"
          :key="i"
          :src="item.imageUrl"
          reverse-transition="fade-transition"
          transition="fade-transition"
        >
        </v-carousel-item>
      </v-carousel>
    </v-col>
  </v-row>
</template>

<script>
export default {
  name: "SlideCarouselMd",

  data: () => ({
    slides: [],
  }),
  created() {
    this.getImageAds();
  },
  methods: {
    getImageAds() {
      this.$http
        .get("https://api.caj37.com/v1/picture-adverts")
        .then((response) => {
          this.slides = response.data.data;
        });
    },
  },
};
</script>

<style scoped></style>
