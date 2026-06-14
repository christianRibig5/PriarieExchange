<template>
  <v-container class="mt-10 mb-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12" md="4" class="hidden-sm-and-down">
            <h5>Declined Adverts</h5>
          </v-col>
          <v-col cols="12" md="8" align="left">
            <AdMenu></AdMenu>
          </v-col>
        </v-layout>

        <v-divider></v-divider>

        <!---- List of Saved Items --->
        <v-layout wrap v-if="declinedAds.length >= 1">
          <!------Show when saved item is not empty---->
          <v-col cols="12">
            <v-row wrap>
              <v-col cols="12">
                <v-row wrap v-for="item in declinedAds" :key="item.productId">
                  <v-col cols="12" class="borderLayout">
                    <v-layout wrap>
                      <v-col cols="12" md="3">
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
                          <span style="color:red;">Declined</span>
                          <br />
                          <span style="font-size:12px;">
                            Created on
                            {{
                              item.createdAt | moment("dddd, MMMM Do YYYY")
                            }}</span
                          >
                        </p>
                        <p class="mt-6 hidden-md-and-up">
                          <v-btn
                            color="#FA9600"
                            small
                            dark
                            :to="'/review-product/' + item.productId"
                            >Edit Advert</v-btn
                          >
                        </p>
                        <p class="mt-3 hidden-md-and-up">
                          <v-btn
                            color="red"
                            dark
                            @click="deleteProductDialog(item)"
                            >Delete</v-btn
                          >
                        </p>
                        <p class="mt-3 hidden-md-and-up">
                          <v-btn
                            color="#000000"
                            small
                            dark
                            @click="repostDialog(item)"
                            >Repost Advert</v-btn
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
                            >Edit Advert</v-btn
                          >
                        </p>
                        <p class="mt-3">
                          <v-btn
                            color="red"
                            small
                            dark
                            @click="deleteProductDialog(item)"
                            >Delete</v-btn
                          >
                        </p>
                        <p class="mt-3">
                          <v-btn
                            color="#000000"
                            small
                            dark
                            @click="repostDialog(item)"
                            >Repost Advert</v-btn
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
        <v-layout v-if="declinedAds.length <= 0">
          <v-col cols="12" align="center">
            <p>
              <v-img
                alt="Active Ads"
                class="shrink mr-2"
                contain
                :src="'img/declinedAds.png'"
                transition="scale-transition"
                width="200"
              />
            </p>
            <p>
              Declined adverts will be displayed here, for you to fix.
            </p>
          </v-col>
        </v-layout>
        
         <!-- Dialog Delete Adert --->
         <v-dialog v-model="dialogDelete" width="400">
            <v-card>
              <v-card-text>
                <v-layout>
                  <v-progress-linear
                    color="#FA9600"
                    v-show="loader"
                    :indeterminate="true"
                  ></v-progress-linear>
                </v-layout>
                <v-layout wrap>
                  <v-col cols="12" align="center">
                    <p>Are you sure you want to delete this product?</p>
                    <p>
                      <v-btn
                        small
                        color="#FA9600"
                        dark
                        rounded
                        @click="deleteProduct"
                        >yes</v-btn
                      >
                      <v-btn
                        small
                        color="#000000"
                        dark
                        class="ml-3"
                        rounded
                        @click="dialogDelete = false"
                        >No</v-btn
                      >
                    </p>
                  </v-col>
                </v-layout>
              </v-card-text>
            </v-card>
         </v-dialog>

          <!-- Dialog Repost Adert --->
         <v-dialog v-model="dialogRepostAd" width="400">
            <v-card>
              <v-card-text>
                <v-layout>
                  <v-progress-linear
                    color="#FA9600"
                    v-show="loader"
                    :indeterminate="true"
                  ></v-progress-linear>
                </v-layout>
                <v-layout wrap>
                  <v-col cols="12" align="center">
                    <p>Please be sure you have edited your advert to suit Caj37 Terms & Conditions?</p>
                    <p>
                      <v-btn
                        small
                        color="#FA9600"
                        dark
                        rounded
                        @click="submitRepostAdvert"
                        >repost</v-btn
                      >
                      <v-btn
                        small
                        color="#000000"
                        dark
                        class="ml-3"
                        rounded
                        @click="dialogRepostAd = false"
                        >Cancel</v-btn
                      >
                    </p>
                  </v-col>
                </v-layout>
              </v-card-text>
            </v-card>
          </v-dialog>

          
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import UserMenu from "../../others/UserMenu";
import AdMenu from "../../user/Adverts/AdsMenu.vue";

export default {
  name: "DeclinedAds",
  components: {
    UserMenu,
    AdMenu,
  },
  data: () => ({
    dialogEdit: false,
    dialogDelete: false,
    dialogRepostAd: false,
    loader:false,
    tabs: null,
    e1: 1,
    declinedAds: [],
    userDetails: {},
    product: {
      productId: "",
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

    deleteProductDialog(item) {
      this.dialogDelete = true;
      this.product = item;
    },

    repostDialog(item) {
      this.dialogRepostAd = true;
      this.product = item;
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
            if (element.status == "declined") {
              this.declinedAds.push(element);
            }
          });
        });
    },

    deleteProduct() {
      this.loader = true;
      this.$http
        .delete("https://api.caj37.com/v1/product/" + this.product.productId, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          location.reload();
        });
    },

    submitRepostAdvert() {
      this.loader = true;

      const data = {
        productId: this.product.productId,
        status: "reviewing",
      };

      this.$http
        .post("https://api.caj37.com/v1/update-product-status", data)
        .then(() => {
          location.reload();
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
</style>
