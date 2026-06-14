<template class="hidden-md-and-up" style="margin-top:1px;">
    <v-carousel cycle :show-arrows="false" hide-delimiters height="auto">
      <v-carousel-item
        v-for="(item, i) in slides"
        :key="i"
        :src="item.imageUrl"
        interval="6000"
        transition="fade"
        contain
        reverse-transition="fade"
      >
      </v-carousel-item>
    </v-carousel>
</template>

<script>
export default {
  name: "SlideCarouselSm",
  data() {
    return {
      slides: [],
    };
  },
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
