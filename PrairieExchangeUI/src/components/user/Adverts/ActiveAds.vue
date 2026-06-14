<template>
  <v-container class="mt-10 mb-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12" md="4" class="hidden-sm-and-down">
            <h5>My Adverts</h5>
          </v-col>
          <v-col cols="12" md="8" align="left">
            <AdMenu></AdMenu>
          </v-col>
        </v-layout>

        <v-divider></v-divider>

        <!---- List of Saved Items --->
        <v-layout wrap v-if="activeAds.length >= 1">
          <!------Show when saved item is not empty---->
          <v-col cols="12">
            <v-row wrap>
              <v-col cols="12">
                <v-row wrap v-for="item in activeAds" :key="item.productId">
                  <v-col cols="12" class="borderLayout">
                    <v-layout wrap>
                      <v-col
                        cols="12"
                        md="3"
                        v-if="item.ProductImages.length >= 1"
                      >
                        <v-carousel
                          cycle
                          height="auto"
                          hide-delimiters
                          :show-arrows="false"
                        >
                          <v-carousel-item
                            v-for="(image, i) in item.ProductImages"
                            :key="i"
                            :src="image.imageUrl"
                          ></v-carousel-item>
                        </v-carousel>
                      </v-col>
                      <v-col cols="12" md="6">
                        <h4>{{ item.name }}</h4>
                        <h5
                          style="color:#FA9600;"
                          v-if="item.currency !== 'NGN'"
                        >
                          {{ item.currency
                          }}{{ Number(item.price).toLocaleString() }}
                        </h5>
                        <h5
                          style="color:#FA9600;"
                          v-if="item.currency == 'NGN'"
                        >
                          ₦{{ Number(item.price).toLocaleString() }}
                        </h5>
                        <p>
                          Created on
                          {{ item.createdAt | moment("dddd, MMMM Do YYYY") }}
                        </p>
                        <p class="VIPStyle" v-if="item.isVIP == true">
                          Boosted until {{ productBoost.endDate }}
                        </p>
                        <p class="mt-6 hidden-md-and-up">
                          <v-btn
                            color="#FA9600"
                            small
                            dark
                            :to="'/review-product/' + item.productId"
                            >view Advert</v-btn
                          >
                        </p>
                        <p
                          class="mt-2 hidden-md-and-up"
                          v-if="productBoost.number >= 1"
                        >
                          <v-btn
                            color="#000000"
                            small
                            dark
                            v-if="item.isVIP == true"
                            @click="boostAd(item.productId)"
                            >Boost Ad</v-btn
                          >
                        </p>
                        <p class="mt-2 hidden-md-and-up">
                          <v-btn
                            color="red"
                            small
                            dark
                            @click="closeAd(item.productId)"
                            >Close Ad</v-btn
                          >
                        </p>
                      </v-col>
                      <v-col cols="12" md="2" class="hidden-sm-and-down">
                        <p class="mt-6">
                          <v-btn
                            color="#FA9600"
                            small
                            dark
                            :to="'/review-product/' + item.productId"
                            >view Advert</v-btn
                          >
                        </p>
                        <p class="mt-2" v-if="productBoost !== {}">
                          <v-btn
                            color="#000000"
                            small
                            dark
                            v-if="item.isVIP == true"
                            @click="boostAd(item.productId)"
                            >Boost Ad</v-btn
                          >
                        </p>
                        <p class="mt-2">
                          <v-btn
                            color="red"
                            small
                            dark
                            @click="closeAd(item.productId)"
                            >Close Ad</v-btn
                          >
                        </p>
                      </v-col>
                    </v-layout>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-col>
        </v-layout>
        <v-layout v-if="activeAds.length <= 0">
          <v-col cols="12" align="center">
            <p>
              <v-img
                alt="Active Ads"
                class="shrink mr-2"
                contain
                :src="'img/activeAds.png'"
                transition="scale-transition"
                width="200"
              />
            </p>
            <p>
              You have no adverts yet. Create a new advert now!
            </p>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import UserMenu from "../../others/UserMenu";
import AdMenu from "../../user/Adverts/AdsMenu.vue";

export default {
  name: "ActiveAds",
  components: {
    UserMenu,
    AdMenu,
  },
  data: () => ({
    dialogEdit: false,
    tabs: null,
    e1: 1,
    activeAds: [],
    userDetails: {},
    userId: "",
    token: "",
    productBoost: {},
  }),
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.setAuthenticatedUser();
    this.fetchUserProducts();
    this.fetchProductBoost();
  },
  methods: {
    setAuthenticatedUser() {
      this.$http
        .get("https://api.caj37.com/v1/user/" + this.userId, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.userDetails = response.data.data;
          this.$auth.setAuthenticatedUser(response);
        })
        .catch((error) => {
          console.log(error);
          //this.logoutUser();
        });
    },

    fetchUserProducts() {
      this.activeAds = [];
      this.$http
        .get("https://api.caj37.com/v1/user-products", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          response.data.data.forEach((element) => {
            if (element.status == "active") {
              this.activeAds.push(element);
            }
          });
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    fetchProductBoost() {
      this.productBoost = {};
      this.$http
        .get("https://api.caj37.com/v1/get-my-product-boost", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.productBoost = response.data.data;
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    boostAd(productId) {
      this.loader = true;
      const data = {
        productId: productId,
      };

      this.$http
        .post("https://api.caj37.com/v1/subscribe", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.fetchUserProducts();
          this.loader = false;
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    closeAd(productId) {
      this.loader = true;
      const data = {
        productId: productId,
        status: "closed",
      };

      this.$http
        .post("https://api.caj37.com/v1/update-product-status", data)
        .then(() => {
          this.fetchUserProducts();
          this.loader = false;
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },
  },
};
</script>
<style scoped>
.borderLayout {
  border: 1px solid #c4c4c4;
  border-radius: 10px;
}

.VIPStyle {
  color: green;
  height: auto;
  padding: 5px;
  border-bottom-right-radius: 5px;
}
</style>
