<template>
  <v-row>
    <v-col cols="12" class="adminBg">
      <v-layout wrap>
        <v-col cols="6" md="3">
          <v-layout class="box1">
            <v-col cols="12">
              <p class="text-h6 text-white">Total Signup</p>
              <p class="text-h6 text-white">
                <v-icon color="#ffffff">mdi-account-multiple-outline</v-icon>
                <span class="ml-3 text-h5"
                  ><b>{{ Users.length }}</b></span
                >
              </p>
              <p>
                <v-btn depressed color="#ffffff" :to="'/admin/all-users'"
                  >View</v-btn
                >
              </p>
            </v-col>
          </v-layout>
        </v-col>

        <v-col cols="6" md="3">
          <v-layout class="box2">
            <v-col cols="12">
              <p class="text-h6 text-white">All Adverts</p>
              <p class="text-h6 text-white">
                <v-icon color="#ffffff">mdi-account-multiple-outline</v-icon>
                <span class="ml-3 text-h5"
                  ><b>{{ advertLists.videoAdverts.length }}</b></span
                >
              </p>
              <p>
                <v-btn depressed color="#ffffff" :to="'/admin/all-adverts'"
                  >View</v-btn
                >
              </p>
            </v-col>
          </v-layout>
        </v-col>

        <v-col cols="6" md="3">
          <v-layout class="box3">
            <v-col cols="12">
              <p class="text-h6 text-white">Total Products</p>
              <p class="text-h6 text-white">
                <v-icon color="#ffffff">mdi-account-multiple-outline</v-icon>
                <span class="ml-3 text-h5"
                  ><b>{{ Products.length }}</b></span
                >
              </p>
              <p>
                <v-btn depressed color="#ffffff" :to="'/admin/active-products'"
                  >View</v-btn
                >
              </p>
            </v-col>
          </v-layout>
        </v-col>

        <v-col cols="6" md="3">
          <v-layout class="box4">
            <v-col cols="12">
              <p class="text-h6 text-white">All Categories</p>
              <p class="text-h6 text-white">
                <v-icon color="#ffffff">mdi-account-multiple-outline</v-icon>
                <span class="ml-3 text-h5"
                  ><b>{{ categoryLists.length }}</b></span
                >
              </p>
              <p>
                <v-btn depressed color="#ffffff" :to="'/admin/all-categories'"
                  >View</v-btn
                >
              </p>
            </v-col>
          </v-layout>
        </v-col>

        <v-col cols="6" md="3">
          <v-layout class="box2">
            <v-col cols="12">
              <p class="text-h6 text-white">VIP Users</p>
              <p class="text-h6 text-white">
                <v-icon color="#ffffff">mdi-account-multiple-outline</v-icon>
                <span class="ml-3 text-h5"
                  ><b>{{ VIPUsers.length }}</b></span
                >
              </p>
              <p>
                <v-btn depressed color="#ffffff" :to="'/admin/all-users/vips'"
                  >View</v-btn
                >
              </p>
            </v-col>
          </v-layout>
        </v-col>
      </v-layout>

      <v-layout wrap class="mt-5">
        <v-col cols="12" md="4">
          <v-layout class="boxStat">
            <v-col cols="12">
              <v-layout>
                <v-col cols="12">
                  <v-icon color="#2776ED" size="30"
                    >mdi-shopping-outline</v-icon
                  >
                  <span class="ml-5">Active Products</span>
                </v-col>
              </v-layout>
              <v-layout>
                <v-col cols="9">
                  <span class="text-h5 ml-5"
                    ><b>{{ ActiveProducts.length }}</b></span
                  >
                </v-col>
                <v-col cols="3">
                  <v-btn small :to="'/admin/active-products'">
                    <v-icon size="20">mdi-chevron-right</v-icon>
                  </v-btn>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-col>

        <v-col cols="12" md="4">
          <v-layout class="boxStat">
            <v-col cols="12">
              <v-layout>
                <v-col cols="12">
                  <v-icon color="#D89515" size="30"
                    >mdi-timer-sand-complete</v-icon
                  >
                  <span class="ml-5">Review Products</span>
                </v-col>
              </v-layout>
              <v-layout>
                <v-col cols="9">
                  <span class="text-h5 ml-5"
                    ><b>{{ ProductUnderReview.length }}</b></span
                  >
                </v-col>
                <v-col cols="3">
                  <v-btn small :to="'/admin/reviewing-products'">
                    <v-icon size="20">mdi-chevron-right</v-icon>
                  </v-btn>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-col>

        <v-col cols="12" md="4">
          <v-layout class="boxStat">
            <v-col cols="12">
              <v-layout>
                <v-col cols="12">
                  <v-icon color="#BD2121" size="30"
                    >mdi-delete-forever-outline</v-icon
                  >
                  <span class="ml-5">Closed Products</span>
                </v-col>
              </v-layout>
              <v-layout>
                <v-col cols="9">
                  <span class="text-h5 ml-5"
                    ><b>{{ ClosedProducts.length }}</b></span
                  >
                </v-col>
                <v-col cols="3">
                  <v-btn small :to="'/admin/closed-products'">
                    <v-icon size="20">mdi-chevron-right</v-icon>
                  </v-btn>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-col>
      </v-layout>
    </v-col>
  </v-row>
</template>
<script>
export default {
  name: "AdminStatistics",
  data() {
    return {
      Users: [],
      VIPUsers: [],
      Products: [],
      categoryLists: [],
      advertLists: {
        pictureAdverts: [],
        videoAdverts: [],
      },
      isAuth: null,
      userId: "",
      token: "",
      ProductUnderReview: [],
      DeclinedProducts: [],
      ClosedProducts: [],
      ActiveProducts: [],
    };
  },
  created() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.fetchUsers();
    this.fetchProducts();
    this.getCategories();
    this.getAdverts();
  },
  methods: {
    fetchUsers() {
      this.$http
        .get("https://api.caj37.com/v1/users", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.Users = response.data.data;
          response.data.data.forEach((element) => {
            if (element.isVIP == true) {
              this.VIPUsers.push(element);
            }
          });
        });
    },

    fetchProducts() {
      this.$http
        .get("https://api.caj37.com/v1/products", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.Products = response.data.data;
          response.data.data.forEach((element) => {
            if (element.status == "active") {
              this.ActiveProducts.push(element);
            }
            if (element.status == "reviewing") {
              this.ProductUnderReview.push(element);
            }
            if (element.status == "closed") {
              this.ClosedProducts.push(element);
            }
            if (element.status == "declined") {
              this.DeclinedProducts.push(element);
            }
          });
        });
    },

    getCategories() {
      this.$http
        .get("https://api.caj37.com/v1/product-categories", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.categoryLists = response.data.data;
        });
    },

    getAdverts() {
      this.$http
        .get("https://api.caj37.com/v1/all-adverts", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.advertLists = response.data.data;
        });
    },
  },
};
</script>
<style scoped>
.adminBg {
  background: #e5e5e5;
}

.boxStat {
  background: #ffffff;
  border: 1px solid #ffffff;
  box-sizing: border-box;
  border-radius: 10px;
  padding: 10px;
}

.box1 {
  background: linear-gradient(
    109.34deg,
    #d89515 12.27%,
    #d68f15 15.18%,
    #bd2121 62.99%
  );
  border: 1px solid #000000;
  box-sizing: border-box;
  border-radius: 10px;
  padding: 10px;
}

.box2 {
  background: linear-gradient(
    109.34deg,
    #000000 12.28%,
    rgba(39, 118, 237, 0.96) 62.99%
  );
  border: 1px solid #000000;
  box-sizing: border-box;
  border-radius: 10px;
  padding: 10px;
}

.box3 {
  background: linear-gradient(109.34deg, #72bd61 15.18%, #111212 62.99%);
  border: 1px solid #000000;
  box-sizing: border-box;
  border-radius: 10px;
  padding: 10px;
}

.box4 {
  background: linear-gradient(109.34deg, #d89515 15.18%, #111212 62.99%);
  border: 1px solid #000000;
  box-sizing: border-box;
  border-radius: 10px;
  padding: 10px;
}
</style>
