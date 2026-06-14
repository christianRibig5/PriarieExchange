<template>
  <v-container class="mt-10" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <SettingsMenu></SettingsMenu>
      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h4><b>Feedback Settings</b></h4>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout wrap>
          <v-col cols="12">
            <v-layout wrap>
              <v-col cols="12">
                <v-switch
                  color="#FA9600"
                  v-if="userDetail.Vendor.isVIP == true"
                >
                  <template v-slot:label>
                    <div>
                      Receive and Show Feedback
                    </div>
                  </template>
                </v-switch>
              </v-col>
            </v-layout>

            <v-layout wrap>
              <v-col cols="12" align="center">
                Disabling feedback is avaliable only for sellers with VIP
                subscriptions.
              </v-col>
            </v-layout>

            <v-layout wrap>
              <v-col cols="12" align="center">
                <v-btn
                  v-if="userDetail.Vendor.isVIP == false"
                  color="#FA9600"
                  dark
                  >Subscribe</v-btn
                >
              </v-col>
            </v-layout>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import SettingsMenu from "../others/SettingsMenu";

export default {
  name: "FeedbackSettings",
  components: {
    SettingsMenu,
  },
  data: () => ({
    userDetail: {
      Vendor: {
        isVIP: false,
      },
    },
    userId: "",
    token: "",
  }),
  created() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.setAuthenticatedUser();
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
          this.userDetail = response.data.data;
          this.$auth.setAuthenticatedUser(response);
        })
        .catch((error) => {
          console.log(error);
          //this.logoutUser();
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
