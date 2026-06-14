<template>
  <v-row>
    <v-col cols="12" md="3">
      <AdminMenu></AdminMenu>
    </v-col>
    <v-col cols="12" md="9" class="adminBg">
      <!---Product Statistics starts here --->
      <v-layout wrap class="mt-5">
        <v-col cols="6" md="3">
          <v-layout class="boxStat">
            <v-col cols="12">
              <v-layout>
                <v-col cols="12">
                  <h5>
                    Active
                  </h5>
                </v-col>
              </v-layout>
              <v-layout>
                <v-col cols="7">
                  <span class="text-h5"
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

        <v-col cols="6" md="3">
          <v-layout class="boxStat">
            <v-col cols="12">
              <v-layout>
                <v-col cols="12">
                  <h5>
                    Reviewing
                  </h5>
                </v-col>
              </v-layout>
              <v-layout>
                <v-col cols="7">
                  <span class="text-h5"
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

        <v-col cols="6" md="3">
          <v-layout class="boxStat">
            <v-col cols="12">
              <v-layout>
                <v-col cols="12">
                  <h5>Declined</h5>
                </v-col>
              </v-layout>
              <v-layout>
                <v-col cols="7">
                  <span class="text-h5"
                    ><b>{{ DeclinedProducts.length }}</b></span
                  >
                </v-col>
                <v-col cols="3">
                  <v-btn small :to="'/admin/declined-products'">
                    <v-icon size="20">mdi-chevron-right</v-icon>
                  </v-btn>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-col>

        <v-col cols="6" md="3">
          <v-layout class="boxStat">
            <v-col cols="12">
              <v-layout>
                <v-col cols="12">
                  <h5>Closed</h5>
                </v-col>
              </v-layout>
              <v-layout>
                <v-col cols="7">
                  <span class="text-h5"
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
      <!---Product Statistics Ends here --->

      <v-layout wrap>
        <v-col cols="12">
          <v-layout wrap class="whiteBg">
            <v-col cols="12">
              <v-layout wrap>
                <h5>Products Under Review</h5>
              </v-layout>

              <v-layout wrap>
                <v-col cols="12" align="center" class="text-success">
                  <h5>{{ message }}</h5>
                </v-col>
              </v-layout>

              <v-layout>
                <v-progress-linear
                  color="#000000"
                  v-show="loader"
                  :indeterminate="true"
                ></v-progress-linear>
              </v-layout>

              <v-layout wrap>
                <v-col cols="12">
                  <v-simple-table>
                    <template v-slot:default>
                      <thead>
                        <tr>
                          <th class="text-left">
                            Product Name
                          </th>
                          <th class="text-left">
                            Product Price
                          </th>
                          <th class="text-left">
                            Product Category
                          </th>
                          <th class="text-left">
                            Seller's Name
                          </th>
                          <th class="text-left">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="item in ProductUnderReview"
                          :key="item.productId"
                        >
                          <td>{{ item.name }}</td>
                          <td>
                            {{ item.currency
                            }}{{ Number(item.price).toLocaleString() }}
                          </td>
                          <td>{{ item.ProductSubCategory.name }}</td>
                          <td>
                            {{ item.User.lastName }} {{ item.User.firstName }}
                          </td>
                          <td>
                            <v-layout wrap>
                              <v-col cols="6">
                                <v-btn small @click="openSingleProduct(item)"
                                  >View</v-btn
                                >
                              </v-col>
                            </v-layout>
                          </td>
                        </tr>

                        <v-dialog
                          v-model="dialogSingleProduct"
                          width="600"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h6 grey lighten-2">
                              <span> Admin Product Review</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="dialogSingleProduct = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12">
                                  <v-layout>
                                    <v-col cols="12">
                                      <v-carousel
                                        cycle
                                        height="300"
                                        hide-delimiters
                                      >
                                        <v-carousel-item
                                          v-for="(image,
                                          i) in singleProduct.ProductImages"
                                          :key="i"
                                          :src="image.imageUrl"
                                        ></v-carousel-item>
                                      </v-carousel>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                              <v-layout wrap>
                                <v-col cols="12">
                                  <span
                                    ><b>Product Name:</b>
                                    {{ singleProduct.name }}</span
                                  ><br />
                                  <span
                                    ><b>Product Price:</b>
                                    {{ singleProduct.currency
                                    }}{{
                                      Number(
                                        singleProduct.price
                                      ).toLocaleString()
                                    }} </span
                                  ><br />
                                  <span
                                    ><b>Product Description:</b>
                                    {{ singleProduct.description }}</span
                                  ><br />
                                  <span
                                    ><b>Product Current Address:</b>
                                    {{ singleProduct.address }},
                                    {{ singleProduct.city }},
                                    {{ singleProduct.state }},
                                    {{ singleProduct.country }}</span
                                  ><br />
                                  <span
                                    ><b>Product Status:</b>
                                    {{ singleProduct.status }}</span
                                  ><br />
                                </v-col>
                              </v-layout>
                              <v-divider></v-divider>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  <b>Product Properties</b>
                                </v-col>
                              </v-layout>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  <v-simple-table>
                                    <template v-slot:default>
                                      <tbody>
                                        <tr
                                          v-for="item in singleProduct.ProductFormDetails"
                                          :key="item.productId"
                                        >
                                          <td>{{ item.title }}</td>
                                          <td>{{ item.value }}</td>
                                        </tr>
                                      </tbody>
                                    </template>
                                  </v-simple-table>
                                </v-col>
                              </v-layout>
                              <v-divider></v-divider>
                              <v-layout wrap>
                                <v-progress-linear
                                  class="mt-3"
                                  color="#7CBF46"
                                  v-show="loader"
                                  :indeterminate="true"
                                ></v-progress-linear>
                              </v-layout>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  <v-btn
                                    dense
                                    color="#FA9600"
                                    dark
                                    rounded
                                    v-if="singleProduct.status != 'active'"
                                    @click="
                                      approveProduct(singleProduct.productId)
                                    "
                                    >Approve</v-btn
                                  >
                                  <v-btn
                                    dense
                                    color="#000000"
                                    dark
                                    rounded
                                    v-if="singleProduct.status != 'declined'"
                                    @click="
                                      declineProduct(singleProduct.productId)
                                    "
                                    >Decline</v-btn
                                  >
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>
                      </tbody>
                    </template>
                  </v-simple-table>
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
import AdminMenu from "../others/AdminMenu";
export default {
  name: "AdminProducts",
  components: {
    AdminMenu,
  },
  data() {
    return {
      dialogSingleProduct: false,
      loader: false,
      singleProduct: {},
      userId: "",
      token: "",
      ProductUnderReview: [],
      DeclinedProducts: [],
      ClosedProducts: [],
      ActiveProducts: [],
      message: "",
    };
  },
  created() {
    this.setAuthenticatedUser();
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.fetchProducts();
  },
  methods: {
    setAuthenticatedUser() {
      this.$http
        .get(
          "https://api.caj37.com/v1/user/" + localStorage.getItem("userId"),
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          if (response.data.data.Role.name !== "admin") {
            this.$router.push({
              path: "/",
            });
          }
        });
    },
    fetchProducts() {
      this.ActiveProducts = [];
      this.ProductUnderReview = [];
      this.ClosedProducts = [];
      this.DeclinedProducts = [];
      this.$http
        .get("https://api.caj37.com/v1/products", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response.data.data);
          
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
    openSingleProduct(item) {
      console.log(item);
      this.singleProduct = item;
      this.dialogSingleProduct = true;
    },

    approveProduct(productId) {
      this.loader = true;
      this.message = "";

      const data = {
        productId: productId,
        status: "active",
      };

      this.$http
        .post("https://api.caj37.com/v1/update-product-status", data)
        .then(() => {
          this.loader = false;
          this.dialogSingleProduct = false;
          this.message = "Product approved successfully";
          this.fetchProducts();
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    declineProduct(productId) {
      this.loader = true;
      this.message = "";
      const data = {
        productId: productId,
        status: "declined",
      };

      this.$http
        .post("https://api.caj37.com/v1/update-product-status", data)
        .then(() => {
          this.dialogSingleProduct = false;
          this.loader = false;
          this.message = "Product declined successfully";
          this.fetchProducts();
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
.adminBg {
  background: #e5e5e5;
}

.whiteBg {
  background: #ffffff;
  box-sizing: border-box;
  border-radius: 10px;
  padding: 10px;
}

.buttonStyle {
  width: auto;
  height: auto;
  background: linear-gradient(192.88deg, #111212 43.53%, #fa9600 90.69%);
  border-radius: 10px;
  color: #ffffff !important;
  font-size: 14px;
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
