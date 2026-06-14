<template>
  <v-container class="mt-10" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <SettingsMenu></SettingsMenu>
      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h4><b>Change Password</b></h4>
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
          <v-col cols="12" md="8" offset-md="2">
            <v-layout wrap>
              <v-col cols="12">
                <v-text-field
                  name="password"
                  label="Enter Old Password"
                  placeholder="Password"
                  v-model="passwordData.OldPassword"
                  outlined
                  :append-icon="show3 ? 'mdi-eye' : 'mdi-eye-off'"
                  :rules="[rules.required, rules.min]"
                  :type="show3 ? 'text' : 'password'"
                  id="password"
                  dense
                  @click:append="show3 = !show3"
                  color="#FA9600"
                ></v-text-field>
              </v-col>
            </v-layout>

            <v-layout wrap>
              <v-col cols="12">
                <v-text-field
                  name="password"
                  label="New Password"
                  placeholder="New Password"
                  v-model="passwordData.Password"
                  outlined
                  :append-icon="show4 ? 'mdi-eye' : 'mdi-eye-off'"
                  :rules="[rules.required, rules.min]"
                  :type="show4 ? 'text' : 'password'"
                  id="password"
                  dense
                  @click:append="show4 = !show4"
                  color="#FA9600"
                ></v-text-field>
              </v-col>
            </v-layout>

            <v-layout wrap>
              <v-col cols="12">
                <v-btn color="#FA9600" block dark @click="updatePassword">
                  Change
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
  name: "NotificationSettings",
  components: {
    SettingsMenu,
  },
  data: () => ({
    loader: false,
    show3: false,
    show4: false,
    userDetail: {},
    passwordData: {
      OldPassword: "",
      Password: "",
    },
    rules: {
      required: (value) => !!value || "Required.",
      min: (v) => v.length >= 8 || "Min 8 characters",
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

    updatePassword() {
      this.loader = true;
      this.$http
        .post("https://api.caj37.com/v1/change-password", this.passwordData, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          location.reload();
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
