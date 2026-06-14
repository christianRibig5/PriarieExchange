<template class="rowBg">
  <v-container
    fluid
    class="rowBg"
    style="margin-top:70px; padding:0px !important"
  >
    <v-row class="mb-10">
      <v-col cols="12" class="mb-5">
        <v-layout wrap>
          <v-col cols="12" md="8" offset-md="2" align="center">
            <v-text-field
              solo
              dense
              v-model="searchItem"
              label="What product are you looking for?"
              append-icon="mdi-magnify"
              @keyup.enter="searchProducts"
            ></v-text-field>
          </v-col>
        </v-layout>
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
                    >Filter by Price</v-expansion-panel-header
                  >
                  <v-expansion-panel-content>
                    <v-layout>
                      <v-range-slider
                        v-model="range"
                        :max="max"
                        :min="min"
                        hide-details
                        class="align-center"
                      >
                        <template v-slot:prepend>
                          <v-layout wrap>
                            <v-col cols="12">
                              <v-layout>
                                <v-text-field
                                  :value="range[0]"
                                  class="mt-0 pt-0"
                                  hide-details
                                  single-line
                                  type="number"
                                  style="width: 60px"
                                  @change="$set(range, 0, $event)"
                                ></v-text-field>
                              </v-layout>
                              <v-layout class="mt-2">
                                <label>
                                  {{ Number(range[0]).toLocaleString() }}
                                </label>
                              </v-layout>
                            </v-col>
                          </v-layout>
                        </template>
                        <template v-slot:append>
                          <v-layout wrap>
                            <v-col cols="12">
                              <v-layout>
                                <v-text-field
                                  :value="range[1]"
                                  class="mt-0 pt-0"
                                  hide-details
                                  single-line
                                  type="number"
                                  style="width: 60px"
                                  @change="$set(range, 1, $event)"
                                ></v-text-field>
                              </v-layout>
                              <v-layout class="mt-2">
                                <label>
                                  {{ Number(range[1]).toLocaleString() }}
                                </label>
                              </v-layout>
                            </v-col>
                          </v-layout>
                        </template>
                      </v-range-slider>
                    </v-layout>
                    <v-layout>
                      <v-col cols="12" align="center">
                        <v-btn
                          small
                          depressed
                          color="#FA9600"
                          dark
                          @click="searchByPrice"
                          >Search</v-btn
                        >
                      </v-col>
                    </v-layout>
                  </v-expansion-panel-content>
                </v-expansion-panel>

                <v-expansion-panel>
                  <v-expansion-panel-header
                    >Filter by Country/State</v-expansion-panel-header
                  >
                  <v-expansion-panel-content>
                    <v-layout class="mt-3">
                      <v-select
                        :items="country"
                        label="Select country"
                        v-model="selectedCountry"
                        solo
                        required
                        item-text="name"
                        @change="searchByCountry"
                      ></v-select>
                    </v-layout>
                    <v-layout>
                      <v-select
                        :items="states"
                        label="Select State"
                        v-model="selectedState"
                        solo
                        item-text="name"
                        @change="searchByState"
                      ></v-select>
                    </v-layout>
                  </v-expansion-panel-content>
                </v-expansion-panel>
              </v-expansion-panels>
            </v-layout>
          </v-col>

          <v-col cols="12" md="9">
            <v-layout wrap>
              <v-col cols="12">
                <h4>Found {{ products.length }} Product(s)</h4>
              </v-col>
            </v-layout>
            <v-layout
              wrap
              v-for="product in products"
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
                <span
                  class="mt-3"
                  style="font-size: 12px;color:#FA9600"
                  v-if="product.currency !== 'NGN'"
                >
                  {{ product.currency
                  }}{{ Number(product.price).toLocaleString() }}
                </span>
                <span
                  style="font-size: 12px;color:#FA9600"
                  v-if="product.currency == 'NGN'"
                >
                  ₦{{ Number(product.price).toLocaleString() }}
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
                      O0ps! So sorry you can't save the item without logging in.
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
  name: "Search",
  data() {
    return {
      dialogError: false,
      errorMessage: "",
      isAuth: null,
      searchItem: "",
      products: [],
      min: 10000,
      max: 1000000,
      range: [10000, 25000000],
      searchLoader: false,
      country: [],
      states: [],
      selectedState: "",
      selectedCountry: "",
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

  mounted() {
    this.isAuth = this.$auth.isAuthenticated();
    this.getCountries();
    this.fetchSearchedProducts();
  },

  methods: {
    fetchSearchedProducts() {
      const productData = JSON.parse(localStorage.getItem("searchedProducts"));

      productData.forEach((element) => {
        if (element.status == "active") {
          this.products.push(element);
        }
      });
    },

    getCountries() {
      this.$http
        .get("https://api.caj37.com/v1/countries", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.country = response.data.data;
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

          let allproducts = [];
          allproducts = response.data.data;
          allproducts.sort((a, b) => b.isVIP - a.isVIP);

          allproducts.forEach((element) => {
            if (element.status == "active") {
              this.products.push(element);
            }
          });
          localStorage.setItem(
            "searchedProducts",
            JSON.stringify(this.products)
          );
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    searchByPrice() {
      this.searchLoader = true;
      this.products = [];

      const searchData = {
        minimum: this.min,
        maximum: this.max,
      };

      this.$http
        .post("https://api.caj37.com/v1/search-products-by-amount", searchData)
        .then((response) => {
          this.searchLoader = false;
          response.data.data.forEach((element) => {
            if (element.status == "active") {
              this.products.push(element);
            }
          });

          localStorage.setItem(
            "searchedProducts",
            JSON.stringify(this.products)
          );
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    searchByCountry(evt) {
      this.searchLoader = true;
      this.Products = [];
      const searchData = {
        country: this.selectedCountry,
      };

      this.$http
        .post("https://api.caj37.com/v1/products-by-country", searchData)
        .then((response) => {
          this.searchLoader = false;

          let allproducts = [];
          allproducts = response.data.data.reverse();
          allproducts.sort((a, b) => b.isVIP - a.isVIP);

          allproducts.forEach((element) => {
            if (element.status == "active") {
              this.Products.push(element);
            }
          });

          localStorage.setItem(
            "searchedProducts",
            JSON.stringify(this.Products)
          );

          this.country.forEach((element) => {
            if (element.name == evt) {
              this.states = element.States;
            }
          });
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    searchByState() {
      this.searchLoader = true;
      this.products = [];
      const searchData = {
        state: this.selectedState,
      };

      this.$http
        .post("https://api.caj37.com/v1/products-by-state", searchData)
        .then((response) => {
          this.searchLoader = false;
          let allproducts = [];
          allproducts = response.data.data.reverse();
          allproducts.sort((a, b) => b.isVIP - a.isVIP);

          allproducts.forEach((element) => {
            if (element.status == "active") {
              this.products.push(element);
            }
          });

          localStorage.setItem(
            "searchedProducts",
            JSON.stringify(this.Products)
          );
        })
        .catch((error) => {
          console.log(error.response);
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
