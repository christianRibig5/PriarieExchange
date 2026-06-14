<template>
  <v-container class="mt-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="6">
            <h3>Call Requests</h3>
          </v-col>

          <v-col cols="6" align="right">
            <v-badge
              bordered
              color="#FA9600"
              :content="allCallRequests.length"
              overlap
            >
            </v-badge>
          </v-col>
        </v-layout>

        <v-divider></v-divider>

        <!---- List of Call Request --->
        <v-layout>
          <!------Show when Call request is not empty---->
          <v-col cols="12" v-if="allCallRequests.length >= 1">
            <v-layout
              wrap
              class="savedItemStyle"
              v-for="(data, index) in allCallRequests"
              :key="index"
            >
              <v-col cols="8">
                <v-layout>
                  <v-col cols="12">
                    <span class="fontStyle1">
                      {{ data.name }}
                    </span>
                    <br />
                    <p class="fontStyle mt-3">
                      Posted on: {{ data.createdAt }}
                    </p>
                  </v-col>
                </v-layout>
              </v-col>

              <v-col cols="4">
                <p>
                  <v-row wrap>
                    <v-col cols="6" class="mt-2">
                      <v-btn
                        color="#FA9600"
                        dark
                        small
                        :href="'tel:' + data.phoneNumber"
                      >
                        CALL
                      </v-btn>
                    </v-col>
                    <v-col cols="6">
                      <v-btn
                        color="green"
                        small
                        fab
                        dark
                        :href="
                          'https://wa.me/' +
                            data.phoneNumber.replace(0, '234') +
                            '/?text=Hello, I noticed you request i call you from Caj37.com. Please tell me which of my products you will like to buy? Thanks'
                        "
                      >
                        <v-icon size="20">mdi-whatsapp</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                </p>
              </v-col>
            </v-layout>
          </v-col>

          <!------Show when Call request is empty---->
          <v-col cols="12" v-if="allCallRequests.length <= 0">
            <v-layout>
              <v-col cols="12" align="center">
                <v-icon size="150">mdi-phone-dial-outline</v-icon>
                <p class="text-h5">You have no call request</p>
              </v-col>
            </v-layout>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import UserMenu from "../others/UserMenu";

export default {
  name: "CallRequests",
  components: {
    UserMenu,
  },
  data: () => ({
    loader: false,
    allCallRequests: [],
    userDetails: {},
    userId: "",
    token: "",
  }),
  created() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.fetchCallRequest();
  },
  methods: {
    fetchCallRequest() {
      this.$http
        .get("https://api.caj37.com/v1/user-call-requests", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.allCallRequests = response.data.data;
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
  font-size: 20px;
}

.fontStyle {
  font-size: 14px;
}

.priceFontStyle1 {
  font-size: 20px;
}
</style>
