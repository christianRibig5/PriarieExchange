<template>
  <v-container class="mt-10" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <SettingsMenu></SettingsMenu>
      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h4><b>Delete Account</b></h4>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout wrap>
          <v-col cols="12" md="8" offset-md="2">
            <v-layout wrap>
              <v-col cols="12" align="center">
                <p>
                  You will not be able to log in to your profile anymore and
                  your account history will be deleted without the possibility
                  to restore
                </p>
              </v-col>
            </v-layout>

            <v-layout wrap>
              <v-col cols="12">
                <v-select
                  :items="[
                    'I have a duplicate account',
                    'I receive too many notifications',
                    'Did not find anything interesting',
                    'Others',
                  ]"
                  dense
                  label="Tell us your reasons?"
                  outlined
                  color="#FA9600"
                ></v-select>
              </v-col>
            </v-layout>

            <v-layout wrap>
              <v-col cols="12">
                <v-btn color="#FA9600" block dark>
                  Delete Account
                </v-btn></v-col
              >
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
  name: "DeleteAccount",
  components: {
    SettingsMenu,
  },
  data: () => ({
    userDetail: {},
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
