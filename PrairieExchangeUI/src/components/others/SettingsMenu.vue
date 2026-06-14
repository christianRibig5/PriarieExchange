<template>
  <v-col
    cols="10"
    offset="1"
    md="3"
    offset-md="1"
    class="borderLayoutMain mt-3"
    style="background-color:#FAFAFA !important; border: 1px solid #c4c4c4;"
  >
    <v-layout wrap>
      <v-col cols="12" class="hidden-sm-and-down">
        <v-row>
          <v-col cols="12">
            <span> <v-icon>mdi-arrow-left</v-icon> Settings </span>
          </v-col>
        </v-row>

        <v-divider></v-divider>

        <v-row>
          <v-col cols="10" offset="1">
            <v-layout wrap class="borderLayout">
              <v-btn text :to="'/account-settings/' + this.userId">
                Personal Details
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3 borderLayout">
              <v-btn text :to="'/account-business/information/' + this.userId">
                Business Information
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3 borderLayout">
              <v-btn text :to="'/settings/change-phonenumber/' + this.userId">
                Change Phone Number
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3">
              <v-btn text :to="'/settings/change-email/' + this.userId">
                Change Email
              </v-btn>
            </v-layout>
          </v-col>
        </v-row>

        <v-divider></v-divider>

        <v-row>
          <v-col cols="10" offset="1">
            <v-layout wrap class="mt-3 borderLayout">
              <v-btn text :to="'/settings/chats/' + this.userId">
                Disable Chat
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3 borderLayout">
              <v-btn text :to="'/settings/feedback/' + this.userId">
                Disable feedback
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3">
              <v-btn text :to="'/settings/notification/' + this.userId">
                Manage Notifications
              </v-btn>
            </v-layout>
          </v-col>
        </v-row>

        <v-divider></v-divider>

        <v-row>
          <v-col cols="10" offset="1">
            <!-- <v-layout wrap class="borderLayout">
              <v-btn text :to="'/verify-account/' + this.userId">
                Verify Account
              </v-btn>
            </v-layout> -->
            <v-layout wrap class="borderLayout">
              <v-btn text :to="'/settings/change-password/' + this.userId">
                Change Password
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3 borderLayout">
              <v-btn text :to="'/settings/delete-account/' + this.userId">
                Delete Account
              </v-btn>
            </v-layout>
            <v-layout wrap class="mt-3 borderLayout">
              <v-btn text @click="logoutUser">
                Logout
              </v-btn>
            </v-layout>
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" class="hidden-md-and-up">
        <v-row>
          <v-col cols="10">
            <span
              ><b
                >{{ userDetails.firstName }} {{ userDetails.lastName }}</b
              ></span
            ><br />
            <span>{{ userDetails.phoneNumber }}</span>
          </v-col>
          <v-col cols="2">
            <v-menu
              v-model="accountMenu"
              :close-on-content-click="false"
              :nudge-width="200"
              offset-y
            >
              <template v-slot:activator="{ on, attrs }">
                <v-icon v-bind="attrs" v-on="on" size="45" color="#FA9600"
                  >mdi-dots-vertical-circle</v-icon
                >
              </template>

              <v-card>
                <v-list>
                  <v-list-item>
                    <v-list-item-content>
                      <v-row>
                        <v-col cols="12">
                          <span>
                            <v-icon>mdi-arrow-left</v-icon> Settings
                          </span>
                        </v-col>
                      </v-row>

                      <v-divider></v-divider>

                      <v-row>
                        <v-col cols="10" offset="1">
                          <v-layout wrap class="borderLayout">
                            <v-btn text :to="'/advert/' + this.userId">
                              Personal Details
                            </v-btn>
                          </v-layout>
                          <v-layout wrap class="mt-3 borderLayout">
                            <v-btn text :to="'/feedbacks/0/' + this.userId">
                              Business Information
                            </v-btn>
                          </v-layout>
                          <v-layout wrap class="mt-3 borderLayout">
                            <v-btn
                              text
                              :to="
                                '/settings/change-phonenumber/' + this.userId
                              "
                            >
                              Change Phone Number
                            </v-btn>
                          </v-layout>
                          <v-layout wrap class="mt-3 borderLayout">
                            <v-btn
                              text
                              :to="'/settings/change-email/' + this.userId"
                            >
                              Change Email
                            </v-btn>
                          </v-layout>
                        </v-col>
                      </v-row>

                      <v-divider></v-divider>

                      <v-row>
                        <v-col cols="10" offset="1">
                          <v-layout wrap class="mt-3 borderLayout">
                            <v-btn text :to="'/settings/chats/' + this.userId">
                              Disable Chart
                            </v-btn>
                          </v-layout>
                          <v-layout wrap class="mt-3 borderLayout">
                            <v-btn
                              text
                              :to="'/settings/feedback/' + this.userId"
                            >
                              Disable feedback
                            </v-btn>
                          </v-layout>
                          <v-layout wrap class="mt-3 borderLayout">
                            <v-btn
                              text
                              :to="'/settings/notification/' + this.userId"
                            >
                              Manage Notifications
                            </v-btn>
                          </v-layout>
                        </v-col>
                      </v-row>

                      <v-divider></v-divider>

                      <v-row>
                        <v-col cols="10" offset="1">
                          <v-layout wrap class="borderLayout">
                            <v-btn text :to="'/verify-account/' + this.userId">
                              Verify Account
                            </v-btn>
                          </v-layout>
                          <v-layout wrap class="borderLayout">
                            <v-btn
                              text
                              :to="'/settings/change-password/' + this.userId"
                            >
                              Change Password
                            </v-btn>
                          </v-layout>
                          <v-layout wrap class="mt-3 borderLayout">
                            <v-btn
                              text
                              :to="'/settings/delete-account/' + this.userId"
                            >
                              Delete Account
                            </v-btn>
                          </v-layout>
                          <v-layout wrap class="mt-3 borderLayout">
                            <v-btn text @click="logoutUser">
                              Logout
                            </v-btn>
                          </v-layout>
                        </v-col>
                      </v-row>
                    </v-list-item-content>
                  </v-list-item>
                </v-list>
              </v-card>
            </v-menu>
          </v-col>
        </v-row>
      </v-col>
    </v-layout>
  </v-col>
</template>
<script>
export default {
  name: "SettingsMenu",
  data: () => ({
    accountMenu: false,
    userId: "",
    token: "",
    userDetails: {},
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
.borderLayoutMain {
  /* border: 1px solid #c4c4c4; */
  border-radius: 10px;
  background: #ffffff;
}
</style>
