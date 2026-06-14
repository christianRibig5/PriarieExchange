<template>
  <v-container fluid class="rowBg mb-10">
    <v-row>
      <v-col cols="12" align="center">
        <span style="font-size:22px;"><b>MOST RECENT PRODUCTS</b></span>
      </v-col>
    </v-row>

    <v-layout class="mt-3" v-if="isOnline">
      <v-col cols="12" align="center">
        <v-progress-circular
          class="mt-10"
          :size="50"
          v-show="responseLoader"
          color="grey"
          :indeterminate="true"
        ></v-progress-circular>
      </v-col>
    </v-layout>

    <v-layout class="mt-3" v-if="!isOnline">
      <v-col cols="12" align="center">
         <v-layout wrap>
            <v-col cols="12">
              <v-layout wrap>
                <v-col cols="12" align="center">
                  <v-icon color="red" size="60">mdi-alert-circle</v-icon>
                </v-col>
              </v-layout>

              <v-layout wrap>
                <v-col cols="12" align="center">
                  <h4> No Internet Connectivity</h4>
                  <a href="/">
                  <v-btn dense rounded outlined >Refresh</v-btn>
                  </a>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
      </v-col>
    </v-layout>

    <v-row v-if="todaysDeals.length >= 1">
      <v-col cols="6" md="3" v-for="(deal, index) in todaysDeals.slice(0,16)" :key="index">
        <router-link
          style="text-decoration:none;"
          :to="{
            name: 'singleProduct',
            params: {
              productCatName: deal.ProductSubCategory.name,
              productId: deal.productId,
              product: deal,
            },
          }"
        >
          <v-img
            :src="deal.ProductImages[0].imageUrl"
            alt="product"
            cover
            class="productImg"
            height="160"
            width="100%"
          >
            <template v-slot:placeholder>
              <v-row class="fill-height ma-0" align="center" justify="center">
                <v-img
                  src="img/placeholder.png"
                  alt="product"
                  cover
                  class="productImg"
                  height="160"
                  width="100%"
                />
              </v-row>
            </template>
            <v-layout>
              <v-col cols="6" align="left">
                <span class="VIPStyle" v-if="deal.isVIP == true">VIP</span>
              </v-col>
              <v-col cols="6" align="right">
                <v-img
                  :src="'img/logo.png'"
                  alt="logo"
                  width="50%"
                  height="30"
                />
              </v-col>
            </v-layout>
          </v-img>
        </router-link>
        <v-layout wrap class="productRow">
          <v-col cols="12">
            <span class="fontStyle"> {{ deal.name }} </span> <br />

            <span
              style="font-size: 12px;color:#ED573B"
              v-if="deal.currency !== 'NGN'"
            >
              {{ deal.currency }}{{ Number(deal.price).toLocaleString() }}
            </span>
            <span
              style="font-size: 12px;color:#ED573B"
              v-if="deal.currency == 'NGN'"
            >
              ₦{{ Number(deal.price).toLocaleString() }}
            </span>
            <br />
             <span class="fontStyle">{{ deal.city }} </span> <br />
          </v-col>
        </v-layout>
        <v-layout wrap class="productRow">
          <v-col cols="5" class="mt-2">
            <v-btn
              small
              outlined
              color="#ED573B"
              v-if="isAuth"
              v-show="deal.saved == false"
              @click="saveItem(deal)"
            >
              save
            </v-btn>
            <v-btn
              small
              outlined
              class="mr-1"
              v-if="isAuth"
              v-show="deal.saved == true"
              disabled
            >
              saved
            </v-btn>
            <v-btn
              small
              outlined
              color="#ED573B"
              class="mr-1"
              v-if="!isAuth"
              @click="errorInSaving"
            >
              save
            </v-btn>
          </v-col>
          <v-col cols="2">
            <v-btn
              small
              fab
              dark
              color="#fa9600"
              :href="'tel:' + deal.User.phoneNumber"
            >
              <v-icon size="20">mdi-phone</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="4" class="mt-2" v-if="deal.isSwappable == true">
            <v-btn  outlined text
              color="#ED573B" dark small>
                      <v-icon>mdi-swap-horizontal-variant</v-icon> <br/><span style="font-size:10px;">Swap</span>
                    </v-btn>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>

    <v-row v-if="todaysDeals.length >= 1">
      <v-col cols="12" align="center">
        <v-btn dark color="#fa9600" to="/shop-products">View All</v-btn>
      </v-col>
    </v-row>

    <v-row wrap v-if="showEmpty">
      <v-col cols="12" align="center">
        <v-img
          alt="Active Ads"
          class="shrink mr-2"
          contain
          :src="'img/referalImg.png'"
          transition="scale-transition"
          width="200"
        />
        <h5>No Products available</h5>
      </v-col>
    </v-row>

    <v-dialog v-model="dialogError" width="400">
      <v-card>
        <v-card-text>
          <v-layout wrap>
            <v-col cols="12">
              <v-layout wrap>
                <v-col cols="12" align="center">
                  <v-icon color="red" size="40">mdi-alert-circle</v-icon>
                </v-col>
              </v-layout>

              <v-layout wrap>
                <v-col cols="12" align="center">
                  O0ps! So sorry you can't save the item without logging in.
                  Please sign up to save items on Caj37.
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-card-text>
      </v-card>
    </v-dialog>

    <v-dialog v-model="dialogErrorMessage" width="400">
      <v-card>
        <v-card-text>
          <v-layout wrap>
            <v-col cols="12">
              <v-layout wrap>
                <v-col cols="12" align="center">
                  <v-icon color="red" size="40">mdi-alert-circle</v-icon>
                </v-col>
              </v-layout>

              <v-layout wrap>
                <v-col cols="12" align="center">
                  {{ errorMessage }}
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  name: "TodayDeals",
  data() {
    return {
      dialogError: false,
      dialogErrorMessage: false,
      todaysDeals: [],
      errorMessage: "",
      savedData: {
        productId: "",
        userId: "",
      },
      userFavourites: [],
      isAuth: null,
      token: "",
      responseLoader: true,
      showEmpty: false,
    };
  },
  created() {
    this.fetchProducts();
    this.isAuth = this.$auth.isAuthenticated();
    this.token = localStorage.getItem("token");
    this.savedData.userId = localStorage.getItem("userId");
    if (this.isAuth) {
      this.fetchUserFavouriteProducts();
    } else {
      this.fetchProducts();
    }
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
  methods: {
    fetchProducts() {
      this.todaysDeals = [];
      this.$http.get("https://api.caj37.com/v1/products").then((response) => {
        this.responseLoader = false;
        if (response.data.data.length <= 0) {
          this.responseLoader = false;
          this.showEmpty = true;
        }
        let allproducts = [];
        allproducts = response.data.data.reverse();
        allproducts.sort((a, b) => b.isVIP - a.isVIP);

        allproducts.forEach((element) => {
          if (element.status == "active") {
            const foundItem = this.userFavourites.findIndex((saveditem) => {
              return element.productId == saveditem.Product.productId;
            });

            if (foundItem == -1) {
              element.saved = false;
            } else {
              element.saved = true;
            }

            this.todaysDeals.push(element);
          }
        });
      });
    },

    fetchUserFavouriteProducts() {
      this.$http
        .get(
          "https://api.caj37.com/v1/get-favourites/" + this.savedData.userId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          console.log(response);
          this.userFavourites = response.data.data;
          this.fetchProducts();
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    saveItem(item) {
      this.dialogError = false;
      this.errorMessage = "";

      const data = {
        productId: item.productId,
      };

      this.$http
        .post("https://api.caj37.com/v1/add-favourite", data, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.fetchUserFavouriteProducts();
        })
        .catch((error) => {
          console.log(error.response);
          this.dialogErrorMessage = true;
          this.errorMessage = error.response.data.data;
        });
    },
    errorInSaving() {
      this.dialogError = true;
    },
  },
};
</script>
<style scoped>
.rowBg {
  background-color: #f6f6f6;
  margin-bottom: 100px !important;
}

.col-12 {
  padding: 5px !important;
}

.col-6 {
  padding: 10px !important;
}

.productImg {
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  height: 200px;
}

.productRow {
  background-color: #ffffff;
}

.VIPStyle {
  width: 35px;
  height: auto;
  background-color: #fa9600;
  color: #ffffff;
  padding: 1px;
  border-bottom-right-radius: 5px;
}

.fontStyle {
  font-size: 12px;
}

a {
  text-decoration:none;
}
</style>
