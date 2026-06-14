<template>
  <v-container class="mt-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="6">
            <h3>Feedbacks</h3>
          </v-col>

          <v-col cols="6" align="right">
            <v-tabs v-model="tabs" fixed-tabs>
              <!-- <v-tabs-slider></v-tabs-slider> -->

              <v-tab href="#recieved">
                <v-btn small color="#FA9600" dark>
                  <v-badge
                    class="mr-2"
                    value="0"
                    dark
                    color="#000000"
                    content="0"
                  >
                    RECIEVED
                  </v-badge>
                </v-btn>
              </v-tab>

              <v-tab href="#sent">
                <v-btn text small color="#FA9600" dark>
                  <v-badge
                    class="mr-2"
                    value="0"
                    dark
                    color="#000000"
                    :content="sentReviews.length"
                  >
                    SENT
                  </v-badge>
                </v-btn>
              </v-tab>
            </v-tabs>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout>
          <v-col cols="12">
            <v-tabs-items v-model="tabs">
              <v-tab-item value="recieved">
                <v-card flat>
                  <v-card-text>
                    <v-row>
                      <v-col
                        cols="12"
                        class="fill-height"
                        align="center"
                        justify="center"
                      >
                        <p>
                          <v-icon size="80">mdi-message-off-outline</v-icon>
                        </p>
                        <p>
                          you have no feedbacks yet.
                        </p>
                        <p class="text-h6">
                          Ask your customers to leave feedbacks about you.
                        </p>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-tab-item>

              <v-tab-item value="sent">
                <v-card flat>
                  <v-card-text>
                    <v-row v-if="sentReviews.length <= 0">
                      <v-col
                        cols="12"
                        class="fill-height"
                        align="center"
                        justify="center"
                      >
                        <p>
                          <v-icon size="80">mdi-message-off-outline</v-icon>
                        </p>
                        <p>
                          you have no feedbacks yet.
                        </p>
                        <p class="text-h6">
                          Ask your customers to leave feedbacks about you.
                        </p>
                      </v-col>
                    </v-row>

                    <v-row v-if="sentReviews.length >= 1">
                      <v-col cols="12">
                        <v-layout
                          wrap
                          class="savedItemStyle"
                          v-for="(savedItem, index) in sentReviews"
                          :key="index"
                        >
                          <v-col cols="12" md="4">
                            <v-layout>
                              <v-col cols="12">
                                <v-img
                                  :src="savedItem.itemImg"
                                  alt="saved Product"
                                  cover
                                  style="border-radius:10px;"
                                />
                              </v-col>
                            </v-layout>
                          </v-col>
                          <v-col cols="6">
                            <v-layout>
                              <v-col cols="12">
                                <span class="fontStyle1">
                                  {{ savedItem.itemName }}
                                </span>

                                <p class="fontStyle mt-3">
                                  <v-btn small color="#FA9600" dark
                                    >Leave a Comment</v-btn
                                  >
                                </p>
                              </v-col>
                            </v-layout>
                          </v-col>
                          <v-col cols="2">
                            <v-btn text color="#FF4B26">
                              <v-icon size="30" color="#FF4B26"
                                >mdi-close-circle</v-icon
                              >
                            </v-btn>
                          </v-col>
                        </v-layout>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-tab-item>
            </v-tabs-items>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import UserMenu from "../others/UserMenu";

export default {
  name: "Feedbacks",
  components: {
    UserMenu,
  },
  data: () => ({
    tabs: null,
    allFeedbacks: [],
    userDetails: {},
    systemSetting: {
      systemCurrency: "₦",
    },
  }),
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
