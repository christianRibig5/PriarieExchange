<template>
  <v-container class="mt-10" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <SettingsMenu></SettingsMenu>
      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h4><b>Business Information</b></h4>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout wrap v-if="userDetail.UserBusiness != null">
          <v-col cols="12" md="8" offset-md="2" align="center">
            <v-layout wrap>
              <v-text-field
                outlined
                color="#FA9600"
                label="Business Name"
                v-model="userDetail.UserBusiness.name"
              ></v-text-field>
            </v-layout>
            <v-layout wrap>
              <v-col cols="9">
                <p style="color:#616161;">
                  https://caj37.com/shop/{{ userDetail.UserBusiness.shopUrl }}
                </p>
              </v-col>
              <v-col cols="3">
                <v-dialog v-model="dialog" width="400">
                  <template v-slot:activator="{ on, attrs }">
                    <v-btn small v-bind="attrs" v-on="on">
                      <v-icon>mdi-note-edit-outline</v-icon>
                    </v-btn>
                  </template>

                  <v-card>
                    <v-card-text>
                      <v-layout wrap>
                        <v-col cols="12">
                          <v-text-field
                            outlined
                            color="#FA9600"
                            label="Business Slug"
                            hint="Spaces and special characters not allowed"
                            v-model="userDetail.UserBusiness.shopUrl"
                          ></v-text-field>
                        </v-col>
                      </v-layout>
                      <v-layout wrap>
                        <v-btn @click="dialog = false">Continue</v-btn>
                      </v-layout>
                    </v-card-text>
                  </v-card>
                </v-dialog>
              </v-col>
            </v-layout>
            <v-layout wrap>
              <v-select
                :items="[true, false]"
                label="Do you offer own delivery?"
                outlined
                v-model="userDetail.UserBusiness.ownDelivery"
                color="#FA9600"
              ></v-select>
            </v-layout>
            <v-layout wrap>
              <v-textarea
                outlined
                label="About Company"
                v-model="userDetail.UserBusiness.about"
                color="#FA9600"
              ></v-textarea>
            </v-layout>
            <v-layout wrap>
              <v-text-field
                outlined
                color="#FA9600"
                label="Address"
                v-model="userDetail.UserBusiness.address"
              ></v-text-field>
            </v-layout>
            <v-layout wrap>
              <v-switch
                color="#FA9600"
                v-model="userDetail.UserBusiness.showAddress"
              >
                <template v-slot:label>
                  <div>
                    Show this address on all ads
                  </div>
                </template>
              </v-switch>
            </v-layout>
            <v-layout wrap>
              <v-col cols="12">
                <p>Working Hours</p>
                <v-layout wrap>
                  <v-col cols="6">
                    <label class="mb-2"
                      >Start Time: {{ userDetail.WorkingTime.start }}</label
                    >
                    <v-select
                      :items="[
                        '6:00am',
                        '7:00am',
                        '8:00am',
                        '9:00am',
                        '10:00am',
                        '11:00am',
                        '12:00pm',
                        '1:00pm',
                        '2:00pm',
                        '3:00pm',
                        '4:00pm',
                        '5:00pm',
                      ]"
                      dense
                      label="Start"
                      outlined
                      v-model="userDetail.UserBusiness.start"
                      color="#FA9600"
                    ></v-select>
                  </v-col>
                  <v-col cols="6">
                    <label class="mb-2"
                      >Close Time: {{ userDetail.WorkingTime.end }}</label
                    >
                    <v-select
                      :items="[
                        '6:00am',
                        '7:00am',
                        '8:00am',
                        '9:00am',
                        '10:00am',
                        '11:00am',
                        '12:00pm',
                        '1:00pm',
                        '2:00pm',
                        '3:00pm',
                        '4:00pm',
                        '5:00pm',
                      ]"
                      dense
                      label="End"
                      outlined
                      v-model="userDetail.UserBusiness.end"
                      color="#FA9600"
                    ></v-select>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>
            <v-layout wrap>
              <v-col cols="12">
                <ul v-for="(day, index) in userDetail.WorkingDays" :key="index">
                  <li>{{ day.day }}</li>
                </ul>
              </v-col>
            </v-layout>
            <v-layout wrap>
              <v-col cols="3" v-for="day in weekdays" :key="day">
                <v-checkbox
                  v-model="checkedDays"
                  id="day"
                  :label="day"
                  color="#FA9C00"
                  :value="day"
                  @click="selectDay($event)"
                ></v-checkbox>
              </v-col>
            </v-layout>

            <v-layout color="#BD2121">
              <h5 class="text-danger">
                {{ errorMessage }}
              </h5>
            </v-layout>

            <v-layout>
              <v-progress-linear
                color="#000000"
                v-show="loader"
                :indeterminate="true"
              ></v-progress-linear>
            </v-layout>

            <v-layout wrap>
              <v-btn color="#FA9600" block dark @click="updateBusinessInfo">
                Save
              </v-btn>
            </v-layout>
          </v-col>
        </v-layout>

        <v-layout wrap v-if="userDetail.UserBusiness == null">
          <v-col cols="12" md="8" offset-md="2" align="center">
            <v-layout wrap>
              <v-text-field
                outlined
                color="#FA9600"
                label="Business Name"
                v-model="userBusiness.name"
              ></v-text-field>
            </v-layout>
            <v-layout wrap>
              <v-col cols="9">
                <p style="color:#616161;">
                  https://caj37.com/shop/{{ userBusiness.shopUrl }}
                </p>
              </v-col>
              <v-col cols="3">
                <v-dialog v-model="dialog" width="400">
                  <template v-slot:activator="{ on, attrs }">
                    <v-btn small v-bind="attrs" v-on="on">
                      <v-icon>mdi-note-edit-outline</v-icon>
                    </v-btn>
                  </template>

                  <v-card>
                    <v-card-text>
                      <v-layout wrap>
                        <v-col cols="12">
                          <v-text-field
                            outlined
                            color="#FA9600"
                            label="Business Slug"
                            hint="Spaces and special characters not allowed"
                            v-model="userBusiness.shopUrl"
                          ></v-text-field>
                        </v-col>
                      </v-layout>
                      <v-layout wrap>
                        <v-btn @click="dialog = false">Continue</v-btn>
                      </v-layout>
                    </v-card-text>
                  </v-card>
                </v-dialog>
              </v-col>
            </v-layout>
            <v-layout wrap>
              <v-select
                :items="[true, false]"
                label="Do you offer own delivery?"
                outlined
                v-model="userBusiness.ownDelivery"
                color="#FA9600"
              ></v-select>
            </v-layout>
            <v-layout wrap>
              <v-textarea
                outlined
                label="About Company"
                v-model="userBusiness.about"
                color="#FA9600"
              ></v-textarea>
            </v-layout>
            <v-layout wrap>
              <v-text-field
                outlined
                color="#FA9600"
                label="Address"
                v-model="userBusiness.address"
              ></v-text-field>
            </v-layout>
            <v-layout wrap>
              <v-switch color="#FA9600" v-model="userBusiness.showAddress">
                <template v-slot:label>
                  <div>
                    Show this address on all ads
                  </div>
                </template>
              </v-switch>
            </v-layout>
            <v-layout wrap>
              <v-col cols="12">
                <p>Working Hours</p>
                <v-layout wrap>
                  <v-col cols="6">
                    <v-select
                      :items="[
                        '6:00am',
                        '7:00am',
                        '8:00am',
                        '9:00am',
                        '10:00am',
                        '11:00am',
                        '12:00pm',
                        '1:00pm',
                        '2:00pm',
                        '3:00pm',
                        '4:00pm',
                        '5:00pm',
                      ]"
                      dense
                      label="Start"
                      outlined
                      v-model="userBusiness.start"
                      color="#FA9600"
                    ></v-select>
                  </v-col>
                  <v-col cols="6">
                    <v-select
                      :items="[
                        '6:00am',
                        '7:00am',
                        '8:00am',
                        '9:00am',
                        '10:00am',
                        '11:00am',
                        '12:00pm',
                        '1:00pm',
                        '2:00pm',
                        '3:00pm',
                        '4:00pm',
                        '5:00pm',
                      ]"
                      dense
                      label="End"
                      outlined
                      v-model="userBusiness.end"
                      color="#FA9600"
                    ></v-select>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>
            <v-layout wrap>
              <v-col cols="3" v-for="day in weekdays" :key="day">
                <v-checkbox
                  v-model="checkedDays"
                  id="day"
                  :label="day"
                  color="#FA9C00"
                  :value="day"
                  @click="selectDay($event)"
                ></v-checkbox>
              </v-col>
            </v-layout>

            <v-layout color="#BD2121">
              <h5 class="text-danger">
                {{ errorMessage }}
              </h5>
            </v-layout>

            <v-layout>
              <v-progress-linear
                color="#000000"
                v-show="loader"
                :indeterminate="true"
              ></v-progress-linear>
            </v-layout>

            <v-layout wrap>
              <v-btn color="#FA9600" block dark @click="updateBusinessInfo">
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
import { Country, State } from "country-state-city";

export default {
  name: "BusinessInfo",
  components: {
    SettingsMenu,
  },
  data: () => ({
    dialog: false,
    errorMessage: "",
    loader: false,
    userDetails: {},
    country: [],
    states: [],
    checkedDays: [],
    userDetail: {},
    weekdays: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    userBusiness: {
      name: "",
      address: "",
      about: "",
      shopUrl: "",
      ownDelivery: null,
      showAddress: null,
      start: "",
      end: "",
      days: [],
    },
  }),
  created() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.setAuthenticatedUser();
    this.getCountry();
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
          console.log(response);
          this.userDetail = response.data.data;
        });
    },

    updateBusinessInfo() {
      this.loader = true;
      this.errorMessage = "";

      this.$http
        .post(
          "https://api.caj37.com/v1/update-user-business",
          this.userBusiness,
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
          this.loader = false;
          this.errorMessage = error.response.data.message;
        });
    },

    getCountry() {
      this.country = Country.getAllCountries();
    },

    getCountryStates(evt) {
      this.country.forEach((element) => {
        if (element.name == evt) {
          this.states = State.getStatesOfCountry(element.isoCode);
        }
      });
    },

    selectDay: function() {
      this.userBusiness.days = this.checkedDays;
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
