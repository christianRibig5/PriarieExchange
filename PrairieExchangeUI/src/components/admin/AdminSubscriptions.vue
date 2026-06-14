<template>
  <v-row>
    <v-col cols="12" md="3">
      <AdminMenu></AdminMenu>
    </v-col>
    <v-col cols="12" md="9" class="adminBg">
      <v-layout wrap>
        <v-col cols="12">
          <v-layout wrap class="whiteBg">
            <v-col cols="12">
              <v-layout wrap>
                <h5>Subscription Manager</h5>
              </v-layout>

              <v-row>
                <v-progress-linear
                  color="#000000"
                  v-show="loader"
                  :indeterminate="true"
                ></v-progress-linear>
              </v-row>

              <v-layout wrap>
                <v-col cols="12" md="9">
                  <v-text-field
                    label="Search"
                    append-icon="mdi-magnify"
                    color="#000000"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="3">
                  <v-dialog v-model="deleteAddSubDialog" width="500">
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn small v-bind="attrs" v-on="on"
                        >Add Subscription Type</v-btn
                      >
                    </template>

                    <v-card>
                      <v-card-title class="text-h5 grey lighten-2">
                        Add Subscription
                      </v-card-title>

                      <v-card-text>
                        <v-layout wrap>
                          <v-col cols="12">
                            <v-layout>
                              <v-text-field
                                dense
                                type="text"
                                label="Subscription Title"
                                v-model="subscriptionData.name"
                                outlined
                              >
                              </v-text-field>
                            </v-layout>

                            <v-layout>
                              <v-text-field
                                dense
                                type="text"
                                label="Subscription Price"
                                v-model="subscriptionData.price"
                                outlined
                              >
                              </v-text-field>
                            </v-layout>

                            <v-layout>
                              <v-text-field
                                dense
                                type="number"
                                label="Subscription Days"
                                v-model="subscriptionData.days"
                                outlined
                              >
                              </v-text-field>
                            </v-layout>

                            <v-layout>
                              <v-text-field
                                dense
                                type="number"
                                label="Number of Ads"
                                hint="how many ads can the subscriber make?"
                                v-model="subscriptionData.numberOfAds"
                                outlined
                              >
                              </v-text-field>
                            </v-layout>

                            <v-layout>
                              <v-text-field
                                dense
                                type="text"
                                label="Subscription Description"
                                v-model="subscriptionData.description"
                                outlined
                              >
                              </v-text-field>
                            </v-layout>

                            <v-layout>
                              <v-col cols="12" align="center">
                                <v-btn
                                  class="buttonStyle"
                                  @click="createSubscription"
                                >
                                  Create Subscription
                                </v-btn>
                              </v-col>
                            </v-layout>
                          </v-col>
                        </v-layout>
                      </v-card-text>
                    </v-card>
                  </v-dialog>
                </v-col>
              </v-layout>

              <v-layout wrap>
                <v-col cols="12">
                  <!-- Show countries, States and cites---->
                  <v-simple-table fixed-header height="500px">
                    <template v-slot:default>
                      <thead>
                        <tr>
                          <th class="text-left">
                            NAME
                          </th>
                          <th class="text-left">
                            NUMBER OF ADS
                          </th>
                          <th class="text-left">
                            PRICE
                          </th>
                          <th class="text-left">
                            DAYS
                          </th>
                          <th class="text-left">
                            ACTION
                          </th>
                        </tr>
                        <tr
                          v-for="(ads, index) in subscriptionLists"
                          :key="index"
                        >
                          <td>
                            {{ ads.name }}
                          </td>
                          <td>{{ ads.numberOfAds }} Boost</td>
                          <td>
                            {{ ads.currency
                            }}{{ Number(ads.price).toLocaleString() }}
                          </td>
                          <td>{{ ads.days }} days</td>

                          <td>
                            <v-btn
                              small
                              @click="openSubscriptionDialog(ads)"
                              class="mr-3"
                              >edit</v-btn
                            >

                            <v-btn
                              small
                              color="red"
                              dark
                              @click="showDeleteDialog(ads)"
                              >Delete</v-btn
                            >
                          </td>
                        </tr>
                      </thead>
                    </template>
                  </v-simple-table>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-col>
      </v-layout>

      <v-dialog v-model="dialogEdit" width="500" persistent>
        <v-card>
          <v-card-title class="text-h5 grey lighten-2">
            <span>Edit Subscription</span>
            <v-spacer></v-spacer>
            <v-btn icon dark @click="dialogEdit = false">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-card-title>

          <v-card-text>
            <v-layout wrap>
              <v-col cols="12">
                <v-layout>
                  <v-text-field
                    dense
                    type="text"
                    label="Subscription Title"
                    v-model="updateSubscriptionData.name"
                    outlined
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-text-field
                    dense
                    type="text"
                    label="Subscription Price"
                    v-model="updateSubscriptionData.price"
                    outlined
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-text-field
                    dense
                    type="number"
                    label="Subscription Days"
                    v-model="updateSubscriptionData.days"
                    outlined
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-text-field
                    dense
                    type="number"
                    label="Number of Ads"
                    hint="how many ads can the subscriber make?"
                    v-model="updateSubscriptionData.numberOfAds"
                    outlined
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-text-field
                    dense
                    type="text"
                    label="Subscription Description"
                    v-model="updateSubscriptionData.description"
                    outlined
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-col cols="12" align="center">
                    <v-btn class="buttonStyle" @click="editSubscription">
                      Update Subscription
                    </v-btn>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>
          </v-card-text>
        </v-card>
      </v-dialog>

      <!-- Delete Subscription ---->
      <v-dialog v-model="deleteDialog" width="400" persistent>
        <v-card>
          <v-card-title class="text-h5 grey lighten-2">
            <span>Delete Subscription</span>
            <v-spacer></v-spacer>
            <v-btn icon dark @click="deleteDialog = false">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-card-title>

          <v-card-text>
            <v-layout wrap>
              <v-col cols="12" align="center">
                <p>
                  Are you sure you want to delete the subscription package ({{
                    updateSubscriptionData.name
                  }})?
                </p>
                <v-layout wrap>
                  <v-col cols="12">
                    <v-btn
                      dense
                      rounded
                      color="red"
                      dark
                      @click="deleteSubscription"
                      >Yes</v-btn
                    >
                    <v-btn
                      dense
                      color="#000000"
                      dark
                      rounded
                      @click="deleteDialog = false"
                      >No</v-btn
                    >
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>
          </v-card-text>
        </v-card>
      </v-dialog>
    </v-col>
  </v-row>
</template>
<script>
import AdminMenu from "../others/AdminMenu";
export default {
  name: "AdminSubscriptions",
  components: {
    AdminMenu,
  },
  data() {
    return {
      loader: false,
      deleteAddSubDialog: false,
      dialogEdit: false,
      deleteDialog: false,
      subscriptionLists: [],
      userId: "",
      token: "",
      subscriptionData: {
        price: "",
        days: 0,
        numberOfAds: 0,
        name: "",
        description: "",
      },
      updateSubscriptionData: {
        boostAdsModelId: "",
        price: "",
        days: 0,
        numberOfAds: 0,
        name: "",
        description: "",
      },
    };
  },
  created() {
    this.setAuthenticatedUser();
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.getSubscriptions();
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
          if (response.data.data.Role.name !== "admin") {
            this.$router.push({
              path: "/",
            });
          }
        });
    },
    getSubscriptions() {
      this.$http
        .get("https://api.caj37.com/v1/get-boost-ads", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.subscriptionLists = response.data.data;
        });
    },

    createSubscription() {
      this.loader = true;
      this.errorMessage = "";

      this.$http
        .post(
          "https://api.caj37.com/v1/create-boost-ad",
          this.subscriptionData,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          this.subscriptionLists.push(response.data.data);
          this.deleteAddSubDialog = false;
          this.loader = false;
          this.subscriptionData = {
            price: "",
            days: 0,
            numberOfAds: 0,
            name: "",
            description: "",
          };
        })
        .catch(() => {
          this.loader = false;
        });
    },

    openSubscriptionDialog(ads) {
      this.dialogEdit = true;
      this.updateSubscriptionData = ads;
    },

    editSubscription() {
      this.loader = true;
      const data = {
        price: this.updateSubscriptionData.price,
        days: this.updateSubscriptionData.days,
        numberOfAds: this.updateSubscriptionData.numberOfAds,
        name: this.updateSubscriptionData.name,
        description: this.updateSubscriptionData.description,
      };

      this.$http
        .post(
          "https://api.caj37.com/v1/update-boost-ad/" +
            this.updateSubscriptionData.boostAdsModelId,
          data,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then(() => {
          location.reload();
        })
        .catch(() => {
          this.loader = false;
        });
    },

    showDeleteDialog(ads) {
      this.deleteDialog = true;
      this.updateSubscriptionData = ads;
    },

    deleteSubscription() {
      this.loader = true;
      this.$http
        .delete(
          "https://api.caj37.com/v1/delete-boost-ad/" +
            this.updateSubscriptionData.boostAdsModelId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then(() => {
          location.reload();
        })
        .catch((error) => {
          console.log(error.response);
          this.loader = false;
        });
    },
  },
};
</script>
<style scoped>
.adminBg {
  background: #e5e5e5;
}

.whiteBg {
  background: #ffffff;
  box-sizing: border-box;
  border-radius: 10px;
  padding: 10px;
}

.buttonStyle {
  width: auto;
  height: auto;
  background: linear-gradient(192.88deg, #111212 43.53%, #fa9600 90.69%);
  border-radius: 10px;
  color: #ffffff !important;
  font-size: 14px;
}
</style>
