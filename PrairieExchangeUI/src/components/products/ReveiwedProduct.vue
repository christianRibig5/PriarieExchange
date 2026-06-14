<template class="rowBg">
  <v-container
    fluid
    class="rowBg"
    style="margin-top:70px; padding:0px !important"
  >
    <v-row>
      <v-col cols="12">
        <v-row>
          <!-- Right Side Layout-->
          <v-col cols="12" md="8">
            <v-layout wrap class="mb-3">
              <v-col cols="11" offset="1" class="sideBg">
                <v-layout wrap>
                  <v-col cols="12" md="10">
                    <v-carousel cycle height="300" hide-delimiters>
                      <v-carousel-item
                        v-for="(image, i) in product.ProductImages"
                        :key="i"
                        :src="image.imageUrl"
                      ></v-carousel-item>
                    </v-carousel>
                  </v-col>
                  <v-col cols="12" md="2" class="hidden-sm-and-down">
                    <v-layout
                      v-for="(image, i) in product.ProductImages"
                      :key="i"
                    >
                      <v-col cols="12">
                        <v-img
                          alt="Product Listing"
                          :src="image.imageUrl"
                          transition="scale-transition"
                          width="100%"
                          height="100%"
                        />
                      </v-col>
                    </v-layout>
                  </v-col>

                  <v-col cols="12" md="2" class="hidden-md-and-up">
                    <v-layout>
                      <v-col
                        cols="3"
                        v-for="(image, i) in product.ProductImages"
                        :key="i"
                      >
                        <v-img
                          alt="Product Listing"
                          :src="image.imageUrl"
                          transition="scale-transition"
                          width="100%"
                        />
                      </v-col>
                    </v-layout>
                  </v-col>
                </v-layout>

                <v-layout wrap>
                  <v-col cols="12">
                    <h2>
                      {{ product.name }}
                    </h2>
                    <p>
                      <span>
                        <v-icon>mdi-clock-time-five-outline</v-icon>
                        Posted
                        {{ product.createdAt | moment("from", true) }} ago</span
                      >
                      <br />
                      <span>
                        <v-icon>mdi-map-marker</v-icon>
                        {{ product.address }}, {{ product.city }},
                        {{ product.state }}, {{ product.country }}</span
                      >
                    </p>
                  </v-col>
                </v-layout>
                <v-divider></v-divider>
                <v-layout wrap>
                  <v-col cols="12">
                    <v-expansion-panels focusable>
                      <v-expansion-panel>
                        <v-expansion-panel-header
                          >Product Description</v-expansion-panel-header
                        >
                        <v-expansion-panel-content>
                          {{ product.description }}
                        </v-expansion-panel-content>
                      </v-expansion-panel>

                      <v-expansion-panel>
                        <v-expansion-panel-header
                          >Product Details</v-expansion-panel-header
                        >
                        <v-expansion-panel-content>
                          <v-layout wrap>
                            <v-col cols="12">
                              <v-simple-table dense height="200px">
                                <template v-slot:default>
                                  <tbody>
                                    <tr
                                      v-for="item in product.ProductFormDetails"
                                      :key="item.productFormDetailId"
                                    >
                                      <th>{{ item.title }}</th>
                                      <td>{{ item.value }}</td>
                                    </tr>
                                  </tbody>
                                </template>
                              </v-simple-table>
                            </v-col>
                          </v-layout>
                        </v-expansion-panel-content>
                      </v-expansion-panel>
                    </v-expansion-panels>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>
          </v-col>

          <!-- Left Side Layout-->
          <v-col cols="12" md="4">
            <v-layout class="mb-3">
              <v-col cols="10" offset="1" class="sideBg">
                <h3 v-if="product.currency !== 'NGN'">
                  {{ product.currency
                  }}{{ Number(product.price).toLocaleString() }}
                </h3>
                <h3 v-if="product.currency == 'NGN'">
                  ₦{{ Number(product.price).toLocaleString() }}
                </h3>
              </v-col>
            </v-layout>

            <v-layout class="mb-3">
              <v-col cols="10" offset="1" class="sideBg2">
                <v-layout>
                  <v-col cols="12">
                    <h5 style="color:#ffffff;">Reviewing</h5>
                    <v-layout class="sideBg">
                      <v-col cols="12">
                        Usually product reviews takes between 4 hours for this
                        category
                      </v-col>
                    </v-layout>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>

            <v-layout class="mb-3">
              <v-col cols="10" offset="1" class="sideBg">
                <v-layout>
                  <v-col cols="12">
                    <v-btn
                      outlined
                      color="#fa9600"
                      block
                      :to="'/edit/post/items/' + product.productId"
                    >
                      <v-icon color="#fa9600">mdi-pencil</v-icon> Edit</v-btn
                    >
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>

            <v-layout class="mb-10">
              <v-col cols="10" offset="1" class="sideBg">
                <v-layout>
                  <v-col cols="12">
                    <v-btn
                      outlined
                      color="#0DCE20"
                      block
                      :to="'/post/items/' + this.userId"
                    >
                      Post Similar Ads
                    </v-btn>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "ReviewedProduct",

  data() {
    return {
      showSubmit: false,
      dialogOffer: false,
      startChat: false,
      product: {},
      productId: null,
      userDetails: {},
      systemSetting: {
        systemCurrency: "₦",
      },
      checkbox: false,
      userId: "",
      token: "",
    };
  },
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.productId = this.$route.params.productId;
    this.setAuthenticatedUser();
    this.fetchProductDetails();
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
    fetchProductDetails() {
      this.$http
        .get(
          "https://api.caj37.com/v1/product/" + this.$route.params.productId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          this.product = response.data.data;
        })
        .catch((error) => {
          console.log(error.response);
        });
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

.sideBg2 {
  background-color: #fa9600;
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
