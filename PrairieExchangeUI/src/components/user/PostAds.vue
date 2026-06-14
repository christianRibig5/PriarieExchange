<template>
  <v-row wrap style="margin-top:50px;margin-bottom:10px;">
    <v-col cols="12">
      <v-layout wrap>
        <v-col
          cols="10"
          offset="1"
          class="borderLayout mt-3"
          style="background:#FAFAFA !important;"
        >
          <v-layout wrap>
            <v-col cols="12" align="center">
              <h3>Post Ad Content</h3>
            </v-col>
          </v-layout>

          <v-layout wrap>
            <v-col cols="12" align="center">
              <v-stepper v-model="e1">
                <v-stepper-header>
                  <v-stepper-step :complete="e1 > 1" step="1" color="#FA9600">
                    Upload Post Images
                  </v-stepper-step>

                  <v-divider></v-divider>

                  <v-stepper-step :complete="e1 > 2" step="2" color="#FA9600">
                    Product Information
                  </v-stepper-step>

                  <v-divider></v-divider>

                  <v-stepper-step :complete="e1 > 3" step="3" color="#FA9600">
                    Agreement Policy
                  </v-stepper-step>
                </v-stepper-header>

                <v-stepper-items>
                  <v-stepper-content step="1">
                    <v-layout wrap>
                      <v-col cols="12" md="10" offset-md="1" align="left">
                        <p>
                          <span class="text-h5"><b>Add Photo</b></span>
                          <br />
                          Add at least 3 photo for this Category<br />
                          First Picture is the title picture, you can change the
                          order of photo.
                        </p>
                        <v-layout>
                          <v-col cols="12" align="center" justify="center">
                            <v-icon
                              size="100"
                              @click="onPickAvatar"
                              color="#FA9600"
                            >
                              mdi-camera
                            </v-icon>
                            <input
                              type="file"
                              style="display:none;"
                              ref="fileInput"
                              multiple
                              accept="image/*"
                              @change="avatarPicked"
                            />
                            <v-progress-linear
                              class="mt-3"
                              color="#7CBF46"
                              v-show="imageLoader"
                              :indeterminate="true"
                            ></v-progress-linear>
                          </v-col>
                        </v-layout>
                        <v-layout>
                          <v-col cols="12" v-show="preview">
                            <v-layout wrap>
                              <v-col
                                v-for="(image, key) in images"
                                :key="key"
                                cols="12"
                                md="4"
                              >
                                <v-btn
                                  fab
                                  small
                                  color="#000000"
                                  dark
                                  @click="deletePreview(image)"
                                  ><v-icon>mdi-delete-empty</v-icon></v-btn
                                >
                                <v-img
                                  class="centerImg"
                                  contain
                                  :ref="'image'"
                                  height="150"
                                  align="center"
                                >
                                </v-img>
                              </v-col>
                            </v-layout>
                          </v-col>
                        </v-layout>
                      </v-col>
                    </v-layout>

                    <v-layout v-if="images.length >= 1">
                      <v-col cols="12" align="center">
                        <v-btn
                          class="ml-3"
                          color="#FA9600"
                          dark
                          @click="e1 = 2"
                        >
                          Upload
                        </v-btn>
                      </v-col>
                    </v-layout>
                  </v-stepper-content>

                  <v-stepper-content step="2">
                    <v-layout wrap>
                      <v-col cols="12" md="6">
                        <v-select
                          :items="categories"
                          item-text="name"
                          item-value="productCategoryId"
                          outlined
                          label="CATEGORY"
                          required
                          dense
                          @change="getSubCategory"
                        ></v-select>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-select
                          :items="subcategories"
                          item-text="name"
                          item-value="productSubCategoryId"
                          v-model="adData.productSubCategoryId"
                          outlined
                          label="SUB CATEGORY"
                          required
                          dense
                          @change="getSubCategoryFormItems"
                        ></v-select>
                      </v-col>
                    </v-layout>

                    <v-layout wrap>
                      <v-col
                        cols="12"
                        md="6"
                        v-for="(field, index) in categoryFormData"
                        :key="index"
                      >
                        <v-text-field
                          v-if="field.type != 'select'"
                          :type="field.type"
                          :label="field.name"
                          outlined
                          dense
                          @change="(e) => changefield(field, e)"
                        >
                        </v-text-field>
                        <v-select
                          v-if="field.type == 'select'"
                          :items="field.FormValues"
                          :label="field.name"
                          item-text="value"
                          outlined
                          dense
                          @change="(e) => changefield(field, e)"
                        ></v-select>
                      </v-col>
                    </v-layout>

                    <!---  Show inner sub catergoires --->
                    <v-layout wrap>
                      <v-col
                        cols="12"
                        md="6"
                        v-for="(field, index) in subFormItems"
                        :key="index"
                      >
                        <v-text-field
                          v-if="field.type != 'select'"
                          :type="field.type"
                          :label="field.name"
                          outlined
                          dense
                          @change="(e) => changefieldInner(field, e)"
                        >
                        </v-text-field>
                        <v-select
                          v-if="field.type == 'select'"
                          :items="field.SubFormValues"
                          :label="field.name"
                          item-text="value"
                          outlined
                          dense
                          @change="(e) => changefieldInner(field, e)"
                        ></v-select>
                      </v-col>
                    </v-layout>

                    <v-layout wrap>
                      <v-col cols="12" md="6">
                        <label></label>
                        <v-layout wrap>
                          <v-text-field
                            dense
                            v-model="adData.name"
                            label="NAME"
                            hint="Enter Ad name"
                            outlined
                          ></v-text-field>
                        </v-layout>
                      </v-col>

                      <v-col cols="12" md="6">
                        <label></label>
                        <v-layout wrap>
                          <v-select
                            :items="currencies"
                            label="SELECT CURRENCY"
                            prepend-inner-icon="mdi-cash"
                            v-model="adData.currency"
                            dense
                            outlined
                            hint="Select a currency you want to sell this product"
                          ></v-select>
                        </v-layout>
                      </v-col>
                    </v-layout>
                    <v-layout wrap>
                      <v-col cols="12" md="6">
                        <label>
                          {{ adData.currency }}
                          {{ Number(adData.price).toLocaleString() }}
                        </label>
                        <v-layout wrap class="mt-2">
                          <v-text-field
                            v-model="adData.price"
                            label="PRICE"
                            hint="Enter Ad Price"
                            dense
                            outlined
                          ></v-text-field>
                        </v-layout>
                      </v-col>

                      <v-col cols="12" md="6" class="mt-2">
                        <v-layout wrap>
                          <v-switch
                            v-model="adData.isSwappable"
                            color="#FA9600"
                          >
                            <template v-slot:label>
                              <div>
                                Allow swap deal on Ad
                              </div>
                            </template>
                          </v-switch>
                        </v-layout>
                      </v-col>
                    </v-layout>

                    <v-layout wrap>
                      <v-col cols="12">
                        <v-layout wrap>
                          <v-textarea
                            v-model="adData.description"
                            dense
                            label="DESCRIPTION"
                            outlined
                          ></v-textarea>
                        </v-layout>
                      </v-col>
                    </v-layout>

                    <v-layout wrap>
                      <v-col cols="12">
                        <v-text-field
                          dense
                          label="ADDRESS"
                          outlined
                          v-model="adData.address"
                        ></v-text-field>
                      </v-col>
                    </v-layout>
                    <v-layout wrap>
                      <v-col cols="12" md="4">
                        <v-select
                          :items="country"
                          label="SELECT COUNTRY"
                          prepend-inner-icon="mdi-flag"
                          v-model="adData.country"
                          solo
                          required
                          item-text="name"
                          @change="getCountryStates"
                        ></v-select>
                      </v-col>
                      <v-col cols="12" md="4">
                        <v-select
                          :items="states"
                          label="SELECT STATE"
                          v-model="adData.state"
                          solo
                          item-text="name"
                          @change="getStateCities"
                        ></v-select>
                      </v-col>
                      <v-col cols="12" md="4">
                        <v-select
                          :items="cities"
                          v-model="adData.city"
                          label="CITY"
                          solo
                          item-text="name"
                        ></v-select>
                      </v-col>
                    </v-layout>

                    <v-layout>
                      <v-col cols="12" align="center">
                        <v-btn color="#000000" outlined dark @click="e1 = 1">
                          Back
                        </v-btn>

                        <v-btn
                          class="ml-4"
                          color="#FA9600"
                          v-if="nextBtn"
                          dark
                          @click="e1 = 3"
                        >
                          Next
                        </v-btn>
                      </v-col>
                    </v-layout>
                  </v-stepper-content>

                  <v-stepper-content step="3">
                    <v-layout>
                      <v-col cols="12" align="center">
                        <v-layout wrap>
                          <v-col cols="12">
                            <h3>Agreement Policy</h3>
                            <span style="font-size:12px;"
                              >Please read through our Terms and Conditions
                              before submitting your Ad</span
                            >
                          </v-col>
                        </v-layout>

                        <v-layout wrap>
                          <v-col cols="12">
                            <v-switch @change="checkTandC">
                              <template v-slot:label>
                                <div>
                                  <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                      By clicking on the check Box, you accept
                                      the Terms of use, confirm that you will
                                      abide by the safety tips, and declare that
                                      this posting does not include any
                                      prohibited items.
                                      <a
                                        target="_blank"
                                        href="https://caj37.com/#/terms-and-conditions"
                                        @click.stop
                                        v-on="on"
                                        style="color:#FA9600;text-decoration:none;"
                                      >
                                        READ TERMS OF USE.
                                      </a>
                                    </template>
                                  </v-tooltip>
                                </div>
                              </template>
                            </v-switch>
                          </v-col>
                        </v-layout>
                      </v-col>
                    </v-layout>

                    <v-layout color="#BD2121">
                      <v-col cols="12">
                        <h5 class="text-danger">
                          {{ errorMessage }}
                        </h5>
                      </v-col>
                    </v-layout>

                    <v-layout>
                      <v-progress-linear
                        color="#000000"
                        v-show="loader"
                        :indeterminate="true"
                      ></v-progress-linear>
                    </v-layout>

                    <v-layout v-if="loader == false">
                      <v-col cols="12" align="center">
                        <v-btn color="#000000" outlined dark @click="e1 = 2">
                          Back
                        </v-btn>
                        <v-btn
                          class="ml-3"
                          color="#FA9600"
                          dark
                          v-if="TandCChecked"
                          @click="saveProduct"
                        >
                          Post
                        </v-btn>
                      </v-col>
                    </v-layout>

                    <!-- Success Dialog -->
                    <v-dialog v-model="dialogSuccess" width="400" persistent>
                      <v-card>
                        <v-card-title>
                          <v-spacer></v-spacer>
                          <v-btn icon @click="reloadPage">
                            <v-icon>mdi-close</v-icon>
                          </v-btn>
                        </v-card-title>
                        <v-card-text>
                          <v-layout>
                            <v-col cols="11" align="center">
                              <v-icon size="140" color="green"
                                >mdi-checkbox-marked-circle</v-icon
                              >
                              <br />
                              <h5>Product uploaded successfully.</h5>
                              <br />
                              <v-btn
                                dense
                                color="#000000"
                                @click="reloadPage"
                                rounded
                                dark
                                >Add more products</v-btn
                              >
                            </v-col>
                          </v-layout>
                        </v-card-text>
                      </v-card>
                    </v-dialog>
                  </v-stepper-content>
                </v-stepper-items>
              </v-stepper>
            </v-col>
          </v-layout>
        </v-col>
      </v-layout>
    </v-col>
  </v-row>
</template>
<script>
export default {
  name: "PostedAds",
  data: () => ({
    dialogSuccess: false,
    e1: 1,
    userDetails: {},
    categories: [],
    errorMessage: "",
    nextBtn: false,
    subcategories: [],
    userId: "",
    token: "",
    country: [],
    states: [],
    cities: [],
    selectedCountryCode: "",
    systemSetting: {
      systemCurrency: "₦",
    },
    TandCChecked: false,
    images: [],
    productImage: "",
    preview: false,
    imageLoader: false,
    loader: false,
    currencies: ["NGN", "$", "£", "€"],
    adData: {
      productSubCategoryId: "",
      name: "",
      price: "",
      description: "",
      address: "",
      country: "",
      state: "",
      city: "",
      quantity: 0,
      productDetails: [],
      images: [],
      currency: "",
      isSwappable: false,
    },
    categoryFormData: [],
    subFormItems: [],
    formItems: {
      productId: "",
      productCategoryId: "",
      productCategoryFormItemData: [],
    },
  }),
  created() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.getCategories();
    this.getCountries();
    this.setAuthenticatedUser();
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

    onPickAvatar() {
      this.$refs.fileInput.click();
    },

    avatarPicked(e) {
      this.imageLoader = true;
      this.preview = true;
      this.imageLoader = false;
      const selectedFiles = e.target.files;
      for (let i = 0; i < selectedFiles.length; i++) {
        this.images.push(selectedFiles[i]);
        this.imageLoader = false;
      }

      for (let i = 0; i < this.images.length; i++) {
        let reader = new FileReader();
        reader.onload = () => {
          this.$refs.image[i].src = reader.result;
        };

        reader.readAsDataURL(this.images[i]);
      }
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

    getCountries() {
      this.$http
        .get("https://api.caj37.com/v1/countries", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.country = response.data.data;
          response.data.data.forEach((element) => {
            this.states = element.States;
          });
        });
    },

    getCountryStates(evt) {
      this.country.forEach((element) => {
        if (element.name == evt) {
          this.states = element.States;
        }
      });
    },

    getStateCities(evt) {
      this.states.forEach((element) => {
        if (element.name == evt) {
          this.cities = element.Cities;
        }
      });
    },

    getSubCategory(evt) {
      this.$http
        .get("https://api.caj37.com/v1/product-category/" + evt, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.subcategories = response.data.data.ProductSubCategories;
        });
    },

    getSubCategoryFormItems(evt) {
      this.nextBtn = true;
      this.$http
        .get("https://api.caj37.com/v1/product-sub-category/" + evt, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.categoryFormData = response.data.data.FormItems;
        });
    },

    reloadPage() {
      this.dialogSuccess = false;
      location.reload();
    },

    changefield(field, e) {
      this.categoryFormData.forEach((element) => {
        element.FormValues.forEach((index) => {
          if (index.value == e) {
            this.subFormItems = index.SubFormItems;
          }
        });
      });

      const fields = [...this.adData.productDetails];
      const index = fields.findIndex((element) => {
        return element.title === field.name;
      });

      if (index === -1) {
        fields.push({
          title: field.name,
          value: e,
        });
      } else {
        fields[index].title = field.name;
        fields[index].value = e;
      }
      this.adData.productDetails = fields;
    },

    changefieldInner(field, e) {
      const fields = [...this.adData.productDetails];
      const index = fields.findIndex((element) => {
        return element.title === field.name;
      });

      if (index === -1) {
        fields.push({
          title: field.name,
          value: e,
        });
      } else {
        fields[index].title = field.name;
        fields[index].value = e;
      }
      this.adData.productDetails = fields;
    },

    saveProduct() {
      this.loader = true;
      this.errorMessage = "";

      this.adData.images = this.images;

      const formdata = new FormData();

      for (var i = 0; i < this.images.length; i++) {
        formdata.append("images[]", this.images[i]);
      }

      for (var x = 0; x < this.adData.productDetails.length; x++) {
        formdata.append(
          "productDetails[]",
          JSON.stringify(this.adData.productDetails[x])
        );
      }

      formdata.append("productSubCategoryId", this.adData.productSubCategoryId);
      formdata.append("name", this.adData.name);
      formdata.append("price", this.adData.price);
      formdata.append("quantity", this.adData.quantity);
      formdata.append("description", this.adData.description);
      formdata.append("address", this.adData.address);
      formdata.append("country", this.adData.country);
      formdata.append("state", this.adData.state);
      formdata.append("city", this.adData.city);
      formdata.append("currency", this.adData.currency);
      formdata.append("isSwappable", this.adData.isSwappable);

      ////// Create a product
      this.$http
        .post("https://api.caj37.com/v1/create-product", formdata, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.loader = false;
          this.dialogSuccess = true;
        })
        .catch((error) => {
          console.log(error.response.data);
          this.loader = false;
          if (error.response.data.data.length >= 1) {
            this.errorMessage = error.response.data.data.toString();
          }
        });
    },

    deletePreview(key) {
      const index = this.images.indexOf(key);
      if (index > -1) {
        this.images.splice(key, 1); // 2nd parameter means remove one item only
      }
    },

    checkTandC() {
      this.TandCChecked = !this.TandCChecked;
    },
  },
};
</script>
<style scoped>
.borderLayout {
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  background-color: #ffffff;
}

.savedItemStyle {
  border-radius: 5px;
  background-color: #fafafa;
  margin-top: 5px;
}

.fontStyle1 {
  font-size: 25px;
}

.fontStyle {
  font-size: 14px;
}

.priceFontStyle1 {
  font-size: 20px;
}
</style>
