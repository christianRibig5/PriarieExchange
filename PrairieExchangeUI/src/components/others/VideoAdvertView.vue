<template>
  <v-row>
    <v-col cols="12" md="5" v-if="isOnline">
          <v-row 
          align="center"
          justify="center"
          v-if="videoAdSource.length >= 1">
                      <v-col
                        cols="12"
                        v-for="videolink in videoAdSource"
                        :key="videolink.videoAdvertId"
                      >
                        <iframe
                          class="responsive-iframeSm"
                          style="height:250px;border-radius:10px;"
                          width="250"
                          :src="videolink.link"
                          frameborder="0"
                          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                          allowfullscreen
                        ></iframe>
                      </v-col>
                    </v-row>
    </v-col>

    <!--list of categories --->
    <v-col cols="12" md="7" class="rowBg mt-3">
      <v-layout wrap>
        <v-col cols="12">
          <v-layout wrap>
            <v-col
              cols="3"
              md="2"
              class="ml-4"
              align="center"
              style="border:1px solid #c4c4c4; background-color:#ffffff; border-radius:5px;padding:3px !important; margin:10px;"
            >
              <p class="mt-3">
                <v-btn fab color="#fd7e14" :to="'/post/items/' + this.userId"
                  ><v-icon size="30" color="#ffffff"
                    >mdi-plus-circle</v-icon
                  ></v-btn
                >
              </p>
              <p style="font-size:10px;">
                Post Ad
              </p>
            </v-col>

            <v-col
              cols="3"
              md="2"
              class="ml-4"
              align="center"
              style="border:1px solid #c4c4c4; background-color:#ffffff; border-radius:5px;padding:3px !important; margin:10px;"
            >
              <p class="mt-3">
                <v-btn fab color="#fd7e14" to="/travel-and-tours"
                  ><v-icon size="30" color="#ffffff"
                    >mdi-airport</v-icon
                  ></v-btn
                >
              </p>
              <p style="font-size:10px;">
                Travel $ Tours
              </p>
            </v-col>

            <v-col
              cols="3"
              md="2"
              class="ml-4"
              align="center"
              v-for="(item, index) in categories"
              :key="index"
              style="border:1px solid #c4c4c4;background-color:#ffffff; border-radius:5px;padding:3px !important; margin:10px;"
            >
              <router-link
                style="text-decoration:none; color:#000000;"
                :to="'/category/products/' + item.productCategoryId"
              >
                <p class="mt-3">
                  <v-img
                    :src="item.imageUrl"
                    alt="product"
                    contain
                    height="40px"
                    class="productImg"
                  />
                  <!-- <v-btn fab color="#fd7e14"  :to="'/category/products/' + item.productCategoryId">
                    <v-icon size="30" color="#ffffff">
                      {{item.imageUrl}}
                    </v-icon>
                  </v-btn> -->
                </p>
                <p style="font-size:10px;">
                  {{ item.name }}
                </p>
              </router-link>
            </v-col>

            <v-col
              cols="3"
              md="2"
              class="ml-3"
              align="center"
              style="border:1px solid #c4c4c4; background-color:#ffffff; border-radius:5px;padding:3px !important; margin:10px;"
            >
              <p>
                <v-btn fab color="#fd7e14" to="/loan-request/"
                  ><v-icon size="30" color="#ffffff"
                    >mdi-swap-vertical-circle</v-icon
                  ></v-btn
                >
              </p>
              <p style="font-size:10px;">
                Apply for a Loan
              </p>
            </v-col>
          </v-layout>
        </v-col>
      </v-layout>
    </v-col>
  </v-row>
</template>

<script>
export default {
  name: "VideoAdvertView",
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
      categories: [],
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
    this.getCategories();
  },
  methods: {
    getVideoAds() {
      this.$http
        .get("https://api.caj37.com/v1/video-adverts")
        .then((response) => {
          this.videoAdSource = response.data.data;
        });
    },
    getCategories() {
      this.$http
        .get("https://api.caj37.com/v1/product-categories")
        .then((response) => {
          this.categories = response.data.data;
        });
    },
  },
};
</script>
<style scoped>
.rowBg {
  background-color: #f6f6f6;
  margin-bottom: 100px !important;
  border-radius: 10px;
}

.responsive-iframe {
  position: relative;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 85%;
}

.productImg {
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  height: 200px;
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
