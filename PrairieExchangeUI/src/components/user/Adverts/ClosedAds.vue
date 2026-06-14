<template>
  <v-container class="mt-10 mb-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12" md="4" class="hidden-sm-and-down">
            <h5>Closed Adverts</h5>
          </v-col>
          <v-col cols="12" md="8" align="left">
            <AdMenu></AdMenu>
          </v-col>
        </v-layout>

        <v-divider></v-divider>

        <!---- List of Saved Items --->
        <v-layout wrap v-if="closedAds.length >= 1">
          <!------Show when saved item is not empty---->
          <v-col cols="12">
            <v-layout>
              <v-progress-linear
                color="#000000"
                v-show="loader"
                :indeterminate="true"
              ></v-progress-linear>
            </v-layout>
            <v-row wrap>
              <v-col cols="12">
                <v-row wrap v-for="item in closedAds" :key="item.productId">
                  <v-col cols="12" class="borderLayout">
                    <v-layout wrap>
                      <v-col cols="12" md="3">
                        <!-- <v-img
                          alt="Active Ads"
                          class="shrink mr-2"
                          contain
                          v-if="item.ProductImages.length >= 1"
                          :src="item.ProductImages[0].imageUrl"
                          transition="scale-transition"
                          width="200"
                        /> -->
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
                      <v-col cols="12" md="8">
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
                          <span style="font-size:12px;color:red;"
                            >Closed on
                            {{
                              item.updatedAt | moment("dddd, MMMM Do YYYY")
                            }}</span
                          >
                        </p>
                        <p class="mt-3">
                          <v-btn
                            color="red"
                            dark
                            @click="deleteAd(item.productId)"
                            >Delete</v-btn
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
        <v-layout v-if="closedAds.length <= 0">
          <v-col cols="12" align="center">
            <p>
              <v-img
                alt="Active Ads"
                class="shrink mr-2"
                contain
                :src="'img/closedAds.png'"
                transition="scale-transition"
                width="200"
              />
            </p>
            <p>
              You have no closed adverts.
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
  name: "ClosedAds",
  components: {
    UserMenu,
    AdMenu,
  },
  data: () => ({
    dialogEdit: false,
    loader: false,
    tabs: null,
    e1: 1,
    closedAds: [],
    userDetails: {},
    systemSetting: {
      systemCurrency: "₦",
    },
    userId: "",
    token: "",
  }),
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.setAuthenticatedUser();
    this.fetchUserProducts();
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
        });
    },

    fetchUserProducts() {
      this.$http
        .get("https://api.caj37.com/v1/user-products", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          response.data.data.forEach((element) => {
            if (element.status == "closed") {
              this.closedAds.push(element);
            }
          });
        });
    },

    deleteAd(productId) {
      this.loader = true;
      this.$http
        .delete("https://api.caj37.com/v1/product/" + productId, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          location.reload();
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
</style>
