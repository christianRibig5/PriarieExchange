<template>
  <v-container class="mt-10" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <SettingsMenu></SettingsMenu>
      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h4><b>Change Email</b></h4>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout>
          <v-progress-linear
            color="#000000"
            v-show="loader"
            :indeterminate="true"
          ></v-progress-linear>
        </v-layout>

        <v-layout wrap>
          <v-col cols="12" md="8" offset-md="2" align="center">
            <v-layout wrap>
              <v-col cols="12">
                <v-text-field
                  outlined
                  color="#FA9600"
                  label="Your Current Email"
                  v-model="userDetail.email"
                  disabled
                ></v-text-field>
              </v-col>
            </v-layout>
            <v-layout wrap>
              <v-col cols="12">
                <v-text-field
                  outlined
                  color="#FA9600"
                  label="New Email"
                  v-model="newEmailData.email"
                ></v-text-field>
              </v-col>
            </v-layout>

            <v-layout wrap>
              <v-btn color="#FA9600" block dark @click="changeEmail">
                Save
              </v-btn>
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
  name: "EmailSettings",
  components: {
    SettingsMenu,
  },
  data: () => ({
    loader: false,
    userDetail: {},
    userId: "",
    token: "",
    newEmailData: {
      email: "",
    },
  }),
  created() {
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
          this.userDetail = response.data.data;
        });
    },

    changeEmail() {
      this.loader = true;
      this.$http
        .post("https://api.caj37.com/v1/change-email", this.newEmailData, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          location.reload();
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
