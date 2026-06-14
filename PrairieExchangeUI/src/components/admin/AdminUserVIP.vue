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
                <h5>VIP Users</h5>
              </v-layout>

              <v-layout>
                <v-progress-linear
                  color="#000000"
                  v-show="loader"
                  :indeterminate="true"
                ></v-progress-linear>
              </v-layout>

              <v-layout wrap>
                <v-col cols="12">
                  <v-simple-table>
                    <template v-slot:default>
                      <thead>
                        <tr>
                          <th class="text-left">
                            Full Name
                          </th>
                          <th class="text-left">
                            Phone Number
                          </th>
                          <th class="text-left">
                            Email
                          </th>
                          <th class="text-left">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="item in users" :key="item.id">
                          <td>{{ item.lastName }} {{ item.firstName }}</td>
                          <td>{{ item.phoneNumber }}</td>
                          <td>{{ item.email }}</td>
                          <td>
                            <v-layout wrap>
                              <v-col cols="12">
                                <v-btn small @click="openSingleUser(item)"
                                  >View</v-btn
                                >
                              </v-col>
                            </v-layout>
                          </td>
                        </tr>
                      </tbody>
                    </template>
                  </v-simple-table>

                  <v-dialog v-model="dialogSingleUser" width="600">
                    <v-card>
                      <v-card-text>
                        <v-layout>
                          <v-col cols="12">
                            <v-row>
                              <v-col cols="12" align="center">
                                <v-avatar
                                  v-if="singleUser.profilePicture == null"
                                  color="#FA9600"
                                  size="200"
                                >
                                  <v-icon dark size="80">
                                    mdi-account-circle
                                  </v-icon>
                                </v-avatar>

                                <v-avatar
                                  v-if="singleUser.profilePicture !== null"
                                  color="#FA9600"
                                  size="200"
                                >
                                  <v-img
                                    :src="singleUser.profilePicture"
                                    alt="Profile Image"
                                  />
                                </v-avatar>
                              </v-col>
                            </v-row>
                            <v-row>
                              <v-col cols="12" align="center">
                                <v-simple-table align="center">
                                  <template v-slot:default>
                                    <tbody>
                                      <tr>
                                        <th>Full Name</th>
                                        <td>
                                          {{ singleUser.lastName }}
                                          {{ singleUser.firstName }}
                                        </td>
                                      </tr>
                                      <tr>
                                        <th>Full Name</th>
                                        <td>{{ singleUser.email }}</td>
                                      </tr>
                                      <tr>
                                        <th>Phone Number</th>
                                        <td>{{ singleUser.phoneNumber }}</td>
                                      </tr>
                                      <tr>
                                        <th>Gender</th>
                                        <td>{{ singleUser.gender }}</td>
                                      </tr>
                                      <tr>
                                        <th>Address</th>
                                        <td>{{ singleUser.address }}</td>
                                      </tr>
                                      <tr>
                                        <th>VIP Status</th>
                                        <td>
                                          <span v-if="singleUser.isVIP == true"
                                            >Active</span
                                          >
                                          <span v-if="singleUser.isVIP == false"
                                            >Not Active</span
                                          >
                                        </td>
                                      </tr>
                                    </tbody>
                                  </template>
                                </v-simple-table>
                              </v-col>
                            </v-row>

                            <v-row>
                              <v-col cols="12">
                                <v-expansion-panels focusable>
                                  <v-expansion-panel>
                                    <v-expansion-panel-header
                                      >Users Products</v-expansion-panel-header
                                    >
                                    <v-expansion-panel-content>
                                      <v-layout
                                        v-for="product in singleUser.Products"
                                        :key="product.productId"
                                      >
                                        <v-col cols="12">
                                          <span class="fontStyle1">
                                            <b>Product Name:</b>
                                            {{ product.name }}
                                          </span>
                                          <br />
                                          <span class="fontStyle1">
                                            <b>Product Description:</b>
                                            {{ product.description }} </span
                                          ><br />
                                          <span
                                            class="priceFontStyle1"
                                            style="color:#ED573B"
                                          >
                                            <b>Product Price:</b>
                                            {{ product.currency
                                            }}{{
                                              Number(
                                                product.price
                                              ).toLocaleString()
                                            }}
                                          </span>
                                          <br />

                                          <p class="fontStyle mt-3">
                                            <v-icon>mdi-map-marker</v-icon>
                                            {{ product.address }},
                                            {{ product.city }},
                                            {{ product.country }}
                                          </p>
                                        </v-col>
                                      </v-layout>
                                    </v-expansion-panel-content>
                                  </v-expansion-panel>

                                  <v-expansion-panel>
                                    <v-expansion-panel-header
                                      >Product Details</v-expansion-panel-header
                                    >
                                    <v-expansion-panel-content>
                                      <v-layout wrap>
                                        <v-col cols="12">
                                          <v-row
                                            v-for="(feedback,
                                            index) in singleUser.ProductFeedbacks"
                                            :key="index"
                                          >
                                            <v-col cols="2">
                                              <v-avatar size="40">
                                                <img
                                                  v-if="
                                                    singleUser.profilePicture ==
                                                      null
                                                  "
                                                  src="https://cdn.vuetifyjs.com/images/john.jpg"
                                                  alt="Profile Picture"
                                                />

                                                <img
                                                  v-if="
                                                    singleUser.profilePicture !==
                                                      null
                                                  "
                                                  :src="
                                                    singleUser.profilePicture
                                                  "
                                                  alt="Profile Picture"
                                                />
                                              </v-avatar>
                                            </v-col>
                                            <v-col cols="10">
                                              <p class="fontStyle">
                                                <span style="color:red;">
                                                  {{ singleUser.firstName }}
                                                  {{
                                                    singleUser.lastName
                                                  }} </span
                                                ><br />
                                                <span>{{
                                                  feedback.description
                                                }}</span>
                                                <br />
                                                <v-rating
                                                  v-model="feedback.rating"
                                                  color="yellow darken-3"
                                                  half-increments
                                                  Small
                                                ></v-rating>
                                              </p>
                                            </v-col>
                                          </v-row>
                                        </v-col>
                                      </v-layout>
                                    </v-expansion-panel-content>
                                  </v-expansion-panel>
                                </v-expansion-panels>
                              </v-col>
                            </v-row>
                          </v-col>
                        </v-layout>
                      </v-card-text>
                    </v-card>
                  </v-dialog>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-col>
      </v-layout>
    </v-col>
  </v-row>
</template>
<script>
import AdminMenu from "../others/AdminMenu";
export default {
  name: "AdminUsers",
  components: {
    AdminMenu,
  },
  data() {
    return {
      dialogSingleUser: false,
      loader: false,
      users: [],
      singleUser: {},
      userId: "",
      token: "",
    };
  },
  created() {
    this.setAuthenticatedUser();
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.fetchUsers();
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
    fetchUsers() {
      this.$http
        .get("https://api.caj37.com/v1/users", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          response.data.data.forEach((element) => {
            if (element.isVIP == true) {
              this.users.push(element);
            }
          });
        });
    },
    openSingleUser(user) {
      console.log(user);
      this.singleUser = user;
      this.dialogSingleUser = true;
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
