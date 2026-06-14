<template>
  <v-container fluid>
    <v-row class="mb-3">
      <v-col cols="12" md="4">
        <v-row
          style="
              background: url('https://res.cloudinary.com/caj37-com/image/upload/v1642818569/caj37/advert/slider-06_mplfcr.jpg')
              no-repeat center right fixed !important;
              -webkit-background-size: cover;
              -moz-background-size: cover;
              -o-background-size: cover;
              height:200px;
              border-radius:10px;
          "
        >
          <div style="margin-top:70px;" align="center" justify="center">
            <v-dialog v-model="dialogAdvertVideo" persistent max-width="1000">
              <template v-slot:activator="{ on, attrs }">
                <v-btn text v-bind="attrs" v-on="on">
                  <v-icon color="#ffffff" size="60">mdi-play-circle</v-icon>
                </v-btn>
              </template>
              <v-card>
                <v-card-text>
                  <v-row>
                    <v-col cols="12">
                      <v-btn
                        icon
                        color="#000000"
                        @click="dialogAdvertVideo = false"
                      >
                        <v-icon>mdi-close</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="12" md="8">
                      <iframe
                        class="responsive-iframe"
                        width="560"
                        height="415"
                        :src="videoAdSource[0].link"
                        frameborder="0"
                        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen
                      ></iframe>
                      <!-- <v-layout wrap>
                        <v-col cols="7">
                          <span>{{ videoSource.adTitle }}</span>
                          <br />
                          <span>created on: {{ videoSource.created_at }}</span>
                        </v-col>
                        <v-col cols="5" align="right">
                          <v-layout wrap>
                            <v-col cols="6">
                              <v-btn text>
                                <v-icon size="20">mdi-thumb-up-outline</v-icon>
                                <span class="ml-2" style="font-size:15px;">
                                  {{ videoSource.likes }}</span
                                >
                              </v-btn>
                            </v-col>
                            <v-col cols="6">
                              <v-btn text>
                                <v-icon size="20" color="red"
                                  >mdi-thumb-down-outline</v-icon
                                >
                                <span class="ml-2" style="font-size:15px;">
                                  {{ videoSource.dislikes }}</span
                                >
                              </v-btn>
                            </v-col>
                          </v-layout>
                        </v-col>
                      </v-layout> -->
                    </v-col>

                    <v-divider class="hidden-md-and-up mt-8"></v-divider>

                    <v-col cols="12" md="4">
                      <v-row>
                        <h6>Related Video Ads</h6>
                      </v-row>
                      <v-row>
                        <v-col
                          cols="12"
                          v-for="videolink in videoAdSource"
                          :key="videolink.videoAdvertId"
                        >
                          <iframe
                            class="responsive-iframeSm"
                            width="250"
                            height="200"
                            :src="videolink.link"
                            frameborder="0"
                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                            allowfullscreen
                          ></iframe>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                </v-card-text>
              </v-card>
            </v-dialog>
          </div>
        </v-row>
      </v-col>

      <!--- IMage Ads are shown here-->
      <v-col cols="12" md="8">
        <v-carousel
          cycle
          hide-delimiter-background
          delimiter-icon="mdi-minus"
          :show-arrows="false"
          height="200"
        >
          <v-carousel-item
            v-for="(item, i) in imageAds"
            :key="i"
            :src="item.imageUrl"
            reverse-transition="fade-transition"
            transition="fade-transition"
            cover
          >
          </v-carousel-item>
        </v-carousel>
      </v-col>

      <!--- Client form to request an Ad --->
      <!-- <v-col cols="12" md="2">
        <v-row class="addAdStyle">
          <p style="font-size:18px; color:#ffffff;" align="center">
            Got something to sell?
          </p>
          <v-layout wrap>
            <v-col cols="12" align="center">
              <v-btn fab color="#000000" :to="'/post/items/' + this.userId"
                ><v-icon size="80" color="#ffffff"
                  >mdi-plus-circle</v-icon
                ></v-btn
              >
            </v-col>
          </v-layout>
          <p style="font-size:18px; color:#ffffff;" align="center">
            Post an advert now
          </p>
        </v-row>
      </v-col> -->
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "AdvertView",
  data() {
    return {
      dialogAdvertVideo: false,
      userId: "",
      isAuth: null,
      videoAdSource: [
        {
          link: "",
        },
      ],
      imageAds: [],
    };
  },
  watch: {
    $route: function() {
      if (!this.$auth.getToken()) {
        this.isAuth = false;
      } else {
        this.isAuth = true;
      }
    },
  },
  created() {
    this.userId = localStorage.getItem("userId");
    this.getVideoAds();
    this.getImageAds();
  },
  methods: {
    getVideoAds() {
      this.$http
        .get("https://api.caj37.com/v1/video-adverts")
        .then((response) => {
          this.videoAdSource = response.data.data;
        });
    },

    getImageAds() {
      this.$http
        .get("https://api.caj37.com/v1/picture-adverts")
        .then((response) => {
          this.imageAds = response.data.data;
        });
    },
  },
};
</script>
<style scoped>
.responsive-iframe {
  position: relative;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 85%;
}

.responsive-iframeSm {
  position: relative;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 90%;
}

.addAdStyle {
  background: linear-gradient(180deg, #faae2c 0%, rgba(53, 52, 50, 0.83) 100%);
  border-radius: 5px;
}
</style>
