<template>
  <v-container class="mt-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12" class="hidden-sm-and-down">
            <h5>Product Bids</h5>
          </v-col>
        </v-layout>

        <v-divider></v-divider>

        <!---- List of Saved Items --->
        <v-layout wrap v-if="productBids.length >= 1">
          <!------Show when saved item is not empty---->
          <v-col cols="12">
            <v-row wrap>
              <v-col cols="12">
                <v-row wrap v-for="item in productBids" :key="item.productId">
                  <v-col cols="12" class="borderLayout">
                    <v-layout wrap>
                      <v-col cols="12" md="3">
                        <v-img
                          alt="Bid Image"
                          class="shrink mr-2"
                          cover
                          v-if="item.Product.ProductImages.length >= 1"
                          :src="item.Product.ProductImages[0].imageUrl"
                          transition="scale-transition"
                          width="200"
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <h4>{{ item.Product.name }}</h4>
                        <h5 style="color:#FA9600;">
                          {{ item.Product.currency
                          }}{{ Number(item.Product.price).toLocaleString() }}
                        </h5>
                        <p class="mt-6">
                          <b>
                            Bidder's Name: {{ item.Bidder.firstName }}
                            {{ item.Bidder.lastName }}
                            <br />
                            Bidder's Price:
                            <span style="color:#FA9600;">
                              {{ item.Product.currency
                              }}{{ Number(item.amount).toLocaleString() }}</span
                            >
                            <br />
                            Bidding Date:
                            {{ item.createdAt | moment("dddd, MMMM Do YYYY") }}
                          </b>
                        </p>

                        <p class="mt-6 mb-10 hidden-md-and-up">
                          <v-btn color="#FA9600" dark>
                            <a
                              style="text-decoration:none; color:#ffffff;"
                              :href="'tel:' + item.Bidder.phoneNumber"
                            >
                              Call Bider
                            </a></v-btn
                          >
                          <v-btn color="green" dark class="ml-5">
                            <a
                              style="text-decoration:none; color:#ffffff;"
                              :href="
                                'https://wa.me/' +
                                  item.Bidder.phoneNumber +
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
                      <v-col cols="12" md="2" class="hidden-sm-and-down">
                        <p class="mt-6">
                          <v-btn color="#FA9600" dark>
                            <a
                              style="text-decoration:none; color:#ffffff;"
                              :href="'tel:' + item.Bidder.phoneNumber"
                              >Call Bider</a
                            ></v-btn
                          >
                        </p>
                        <p>
                          <v-btn color="green" dark>
                            <a
                              style="text-decoration:none; color:#ffffff;"
                              :href="
                                'https://wa.me/' +
                                  item.Bidder.phoneNumber +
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
        <v-layout v-if="productBids.length <= 0">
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
              No Bid on any of your product.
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
  name: "ProductBids",
  components: {
    UserMenu,
  },
  data: () => ({
    productBids: [],
    userDetails: {},
    userId: "",
    token: "",
  }),
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.setAuthenticatedUser();
    this.fetchUserProductBids();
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

    fetchUserProductBids() {
      this.$http
        .get("https://api.caj37.com/v1/get-my-bids", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.productBids = response.data.data;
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
