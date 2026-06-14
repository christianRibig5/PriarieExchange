<template>
  <v-container class="mt-10" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <SettingsMenu></SettingsMenu>
      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h4><b>Manage Notifications</b></h4>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout wrap>
          <v-col cols="12" md="8" offset-md="2">
            <v-layout wrap>
              <v-switch
                color="#FA9600"
                v-model="detail.enableRecommendations"
                @change="updateRecommendationSetting"
              >
                <template v-slot:label>
                  <div>
                    Hot deals and recommendations
                  </div>
                </template>
              </v-switch>
            </v-layout>

            <v-layout wrap>
              <v-switch
                color="#FA9600"
                v-model="detail.enableADs"
                @change="updateAdsSetting"
              >
                <template v-slot:label>
                  <div>
                    Info about your Ads
                  </div>
                </template>
              </v-switch>
            </v-layout>
            <!-- 
            <v-layout wrap>
              <v-switch color="#FA9600">
                <template v-slot:label>
                  <div>
                    VIP Subscription
                  </div>
                </template>
              </v-switch>
            </v-layout> 
            
            <v-layout wrap>
              <v-switch color="#FA9600">
                <template v-slot:label>
                  <div>
                    Messages
                  </div>
                </template>
              </v-switch>
            </v-layout> -->

            <v-layout wrap>
              <v-switch
                color="#FA9600"
                v-model="detail.enableFeedback"
                @change="updateFeedbackSetting"
              >
                <template v-slot:label>
                  <div>
                    Feedbacks
                  </div>
                </template>
              </v-switch>
            </v-layout>

            <v-layout wrap>
              <v-switch
                color="#FA9600"
                v-model="detail.enableSMS"
                @change="updateSMSSetting"
              >
                <template v-slot:label>
                  <div>
                    SMS info notification
                  </div>
                </template>
              </v-switch>
            </v-layout>

            <v-layout wrap>
              <v-switch
                color="#FA9600"
                v-model="detail.enableWebNotifications"
                @change="updateWebNotificationSetting"
              >
                <template v-slot:label>
                  <div>
                    Web Notification
                  </div>
                </template>
              </v-switch>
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
    userDetail: {},
    userId: "",
    token: "",
    detail: {
      enableRecommendations: null,
      enableADs: null,
      enableFeedback: null,
      enableSMS: null,
      enableWebNotifications: null,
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
          this.detail.enableADs = response.data.data.UserSetting.enableADs;
          this.detail.enableRecommendations =
            response.data.data.UserSetting.enableRecommendations;
          this.detail.enableFeedback =
            response.data.data.UserSetting.enableFeedback;
          this.detail.enableSMS = response.data.data.UserSetting.enableSMS;
          this.detail.enableWebNotifications =
            response.data.data.UserSetting.enableWebNotifications;
        });
    },

    updateRecommendationSetting(evt) {
      const data = {
        enable: evt,
      };
      this.$http
        .post("https://api.caj37.com/v1/enable-recommendations", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {});
    },

    updateAdsSetting(evt) {
      const data = {
        enable: evt,
      };
      this.$http
        .post("https://api.caj37.com/v1/enable-ads", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {});
    },

    updateFeedbackSetting(evt) {
      const data = {
        enable: evt,
      };
      this.$http
        .post("https://api.caj37.com/v1/enable-feedback", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {});
    },

    updateSMSSetting(evt) {
      const data = {
        enable: evt,
      };
      this.$http
        .post("https://api.caj37.com/v1/enable-sms", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {});
    },

    updateWebNotificationSetting(evt) {
      const data = {
        enable: evt,
      };
      this.$http
        .post("https://api.caj37.com/v1/enable-web-notifications", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {});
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
