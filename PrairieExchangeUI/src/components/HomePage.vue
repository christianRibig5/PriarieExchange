<template>
  <v-container fluid style="margin-top:70px; padding:0px !important">
    <SlideCarouselSm
      class="hidden-md-and-up"
      v-if="slides.length >= 1"
    ></SlideCarouselSm>
    <SlideCarouselMd
      class="hidden-sm-and-down"
      v-if="slides.length >= 1"
    ></SlideCarouselMd>
    <VideoAdvertView></VideoAdvertView>
    <TodayDeals></TodayDeals>
  </v-container>
</template>

<script>
import SlideCarouselSm from "./others/SlideCarouselSm.vue";
import SlideCarouselMd from "./others/SlideCarouselMd.vue";
import TodayDeals from "./products/TodayDeals";
import VideoAdvertView from "./others/VideoAdvertView.vue";

export default {
  name: "HomePage",

  components: {
    SlideCarouselSm,
    SlideCarouselMd,
    TodayDeals,
    VideoAdvertView,
  },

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
