<template>
  <v-container class="mt-10 mb-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="9">
            <h3>Notification</h3>
          </v-col>

          <v-col cols="3" align="right">
            <v-btn small color="#FA9600" dark @click="markAllAsRead">
              Read All</v-btn
            >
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

        <v-layout>
          <v-col cols="12" align="center">
            <v-progress-circular
              class="mt-10"
              :size="100"
              v-show="responseLoader"
              color="grey"
              :indeterminate="true"
            ></v-progress-circular>
          </v-col>
        </v-layout>

        <v-layout>
          <!------Show when saved item is not empty---->
          <v-col
            cols="12"
            v-if="notificationLists.length >= 1"
            style="overflow:auto;height:500px;"
          >
            <!---- List of Notifications --->
           
            <v-layout
              wrap
              class="savedItemStyle"
              v-for="(notification, index) in notificationLists"
              :key="index"
            >
              <v-col cols="1" class="mt-3">
                <v-icon>mdi-bell-badge</v-icon>
              </v-col>
              <v-col cols="11">
                <v-layout wrap>
                  <v-col cols="12">
                    <span class="fontStyle1"> {{ notification.message }}</span
                    ><br />
                    <span class="fontStyle mt-5">
                      {{
                        notification.createdAt | moment("from", "now", true)
                      }}
                      Ago
                    </span>
                    <br />
                    <v-btn
                      depressed
                      small
                      color="#FA9600"
                      dark
                      v-if="notification.seen == false"
                      @click="readNotification(notification.notificationId)"
                    >
                      <v-icon size="25" color="ffffff">mdi-email-check</v-icon>
                      Read
                    </v-btn>

                    <v-btn
                      depressed
                      small
                      color="#FA9600"
                      class="ml-3"
                      dark
                      v-if="notification.NotificationType.name == 'chat'"
                      :to="'/messages/' + $route.params.userId"
                    >
                      <v-icon size="25" color="ffffff">mdi-message</v-icon>
                      Go to Chat
                    </v-btn>

                    <v-btn
                      depressed
                      small
                      color="red"
                      dark
                      @click="deleteNotification(notification.notificationId)"
                      v-if="notification.seen == true"
                    >
                      <v-icon size="30" color="ffffff">mdi-delete-empty</v-icon>
                      Delete
                    </v-btn>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>
          </v-col>

          <!------Show when saved item is empty---->
          <v-col cols="12" v-if="showEmpty">
            <v-layout>
              <v-col cols="12" align="center">
                <p>
                  <v-img
                    :src="'img/notification.png'"
                    alt="logo"
                    width="150"
                    height="150"
                  />
                </p>
                <p>
                  You don't have any notification available.
                </p>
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
  name: "Notifications",
  components: {
    UserMenu,
  },
  data: () => ({
    loader: false,
    notificationLists: [],
    token: "",
    responseLoader: true,
    showEmpty: false,
  }),
  created() {
    this.token = localStorage.getItem("token");
    this.fetchUserNotifications();
  },
  methods: {
    fetchUserNotifications() {
      this.notificationLists = [];
      this.$http
        .get("https://api.caj37.com/v1/get-my-notifications", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.notificationLists = response.data.data.reverse();
          this.responseLoader = false;
          if (response.data.data.length <= 0) {
            this.responseLoader = false;
            this.showEmpty = true;
          }
        });
    },

    readNotification(notificationId) {
      this.loader = true;
      this.$http
        .post("https://api.caj37.com/v1/mark-as-read/" + notificationId)
        .then(() => {
          this.loader = false;
          location.reload();
        });
    },

    markAllAsRead() {
      this.loader = true;
      this.$http
        .post("https://api.caj37.com/v1/mark-all-as-read", null, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.loader = false;
          location.reload();
        });
    },

    deleteNotification(notificationId) {
      this.loader = true;
      this.$http
        .delete(
          "https://api.caj37.com/v1/delete-notification/" + notificationId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then(() => {
          this.loader = false;
          this.fetchUserNotifications();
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
  font-size: 16px;
}

.fontStyle {
  font-size: 14px;
}

.priceFontStyle1 {
  font-size: 20px;
}
</style>
