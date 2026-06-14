<template>
  <v-container class="mt-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout mt-3">
        <v-layout wrap>
          <v-col cols="12" class="hidden-sm-and-down">
            <h5>Swap Deals</h5>
          </v-col>
        </v-layout>

        <v-divider></v-divider>

        <!---- List of Saved Items --->
        <v-layout wrap v-if="swapDeals.length >= 1">
          <!------Show when saved item is not empty---->
          <v-col cols="12">
            <v-row wrap>
              <v-col cols="12">
                <v-row wrap v-for="item in swapDeals" :key="item.productId">
                  <v-col cols="12" class="borderLayout">
                    <v-layout wrap>
                      <v-col cols="12" md="3">
                        <v-img
                          alt="Swap Image"
                          class="shrink mr-2"
                          cover
                          v-if="item.SwapProductImages.length >= 1"
                          :src="item.SwapProductImages[0].imageUrl"
                          transition="scale-transition"
                          width="100%"
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <h4>Product Name: {{ item.Product.name }}</h4>
                        <h5 style="color:#FA9600;">
                          Product Price: {{ item.Product.currency
                          }}{{ Number(item.Product.price).toLocaleString() }}
                        </h5>
                        <p class="mt-6">
                          <b>
                            Swapper's Name: {{ item.User.firstName }}
                            {{ item.User.lastName }}
                          </b>
                        </p>

                        <p class="mt-6 mb-10">
                          <v-btn color="#FA9600" dark>
                            <a
                              style="text-decoration:none; color:#ffffff;"
                              :href="'tel:' + item.User.phoneNumber"
                            >
                              Call Swapper
                            </a></v-btn
                          >
                          <v-btn color="green" dark class="ml-5">
                            <a
                              style="text-decoration:none; color:#ffffff;"
                              :href="
                                'https://wa.me/' +
                                  item.User.phoneNumber +
                                  '/?text=Hello, i noticed you bidded for my product ' +
                                  item.Product.name +
                                  ' on https://caj37.com . We can negotiate if you don\'t mind.'
                              "
                              target="_blank"
                            >
                              <v-icon size="30">mdi-whatsapp</v-icon>Chat
                            </a></v-btn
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
        <v-layout v-if="swapDeals.length <= 0">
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
              No Swap on any of your product.
            </p>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import UserMenu from "../others/UserMenu";

export default {
  name: "SwapDeals",
  components: {
    UserMenu,
  },
  data: () => ({
    swapDeals: [],
    userDetails: {},
    userId: "",
    token: "",
  }),
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.setAuthenticatedUser();
    this.fetchUserSwapDeals();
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

    fetchUserSwapDeals() {
      this.$http
        .get("https://api.caj37.com/v1/my-swap-products", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.swapDeals = response.data.data;
          //   response.data.data.forEach((element) => {
          //     if (this.userId !== element.User.userId) {
          //       this.swapDeals.push(element);
          //     }
          //   });
        })
        .catch((error) => {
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
</style>
