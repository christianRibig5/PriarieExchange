<template>
  <v-container class="mt-10" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <v-col
        cols="10"
        offset="1"
        class="borderLayout mt-3"
        style="background:#FAFAFA !important;"
      >
        <v-layout wrap>
          <v-col cols="12" align="center">
            <h3>Edit Post Ad Content</h3>
          </v-col>
        </v-layout>

        <v-layout wrap>
          <v-col cols="12" align="center">
            <v-stepper v-model="e1">
              <v-stepper-header>
                <v-stepper-step :complete="e1 > 1" step="1" color="#FA9600">
                  Product Information
                </v-stepper-step>

                <v-divider></v-divider>

                <v-stepper-step :complete="e1 > 2" step="2" color="#FA9600">
                  Product Images
                </v-stepper-step>
              </v-stepper-header>

              <v-stepper-items>
                <v-stepper-content step="1">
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
                          hint="Enter Ad name. E.g: Toyota Venza"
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
                        <v-switch v-model="adData.isSwappable" color="#FA9600">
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
                          label="Ad Description"
                          outlined
                        ></v-textarea>
                      </v-layout>
                    </v-col>
                  </v-layout>

                  <v-layout wrap>
                    <v-col cols="12">
                      <v-text-field
                        dense
                        label="Address"
                        outlined
                        v-model="adData.address"
                      ></v-text-field>
                    </v-col>
                  </v-layout>
                  <v-layout wrap>
                    <v-col cols="12" md="4">
                      <label>{{ adData.country }}</label>
                      <v-select
                        :items="country"
                        label="Select Country"
                        prepend-inner-icon="mdi-flag"
                        v-model="adData.country"
                        solo
                        required
                        item-text="name"
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="4">
                      <label>{{ adData.state }}</label>
                      <v-select
                        :items="states"
                        label="Select State"
                        v-model="adData.state"
                        solo
                        item-text="name"
                        @change="getStateCities"
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="4">
                      <label>{{ adData.city }}</label>
                      <v-select
                        :items="cities"
                        v-model="adData.city"
                        label="Select City"
                        solo
                        item-text="name"
                      ></v-select>
                    </v-col>
                  </v-layout>

                  <v-layout>
                    <v-progress-linear
                      color="#000000"
                      v-show="loader"
                      :indeterminate="true"
                    ></v-progress-linear>
                  </v-layout>

                  <v-layout>
                    <v-col cols="12" align="center">
                      <v-btn
                        class="ml-4"
                        color="#FA9600"
                        dark
                        @click="updateProduct"
                      >
                        Update Product Information
                      </v-btn>
                      <v-btn
                        class="ml-4"
                        text
                        color="#FA9600"
                        dark
                        @click="e1 = 2"
                      >
                        Edit Image <v-icon>mdi-arrow-right-thin</v-icon>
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
                            <h5>Product updated successfully.</h5>
                            <br />
                            <v-btn
                              class="ml-2"
                              text
                              color="#FA9600"
                              dark
                              v-if="defaultImageStatus == false"
                              @click="e1 = 2"
                            >
                              Edit Image <v-icon>mdi-arrow-right-thin</v-icon>
                            </v-btn>
                          </v-col>
                        </v-layout>
                      </v-card-text>
                    </v-card>
                  </v-dialog>
                </v-stepper-content>

                <v-stepper-content step="2">
                  <v-layout>
                    <v-col cols="12">
                      <v-layout wrap v-if="defaultImageStatus == false">
                        <v-col cols="12">
                          <v-layout wrap>
                            <v-col
                              v-for="(image, key) in adData.ProductImages"
                              :key="key"
                              cols="12"
                              md="4"
                            >
                            <v-btn
                                    small
                                    color="red"
                                    dark
                                    @click="deleteImage(image)"
                                    >remove</v-btn
                                  >
                              <v-img
                                class="centerImg"
                                contain
                                :src="image.imageUrl"
                                height="150"
                                align="center"
                              >
                              </v-img>
                            </v-col>
                          </v-layout>
                          <v-layout wrap>
                            <v-col cols="12" align="center">
                              <v-btn
                                depressed
                                color="#FA9600"
                                dark
                                v-if="adData.ProductImages.length >= 1"
                                @click="updateImageStatus"
                                >Add Images</v-btn
                              >
                            </v-col>
                          </v-layout>
                        </v-col>
                      </v-layout>

                      <v-layout wrap v-if="defaultImageStatus">
                        <v-col cols="12" md="10" offset-md="1" align="left">
                          <p>
                            <span class="text-h5"
                              ><b>Edit Product Photos</b></span
                            >
                            <br />
                            Please note that the images updated will update all
                            your images for this product.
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
                                    @click="deletePreview(key)"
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
                          <v-layout>
                            <v-progress-linear
                              color="#000000"
                              v-show="loaderImageUploader"
                              :indeterminate="true"
                            ></v-progress-linear>
                          </v-layout>
                          <v-layout v-if="images.length >= 1">
                            <v-col cols="12" align="center">
                              <v-btn
                                class="ml-3"
                                color="#FA9600"
                                dark
                                @click="updateImages"
                              >
                                Upload
                              </v-btn>
                            </v-col>
                          </v-layout>
                        </v-col>
                      </v-layout>
                    </v-col>
                  </v-layout>
                </v-stepper-content>
              </v-stepper-items>
            </v-stepper>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  name: "PostedAds",
  data: () => ({
    dialogSuccess: false,
    e1: 1,
    defaultImageStatus: false,
    userDetails: {},
    categories: [],
    errorMessage: "",
    nextBtn: false,
    subcategories: [],
    country: [],
    userId: "",
    token: "",
    states: [],
    cities: [],
    subFormItems: [],
    currencies: ["NGN", "$", "£", "€"],
    selectedCountryCode: "",
    images: [],
    productImage: "",
    preview: false,
    imageLoader: false,
    loader: false,
    loaderImageUploader: false,
    adData: {
      productSubCategoryId: "",
      productId: "",
      name: "",
      price: "",
      currency: "",
      isSwappable: "",
      description: "",
      address: "",
      country: "",
      state: "",
      city: "",
      quantity: null,
      productDetail: {},
      ProductFormDetails: [],
      ProductImages: [],
    },
    categoryFormData: [],
    formItems: {
      productId: "",
      productCategoryId: "",
      productCategoryFormItemData: [],
    },
    imageUploadData: {
      productId: "",
      images: null,
    },
  }),
  created() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.getCategories();
    this.getCountries();
    this.setAuthenticatedUser();
    this.fetchProduct();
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

    fetchProduct() {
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
          this.adData = response.data.data;
          this.imageUploadData.productId = response.data.data.productId;
        })
        .catch((error) => {
          console.log(error);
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
          console.log(response);
          this.subcategories = response.data.data.ProductSubCategories;
          this.adData.ProductFormDetails = [];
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
      this.adData.ProductDetails = fields;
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

    updateProduct() {
      this.loader = true;
      this.errorMessage = "";
      const data = {
        productSubCategoryId: this.adData.productSubCategoryId,
        productId: this.adData.productId,
        name: this.adData.name,
        price: this.adData.price,
        description: this.adData.description,
        address: this.adData.address,
        country: this.adData.country,
        state: this.adData.state,
        city: this.adData.city,
        quantity: this.adData.quantity,
        currency: this.adData.currency,
        isSwappable: this.adData.isSwappable,
        productDetails: this.adData.ProductFormDetails,
      };

      ////// update a product
      this.$http
        .post("https://api.caj37.com/v1/update-product-details", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.loader = false;
          this.dialogSuccess = true;
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
          this.errorMessage = error.response.data.message;
        });
    },

    updateImages() {
      this.loaderImageUploader = true;
      this.errorMessage = "";

      this.imageUploadData.images = this.images;

      const formdata = new FormData();

      for (var i = 0; i < this.images.length; i++) {
        formdata.append("images[]", this.images[i]);
      }

      formdata.append("productId", this.imageUploadData.productId);

      ////// update a product image
      this.$http
        .post("https://api.caj37.com/v1/update-product-images", formdata, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.loaderImageUploader = false;
          this.dialogSuccess = true;
        })
        .catch(() => {
          this.loader = false;
        });
    },

    deleteImage(image) {
      console.log(image);
      this.loader = true;
      this.$http
        .delete("https://api.caj37.com/v1/product-image/" + image.productImageId, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          location.reload();
        });
    },

    updateImageStatus() {
      this.defaultImageStatus = true;
    },

    deletePreview(key) {
      this.images.splice(key, 1);
    },
  },
};
</script>
<style scoped>
.centerImg {
  border-radius: 10px;
  margin-top: 5px;
}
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
