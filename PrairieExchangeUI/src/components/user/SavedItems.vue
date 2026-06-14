<template>
  <v-row wrap class="mt-10">
    <v-col cols="12">
      <v-row wrap>
        <UserMenu></UserMenu>

        <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
          <v-layout wrap>
            <v-col cols="6">
              <h3>Saved Items</h3>
            </v-col>

            <v-col cols="6" align="right">
              <v-badge
                bordered
                color="#FA9600"
                :content="allSavedItems.length"
                overlap
              >
              </v-badge>
            </v-col>
          </v-layout>
          <v-divider></v-divider>

          <!---- List of Saved Items --->
          <v-layout>
            <!------Show when saved item is not empty---->
            <v-col cols="12" v-if="allSavedItems.length >= 1">
              <!-- <v-layout>
                <v-spacer></v-spacer>
                <v-col cols="12" md="6" align="right">
                  <v-btn text color="#FA9600" small> Clear Sold</v-btn>
                  <v-btn text color="#FA9600" small> Clear All</v-btn>
                </v-col>
              </v-layout> -->

              <v-layout>
                <v-progress-linear
                  color="#000000"
                  v-show="loader"
                  :indeterminate="true"
                ></v-progress-linear>
              </v-layout>

              <v-layout
                wrap
                class="savedItemStyle"
                v-for="(savedItem, index) in allSavedItems"
                :key="index"
              >
                <v-col cols="12" md="4">
                  <v-layout>
                    <v-col cols="12">
                      <router-link
                        style="text-decoration:none;"
                        :to="{
                          name: 'singleProduct',
                          params: {
                            productCatName:
                              savedItem.Product.ProductSubCategory.name,
                            productId: savedItem.Product.productId,
                            product: savedItem.Product,
                          },
                        }"
                      >
                        <v-img
                          :src="savedItem.Product.ProductImages[0].imageUrl"
                          alt="saved Product"
                          cover
                          style="border-radius:10px;"
                        />
                      </router-link>

                      <!-- <v-carousel
                        cycle
                        width="100%"
                        height="200"
                        hide-delimiters
                        :show-arrows="false"
                      >
                        <v-carousel-item
                          v-for="(image, i) in savedItem.Product.ProductImages"
                          :key="i"
                          :src="image.imageUrl"
                        ></v-carousel-item>
                      </v-carousel> -->
                    </v-col>
                  </v-layout>
                </v-col>
                <v-col cols="12" md="5">
                  <v-layout>
                    <v-col cols="12">
                      <span class="fontStyle1">
                        {{ savedItem.Product.name }}
                      </span>
                      <br />
                      <span class="priceFontStyle1" style="color:#ED573B">
                        {{ savedItem.Product.currency
                        }}{{ Number(savedItem.Product.price).toLocaleString() }}
                      </span>
                      <br />

                      <p class="fontStyle mt-3">
                        <v-icon>mdi-map-marker</v-icon>
                        {{ savedItem.Product.address }},
                        {{ savedItem.Product.city }},
                        {{ savedItem.Product.country }}
                      </p>

                      <p class="hidden-md-and-up">
                        <v-row wrap v-if="savedItem.Product.status == 'active'">
                          <v-col cols="3">
                            <v-btn
                              outlined
                              color="#FA9600"
                              small
                              @click="openChatDialog(savedItem)"
                            >
                              CHAT
                            </v-btn>
                          </v-col>
                          <v-col cols="3">
                            <v-btn
                              color="#FA9600"
                              dark
                              small
                              :href="'tel:' + savedItem.User.phoneNumber"
                            >
                              CALL
                            </v-btn>
                          </v-col>
                          <v-col cols="4">
                            <v-btn
                              color="green"
                              small
                              dark
                              :href="
                                'https://wa.me/' +
                                  savedItem.User.phoneNumber.replace(0, '234') +
                                  '/?text=Hello, I will like to buy a product (' +
                                  savedItem.Product.name +
                                  ') you posted on https://caj37.com . Thanks you'
                              "
                            >
                              <v-icon size="20">mdi-whatsapp</v-icon> WhatsApp
                            </v-btn>
                          </v-col>
                        </v-row>

                        <v-row wrap v-if="savedItem.Product.status == 'closed'">
                          <v-col cols="12">
                            <v-btn text disabled>
                              Sold out
                            </v-btn>
                            <!-- <v-btn
                              color="#FA9600"
                              dark
                              :to="
                                '/ads/en/' +
                                  savedItem.ProductSubCategory.name +
                                  '/' +
                                  savedItem.category.id
                              "
                            >
                              Similar Ads
                            </v-btn> -->
                          </v-col>
                        </v-row>
                      </p>

                      <p class="hidden-md-and-up">
                        <v-btn
                          text
                          color="#FF4B26"
                          small
                          @click="removeSavedItem(savedItem.favouriteId)"
                        >
                          <v-icon>mdi-delete</v-icon> REMOVE
                        </v-btn>
                      </p>
                    </v-col>
                  </v-layout>
                </v-col>
                <v-col cols="12" md="3" class="hidden-sm-and-down">
                  <v-row wrap>
                    <v-col cols="12">
                      <v-btn
                        text
                        color="#FF4B26"
                        small
                        @click="removeSavedItem(savedItem.favouriteId)"
                      >
                        <v-icon>mdi-delete</v-icon> REMOVE
                      </v-btn>
                    </v-col>
                  </v-row>
                  <v-row wrap v-if="savedItem.Product.status == 'active'">
                    <v-col cols="12">
                      <v-layout wrap>
                        <v-col cols="6">
                          <v-btn
                            outlined
                            color="#FA9600"
                            small
                            @click="openChatDialog(savedItem)"
                          >
                            CHAT
                          </v-btn>
                        </v-col>
                        <v-col cols="6">
                          <v-btn
                            color="#FA9600"
                            dark
                            small
                            :href="'tel:' + savedItem.User.phoneNumber"
                          >
                            CALL
                          </v-btn>
                        </v-col>
                      </v-layout>
                      <v-layout wrap>
                        <v-col cols="12">
                          <v-btn
                            color="green"
                            small
                            dark
                            :href="
                              'https://wa.me/' +
                                savedItem.User.phoneNumber.replace(0, '234') +
                                '/?text=Hello, I will like to buy a product (' +
                                savedItem.Product.name +
                                ') you posted on https://caj37.com . Thanks you'
                            "
                          >
                            <v-icon size="20">mdi-whatsapp</v-icon> WhatsApp
                          </v-btn>
                        </v-col>
                      </v-layout>
                    </v-col>
                  </v-row>

                  <v-row wrap v-if="savedItem.Product.status == 'closed'">
                    <v-col cols="12">
                      <v-btn text disabled>
                        Sold out
                      </v-btn>
                      <!-- <v-btn
                        color="#FA9600"
                        dark
                        :to="
                          '/ads/en/' +
                            savedItem.ProductSubCategory.name +
                            '/' +
                            savedItem.category.id
                        "
                      >
                        Similar Ads
                      </v-btn> -->
                    </v-col>
                  </v-row>
                </v-col>
              </v-layout>

              <v-dialog v-model="dialogChat" width="400" persistent>
                <v-card>
                  <v-card-title
                    class="text-h5 black text-white"
                    color="#ffffff"
                  >
                    Chat with seller
                    <v-spacer></v-spacer>
                    <v-btn icon dark @click="dialogChat = false">
                      <v-icon>mdi-close</v-icon>
                    </v-btn>
                  </v-card-title>

                  <v-card-text>
                    <v-layout wrap>
                      <v-col cols="12">
                        <v-layout wrap>
                          <v-textarea
                            solo
                            name="message"
                            label="Message"
                            v-model="chatData.message"
                          ></v-textarea>
                        </v-layout>
                        <v-layout wrap>
                          <v-col cols="12" align="center">
                            <v-btn
                              depressed
                              color="#FA9600"
                              dark
                              small
                              @click="sendChat"
                            >
                              Send
                              <span>
                                <v-progress-circular
                                  size="20"
                                  indeterminate
                                  v-show="chatLoader"
                                  color="black"
                                ></v-progress-circular>
                              </span>
                            </v-btn>
                          </v-col>
                        </v-layout>
                      </v-col>
                    </v-layout>
                  </v-card-text>
                </v-card>
              </v-dialog>
            </v-col>

            <!------Show when saved item is empty---->
            <v-col cols="12" v-if="allSavedItems.length <= 0">
              <v-layout>
                <v-col cols="12" align="center">
                  <v-icon size="150">mdi-cart-off</v-icon>
                  <p class="mt-3">Your saved items cart is empty</p>
                  <p class="text-h5">You have not saved any item</p>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
</template>
<script>
import UserMenu from "../others/UserMenu";

export default {
  name: "SavedItems",
  components: {
    UserMenu,
  },
  data: () => ({
    dialogChat: false,
    loader: false,
    chatLoader: false,
    allSavedItems: [],
    userDetails: {},
    userId: "",
    token: "",
    chatData: {
      message: "",
    },
    singleSavedProduct: {
      User: {
        userId: "",
      },
      Product: {
        productId: "",
      },
    },
  }),
  created() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.fetchSavedProducts();
  },
  methods: {
    fetchSavedProducts() {
      this.$http
        .get("https://api.caj37.com/v1/get-favourites/" + this.userId, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.allSavedItems = response.data.data;
        });
    },
    removeSavedItem(id) {
      this.loader = true;
      this.$http
        .delete("https://api.caj37.com/v1/delete-favourite/" + id, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.fetchSavedProducts();
          this.loader = false;
        });
    },
    openChatDialog(product) {
      console.log(product);
      this.singleSavedProduct = product;
      this.dialogChat = true;
    },
    sendChat() {
      this.chatLoader = true;

      const data = {
        productId: this.singleSavedProduct.Product.productId,
        receiverId: this.singleSavedProduct.User.userId,
        clientId: localStorage.getItem("userId"),
        message: this.chatData.message,
      };

      this.$http
        .post("https://api.caj37.com/v1/send-message", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.chatLoader = false;
          this.$router.push("/messages/" + localStorage.getItem("userId"));
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response.data.data);
        });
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
