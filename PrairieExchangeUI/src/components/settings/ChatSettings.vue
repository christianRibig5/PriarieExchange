<template>
  <v-container class="mt-10" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <SettingsMenu></SettingsMenu>
      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h4><b>System Chat Settings</b></h4>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout wrap>
          <v-col cols="12">
            <v-layout wrap>
              <v-col cols="12">
                <v-switch
                  color="#FA9600"
                  v-model="detail.enable"
                  @change="updateSetting"
                >
                  <template v-slot:label>
                    <div>
                      Enable Chats
                    </div>
                  </template>
                </v-switch>
              </v-col>
            </v-layout>

            <v-layout>
              <v-progress-linear
                color="#000000"
                v-show="loader"
                :indeterminate="true"
              ></v-progress-linear>
            </v-layout>

            <v-layout wrap>
              Chats help your customers to get in touch with you throught
              messages on our platform. Enable this option to get messages from
              customers.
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
  name: "ChatSettings",
  components: {
    SettingsMenu,
  },
  data: () => ({
    loader: false,
    userDetail: {},
    userId: "",
    token: "",
    detail: {
      enable: null,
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
          this.detail.enable = response.data.data.UserSetting.enableChat;
        });
    },
    updateSetting() {
      this.loader = true;
      this.$http
        .post("https://api.caj37.com/v1/enable-chat", this.detail, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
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
