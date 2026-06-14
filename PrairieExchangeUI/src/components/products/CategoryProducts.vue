<template class="rowBg">
  <v-container
    fluid
    class="rowBg"
    style="margin-top:70px; padding:0px !important"
  >
    <v-row>
      <v-col cols="12">
        <v-layout>
          <v-progress-linear
            color="#000000"
            v-show="searchLoader"
            :indeterminate="true"
          ></v-progress-linear>
        </v-layout>

        <v-layout wrap>
          <v-col col="12" md="3">
            <v-layout wrap>
              <v-expansion-panels focusable>
                <v-expansion-panel>
                  <v-expansion-panel-header
                    >Filter by Sub Categories</v-expansion-panel-header
                  >
                  <v-expansion-panel-content>
                    <v-layout>
                      <v-col cols="12" wrap>
                        <v-btn
                          text
                          block
                          v-for="cat in subCategories"
                          :key="cat.productSubCategoryId"
                          color="#000000"
                          @click="fetchSubCatProducts(cat.productSubCategoryId)"
                        >
                          {{ cat.name }}
                        </v-btn>
                      </v-col>
                    </v-layout>
                  </v-expansion-panel-content>
                </v-expansion-panel>
              </v-expansion-panels>
            </v-layout>
          </v-col>

          <v-col cols="12" md="9">
            <v-layout wrap>
              <v-col cols="12">
                <h4>Found {{ subCatProducts.Products.length }} Product(s)</h4>
              </v-col>
            </v-layout>
            <v-layout
              wrap
              v-for="product in subCatProducts.Products"
              :key="product.productSubCategoryId"
              class="mt-2"
            >
              <v-col cols="4" align="center">
                <router-link
                  style="text-decoration:none;"
                  :to="{
                    name: 'singleProduct',
                    params: {
                      productCatName: product.name,
                      productId: product.productId,
                      product: product,
                    },
                  }"
                >
                  <v-img
                    :src="product.ProductImages[0].imageUrl"
                    alt="product"
                    contain
                    class="productImg"
                  >
                  </v-img>
                </router-link>
              </v-col>
              <v-col cols="8" style="background:#ffffff;border-radius:10px;">
                <span>{{ product.name }}</span
                ><br />
                <span class="mt-3" style="color:#FA9600">
                  {{ product.currency
                  }}{{ Number(product.price).toLocaleString() }}
                </span>
                <br class="hidden-sm-and-down" />
                <span class="hidden-sm-and-down">
                  Description: {{ product.description }}
                </span>
                <br />
                <span>
                  <v-icon>mdi-map-marker</v-icon>
                  {{ product.city }}, {{ product.state }},
                  {{ product.country }}
                </span>
                <v-row wrap>
                  <v-col cols="7">
                    <v-btn
                      outlined
                      color="#FA9600"
                      small
                      :to="{
                        name: 'singleProduct',
                        params: {
                          productCatName: product.name,
                          productId: product.productId,
                          product: product,
                        },
                      }"
                    >
                      Make an Offer
                    </v-btn>
                  </v-col>
                  <v-col cols="5">
                    <v-btn
                      small
                      color="#000000"
                      dark
                      class="mr-1"
                      v-if="isAuth"
                      @click="saveItem(product)"
                    >
                      save
                    </v-btn>
                    <v-btn
                      small
                      dark
                      color="#000000"
                      class="mr-1"
                      v-if="!isAuth"
                      @click="errorInSaving"
                    >
                      save
                    </v-btn>
                  </v-col>
                </v-row>
              </v-col>
            </v-layout>
          </v-col>
        </v-layout>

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
                      O0ps! So sorry you can't save the item without signing in.
                      Please sign up to save items on Caj37.
                    </v-col>
                  </v-layout>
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
export default {
  name: "categoryProducts",

  data() {
    return {
      dialogError: false,
      errorMessage: "",
      isAuth: null,
      subCatProducts: {
        Products: [],
      },
      min: 10000,
      max: 1000000,
      range: [10000, 25000000],
      searchLoader: false,
      searchItem: "",
      subCategories: [],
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
      this.fetchSubCategoryProducts();
    },
  },

  created() {
    this.isAuth = this.$auth.isAuthenticated();
    this.fetchCategoryProducts();
  },
  methods: {
    fetchCategoryProducts() {
      this.$http
        .get(
          "https://api.caj37.com/v1/product-category/" +
            this.$route.params.productCategoryId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          this.CatProducts = response.data.data;
          this.subCategories = response.data.data.ProductSubCategories;
        });
    },

    fetchSubCatProducts(productSubCategoryId) {
      this.$http
        .get(
          "https://api.caj37.com/v1/product-sub-category/" +
            productSubCategoryId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          this.subCatProducts.Products = response.data.data.Products;
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    searchProducts() {
      this.searchLoader = true;
      const searchData = {
        name: this.searchItem,
      };

      this.$http
        .post("https://api.caj37.com/v1/search-products-by-name", searchData)
        .then((response) => {
          this.searchLoader = false;
          this.subCatProducts.Products = response.data.data;
          localStorage.setItem(
            "searchedProducts",
            JSON.stringify(response.data.data)
          );
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    searchByPrice() {
      this.searchLoader = true;
      this.subCatProducts.Products = [];
      const searchData = {
        minimum: this.min,
        maximum: this.max,
      };

      this.$http
        .post("https://api.caj37.com/v1/search-products-by-amount", searchData)
        .then((response) => {
          this.searchLoader = false;
          this.subCatProducts.Products = response.data.data;
          localStorage.setItem(
            "searchedProducts",
            JSON.stringify(response.data.data)
          );
        })
        .catch((error) => {
          console.log(error.response);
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
          this.categories = response.data.data;
        });
    },

    saveItem(item) {
      console.log(item);
      this.dialogErrorMessage = false;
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
}

.sideBg {
  background-color: #ffffff;
  border-radius: 5px;
}

.productImg {
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
}

.productRow {
  background-color: #ffffff;
}

.VIPStyle {
  width: 70px;
  height: auto;
  background-color: #fa9600;
  color: #ffffff;
  padding: 5px;
  border-bottom-right-radius: 5px;
}

.fontStyle {
  font-size: 12px;
}
</style>
