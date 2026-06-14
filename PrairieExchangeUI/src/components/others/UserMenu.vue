<template>
  <v-col
    cols="12"
    md="3"
    offset-md="1"
    class="borderLayout mt-3"
    style="background-color:#FAFAFA !important;"
  >
    <v-layout wrap>
      <v-col cols="12" class="hidden-sm-and-down">
        <v-row>
          <v-col cols="3" offset="1">
            <v-avatar color="#4190D9" v-if="userDetails.profilePicture == null">
              <span class="white--text text-h5">
                {{ userDetails.firstName.substring(0, 2) }}
              </span>
            </v-avatar>

            <v-avatar size="46px" v-if="userDetails.profilePicture !== null">
              <img alt="Avatar" :src="userDetails.profilePicture" />
            </v-avatar>
          </v-col>
          <v-col cols="8">
            <span
              ><b
                >{{ userDetails.firstName }} {{ userDetails.lastName }}</b
              ></span
            ><br />
            <span>{{ userDetails.phoneNumber }}</span>
          </v-col>
        </v-row>

        <v-divider></v-divider>

        <v-row>
          <v-col cols="10" offset="1">
            <v-layout wrap>
              <v-btn text :to="'/saved/items/' + this.userId">
                <v-icon class="mr-3">mdi-format-list-text</v-icon> Saved Items
              </v-btn>
            </v-layout>
            <v-layout wrap>
              <v-btn text :to="'/advert/active/' + this.userId">
                <v-icon class="mr-3">mdi-dots-grid</v-icon> My Adverts
              </v-btn>
            </v-layout>
            <v-layout wrap>
              <v-btn text :to="'/product/bids/' + this.userId">
                <v-icon class="mr-3">mdi-point-of-sale</v-icon> Product Bids
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3">
              <v-btn text :to="'/product/swap/' + this.userId">
                <v-icon class="mr-3">mdi-swap-horizontal-variant</v-icon> Swap
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3">
              <v-btn text :to="'/call-requests/' + this.userId">
                <v-icon class="mr-3">mdi-phone</v-icon> Call Requests
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3">
              <v-btn text :to="'/share/' + this.userId">
                <v-icon class="mr-3">mdi-share-variant-outline</v-icon>
                Share
              </v-btn>
            </v-layout>
          </v-col>
        </v-row>

        <v-divider></v-divider>

        <v-row>
          <v-col cols="10" offset="1">
            <v-layout wrap>
              <v-btn text :to="'/messages/' + this.userId">
                <v-icon class="mr-3">mdi-comment</v-icon> Chats
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3">
              <v-btn text :to="'/system/faqs'">
                <v-icon class="mr-3">mdi-help-circle-outline</v-icon> FAQ
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3">
              <v-btn text @click="logoutUser">
                <v-icon class="mr-3">mdi-account-lock</v-icon> Logout
              </v-btn>
            </v-layout>
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" class="hidden-md-and-up">
        <v-row>
          <v-col cols="3">
            <v-avatar color="#4190D9" v-if="userDetails.profilePicture == null">
              <span class="white--text text-h5">
                {{ userDetails.firstName.substring(0, 2) }}
              </span>
            </v-avatar>

            <v-avatar size="46px" v-if="userDetails.profilePicture !== null">
              <img alt="Avatar" :src="userDetails.profilePicture" />
            </v-avatar>
          </v-col>
          <v-col cols="9">
            <span
              ><b
                >{{ userDetails.firstName }} {{ userDetails.lastName }}</b
              ></span
            ><br />
            <span>{{ userDetails.phoneNumber }}</span>
          </v-col>
        </v-row>
      </v-col>
    </v-layout>
  </v-col>
</template>
<script>
export default {
  name: "UserMenu",
  data: () => ({
    accountMenu: false,
    userId: "",
    token: "",
    userDetails: {
      firstName: "",
    },
  }),
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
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
        })
        .catch((error) => {
          console.log(error.response);
        });
    },
    logoutUser() {
      this.$auth.destroyToken();
      this.$router.push("/");
    },
  },
};
</script>
<style scoped>
.borderLayout {
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  background: #ffffff;
}
</style>
