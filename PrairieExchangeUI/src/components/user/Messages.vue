<template>
  <v-row wrap>
    <v-col cols="12">
      <v-layout wrap>
        <v-col cols="12">
          <h2 style="color:#FA9600">Chats</h2>
        </v-col>
      </v-layout>

      <!---- chats List---->
      <v-row wrap v-if="showChatMessage == false">
        <v-col
          cols="12"
          md="8"
          offset-md="2"
          class="borderLayout mt-3"
          style="background-color:#FAFAFA !important;"
        >
          <v-layout v-if="userChats.length <= 0">
            <v-col cols="12" align="center">
              <p>
                Loading Chats
              </p>
              <p>
                <v-progress-linear
                  color="#FA9600"
                  indeterminate
                  rounded
                  height="6"
                ></v-progress-linear>
              </p>
            </v-col>
          </v-layout>

          <!-- Chat List dailog --->
          <v-layout wrap v-if="userChats.length >= 1">
            <v-col cols="12">
              <v-list flat>
                <v-list-item-group v-model="selectedItem">
                  <v-list-item
                    v-for="(chat, i) in userChats"
                    :key="i"
                    @click="fetchChat(chat)"
                    style="padding:3px;"
                  >
                    <v-layout
                      wrap
                      v-if="chat.Owner.userId == $route.params.userId"
                    >
                      <v-list-item-icon style="margin:12px 7px 5px 5px;">
                        <v-avatar
                          color="#4190D9"
                          v-if="chat.Client.profilePicture == null"
                        >
                          <span class="white--text text-h5">
                            {{ chat.Client.firstName.substring(0, 2) }}
                          </span>
                        </v-avatar>

                        <v-avatar
                          size="46px"
                          v-if="chat.Client.profilePicture !== null"
                        >
                          <img alt="Avatar" :src="chat.Client.profilePicture" />
                        </v-avatar>
                      </v-list-item-icon>
                      <v-list-item-content>
                        <v-list-item-title>
                          <span style="color:#FA9600;">
                            {{ chat.Client.firstName }}
                            {{ chat.Client.lastName }}
                          </span>
                          <br />
                          <span style="font-size:16px;">
                            {{ chat.Product.name }}
                          </span>
                          <br />

                          <span style="font-size:12px;">
                            {{
                              trimMessageContent(
                                chat.Messages.slice(-1)[0].message
                              )
                            }} </span
                          ><br />
                          <span style="font-size:10px;">{{
                            chat.Messages.slice(-1)[0].updatedAt
                              | moment("dddd, h:mm:ss a")
                          }}</span>
                        </v-list-item-title>
                      </v-list-item-content>
                    </v-layout>

                    <v-layout
                      wrap
                      v-if="chat.Owner.userId !== $route.params.userId"
                    >
                      <v-list-item-icon>
                        <v-avatar
                          color="#4190D9"
                          v-if="chat.Owner.profilePicture == null"
                        >
                          <span class="white--text text-h5">
                            {{ chat.Owner.firstName.substring(0, 2) }}
                          </span>
                        </v-avatar>

                        <v-avatar
                          size="46px"
                          v-if="chat.Owner.profilePicture !== null"
                        >
                          <img alt="Avatar" :src="chat.Owner.profilePicture" />
                        </v-avatar>
                      </v-list-item-icon>
                      <v-list-item-content>
                        <v-list-item-title>
                          <p>
                            {{ chat.Owner.firstName }} {{ chat.Owner.lastName }}
                          </p>
                          <span>{{ chat.Messages[0].message }}</span
                          ><br />
                          <span>{{ chat.Messages[0].updatedAt }}</span>
                        </v-list-item-title>
                      </v-list-item-content>
                    </v-layout>
                  </v-list-item>
                </v-list-item-group>
              </v-list>
            </v-col>
          </v-layout>
        </v-col>
      </v-row>

      <!---- chats Messages---->
      <v-row wrap v-if="showChatMessage">
        <v-col cols="12" md="10" offset-md="2">
          <!---- shows the product --->
          <v-layout wrap v-if="singleChatMessages.length >= 1">
            <v-col cols="2" class="mt-5">
              <v-btn text color="#000000" dark @click="swipBackList">
                <v-icon size="30">mdi-arrow-left</v-icon>
              </v-btn>
            </v-col>
            <v-col cols="4">
              <v-layout>
                <v-col cols="12">
                  <router-link
                    style="text-decoration:none;"
                    :to="{
                      name: 'singleProduct',
                      params: {
                        productCatName:
                          singleChat.Product.ProductSubCategory.name,
                        productId: singleChat.Product.productId,
                        product: singleChat.Product,
                      },
                    }"
                  >
                    <v-img
                      :src="singleChat.Product.ProductImages[0].imageUrl"
                      alt="saved Product"
                      cover
                      style="border-radius:10px;"
                      height="60"
                    />
                  </router-link>
                </v-col>
              </v-layout>
            </v-col>
            <v-col cols="6" style="padding:4px;">
              <v-layout>
                <v-col cols="12" style="padding:4px;">
                  <span class="fontStyle1">
                    {{ singleChat.Product.name }}
                  </span>
                  <br />
                  <span class="priceFontStyle1" style="color:#ED573B">
                    {{
                      Intl.NumberFormat("en-NG", {
                        style: "currency",
                        currency: "NGN",
                      }).format(singleChat.Product.price)
                    }}
                  </span>
                  <br />

                  <p class="fontStyle mt-1">
                    <v-icon>mdi-map-marker</v-icon>
                    {{ singleChat.Product.city }},
                    {{ singleChat.Product.country }}
                  </p>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>

          <v-divider></v-divider>

          <!----- Message box ----->
          <v-layout wrap v-if="singleChatMessages.length >= 1">
            <v-col cols="10" style="padding:3px;">
              <v-text-field
                label="Drop message"
                solo
                rounded
                v-model="message"
              ></v-text-field>
            </v-col>
            <v-col cols="1" style="padding:3px;">
              <v-btn
                fab
                color="#ffffff"
                @click="sendChatMessage"
                @keyup.enter="sendChatMessage"
              >
                <v-icon size="45" class="mt-2" color="#000000"
                  >mdi-send-circle</v-icon
                >
              </v-btn>
            </v-col>
          </v-layout>

          <!----- Messages ----->
          <v-row style="overflow:auto;height:400px;">
            <v-col cols="12" class="mb-5" style="padding-top:2px;">
              <v-layout
                wrap
                v-for="(chat, index) in singleChatMessages"
                :key="index"
              >
                <v-col cols="12" style="padding:1px;">
                  <v-row v-if="chat.Sender.userId == $route.params.userId">
                    <v-col cols="10" md="6" offset="2" style="padding:10px;">
                      <p
                        class="fill-height"
                        align="left"
                        justify="left"
                        style="background:#4190D9;color:#ffffff; border-radius:10px;margin:5px;padding-left:20px;"
                      >
                        {{ chat.message }}
                        <br />
                        <span style="font-size:12px;">{{
                          chat.createdAt | moment("ddd - h:mm:ss a")
                        }}</span>
                      </p>
                    </v-col>
                  </v-row>
                  <v-row v-if="chat.Sender.userId !== $route.params.userId">
                    <v-col
                      cols="10"
                      md="6"
                      offset-md="4"
                      style="padding:10px;margin-left:5px;"
                    >
                      <p
                        align="left"
                        justify="left"
                        style="background:#ffffff;color:#000000;border: 1px inset #000000; border-radius:10px;margin:5px;padding-left:20px;"
                      >
                        {{ chat.message }}
                        <br />
                        <span style="font-size:12px;">{{
                          chat.createdAt | moment("ddd - h:mm:ss a")
                        }}</span>
                      </p>
                    </v-col>
                    <!-- <v-col cols="1" class="mt-5">
                      <v-avatar
                        color="#FA9600"
                        v-if="chat.Sender.profilePicture == null"
                      >
                        <span class="white--text text-h5">
                          {{ chat.Sender.firstName.substring(0, 2) }}
                        </span>
                      </v-avatar>

                      <v-avatar
                        size="46px"
                        v-if="chat.Sender.profilePicture !== null"
                      >
                        <img alt="Avatar" :src="chat.Sender.profilePicture" />
                      </v-avatar>
                    </v-col> -->
                  </v-row>
                </v-col>
              </v-layout>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
</template>
<script>
export default {
  name: "Messages",

  data: () => ({
    tabs: null,
    showChatMessage: false,
    selectedItem: null,
    userDetails: {},
    userId: "",
    token: "",
    userChats: [],
    message: "",
    singleChat: {
      Product: {
        productId: "",
      },
      Messages: [],
      Owner: {
        userId: "",
      },
      Client: {
        userId: "",
      },
      chatId: "",
    },
    singleChatMessages: [],
  }),
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.fetchUsersChats();
  },
  methods: {
    swipBackList() {
      this.showChatMessage = false;
    },

    ///////Truncate a text based on the number of characters//////
    trimMessageContent(message) {
      let body = this.stripTags(message);
      return body.length > 40 ? body.substring(0, 40) + "..." : body;
    },

    stripTags(text) {
      return text.replace(/(<([^>]+)>)/gi, "");
    },

    fetchUsersChats() {
      this.$http
        .get("https://api.caj37.com/v1/get-my-messages", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.userChats = response.data.data.reverse();
        });
    },

    fetchChat(chat) {
      this.showChatMessage = true;
      this.singleChat = chat;
      this.singleChatMessages = chat.Messages.reverse();
    },

    sendChatMessage() {
      const data = {
        productId: this.singleChat.Product.productId,
        receiverId: this.singleChat.Owner.userId,
        clientId: this.singleChat.Client.userId,
        chatId: this.singleChat.chatId,
        message: this.message,
      };

      this.$http
        .post("https://api.caj37.com/v1/send-message", data, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.message = "";
          this.singleChat = response.data.data.Chat;
          this.singleChatMessages = response.data.data.Chat.Messages.reverse();
        })
        .catch((error) => {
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
  background-color: #ffffff;
}

.singleChatStyle {
  border-radius: 5px;
  background-color: #fafafa;
  margin-top: 5px;
}

.fontStyle1 {
  font-size: 14px;
}

.fontStyle {
  font-size: 12px;
}

.priceFontStyle1 {
  font-size: 14px;
}
</style>
