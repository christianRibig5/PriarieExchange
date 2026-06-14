<template>
  <v-container class="mt-10" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <SettingsMenu></SettingsMenu>
      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h4><b>Personal Details</b></h4>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout wrap>
          <v-col cols="12" align="center">
            <v-avatar
              v-if="userDetail.profilePicture == null"
              color="#FA9600"
              size="120"
              @click="openImageDialog"
            >
              <v-icon dark size="80">
                mdi-camera
              </v-icon>
            </v-avatar>

            <v-avatar
              v-if="userDetail.profilePicture !== null"
              color="#FA9600"
              size="120"
              @click="openImageDialog"
            >
              <v-img :src="userDetail.profilePicture" alt="Profile Image" />
            </v-avatar>

            <v-dialog v-model="dialogImageUpdate" width="500">
              <v-card>
                <v-card-title class="text-h6 grey lighten-2">
                  Update Profile Image
                </v-card-title>

                <v-card-text>
                  <v-layout wrap>
                    <v-col cols="12">
                      <v-layout>
                        <v-col cols="12" align="center" justify="center">
                          <v-icon size="100" @click="onPickAvatar">
                            mdi-camera
                          </v-icon>
                          <input
                            type="file"
                            style="display:none;"
                            ref="fileInput"
                            accept="image/*"
                            @change="avatarPicked"
                          />
                          <v-progress-linear
                            class="mt-3"
                            color="#7CBF46"
                            v-show="imageLoader"
                            :indeterminate="true"
                          ></v-progress-linear>
                        </v-col>
                      </v-layout>
                      <v-layout>
                        <v-col cols="12" v-show="preview">
                          <v-layout>
                            <v-img
                              class="centerImg"
                              contain
                              :ref="'image'"
                              height="150"
                              align="center"
                            >
                            </v-img>
                          </v-layout>
                        </v-col>
                      </v-layout>
                    </v-col>
                  </v-layout>
                  <v-layout wrap>
                    <v-col cols="12" align="center">
                      <v-btn
                        dense
                        color="#000000"
                        dark
                        @click="dialogImageUpdate = false"
                        >Continue</v-btn
                      >
                    </v-col>
                  </v-layout>
                </v-card-text>
              </v-card>
            </v-dialog>
          </v-col>
        </v-layout>

        <v-layout wrap>
          <v-col cols="12" md="8" offset-md="2" align="center">
            <v-layout wrap>
              <v-text-field
                solo
                color="#FA9600"
                label="First Name"
                v-model="userDetail.firstName"
              ></v-text-field>
            </v-layout>
            <v-layout wrap>
              <v-text-field
                solo
                color="#FA9600"
                label="Last Name"
                v-model="userDetail.lastName"
              ></v-text-field>
            </v-layout>
            <v-layout wrap>
              <v-text-field
                solo
                color="#FA9600"
                label="Email"
                disabled
                v-model="userDetail.email"
              ></v-text-field>
            </v-layout>
            <v-layout wrap>
              <v-menu
                ref="menu"
                v-model="menu"
                :close-on-content-click="false"
                :return-value.sync="date"
                transition="scale-transition"
                offset-y
                min-width="auto"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field
                    v-model="userDetail.dob"
                    label="Date of Birth"
                    prepend-icon="mdi-calendar"
                    readonly
                    v-bind="attrs"
                    v-on="on"
                  ></v-text-field>
                </template>
                <v-date-picker v-model="userDetail.dob" no-title scrollable>
                  <v-spacer></v-spacer>
                  <v-btn text color="primary" @click="menu = false">
                    Cancel
                  </v-btn>
                  <v-btn
                    text
                    color="primary"
                    @click="$refs.menu.save(userDetail.dob)"
                  >
                    OK
                  </v-btn>
                </v-date-picker>
              </v-menu>
            </v-layout>
            <v-layout wrap>
              <v-text-field
                solo
                label="Phone Number"
                disabled
                color="#FA9600"
                v-model="userDetail.phoneNumber"
              ></v-text-field>
            </v-layout>
            <v-layout wrap>
              <v-select
                :items="country"
                label="Select Country"
                prepend-inner-icon="mdi-flag"
                solo
                item-text="name"
                @change="getCountryStates"
              ></v-select>
            </v-layout>
            <v-layout wrap>
              <v-select
                :items="states"
                label="Select State"
                solo
                item-text="name"
                @change="getStateCities"
              ></v-select>
            </v-layout>
            <v-layout wrap>
              <v-select
                :items="cities"
                v-model="userDetail.city"
                label="Select City"
                solo
                item-text="name"
              ></v-select>
            </v-layout>

            <v-layout>
              <v-progress-linear
                color="#000000"
                v-show="loader"
                :indeterminate="true"
              ></v-progress-linear>
            </v-layout>

            <!-- Success Dialog -->
            <v-dialog v-model="dialogSuccess" width="400" persistent>
              <v-card>
                <v-card-text>
                  <v-layout class="mt-8">
                    <v-col cols="12" align="center">
                      <v-icon size="140" color="green"
                        >mdi-checkbox-marked-circle</v-icon
                      >
                      <br />
                      <h5>Profile updated successfully</h5>
                    </v-col>
                  </v-layout>
                </v-card-text>
              </v-card>
            </v-dialog>

            <v-layout wrap>
              <v-btn color="#FA9600" block dark @click="updateProfile">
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
import { City, Country, State } from "country-state-city";

export default {
  name: "Settings",
  components: {
    SettingsMenu,
  },
  data: () => ({
    dialogImageUpdate: false,
    dialogSuccess: false,
    userDetails: {},
    loader: false,
    imageLoader: false,
    date: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    menu: false,
    preview: false,
    country: [],
    states: [],
    userDetail: {
      firstName: "",
      lastName: "",
      address: "",
      dob: "",
      gender: "",
      imagePath: null,
    },
    image: "",
    userId: "",
    token: "",
    cities: [],
    selectedCountryCode: "",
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
          this.userDetail = response.data.data;
          console.log(response);
        });
    },

    getCountry() {
      this.country = Country.getAllCountries();
    },

    getCountryStates(evt) {
      this.country.forEach((element) => {
        if (element.name == evt) {
          this.states = State.getStatesOfCountry(element.isoCode);
          this.selectedCountryCode = element.isoCode;
        }
      });
    },

    getStateCities(evt) {
      this.states.forEach((element) => {
        if (element.name == evt) {
          this.cities = City.getCitiesOfState(
            this.selectedCountryCode,
            element.isoCode
          );
        }
      });
    },

    onPickAvatar() {
      //this.imageLoader = true;
      this.$refs.fileInput.click();
    },

    avatarPicked(e) {
      this.preview = true;
      //this.imageLoader = false;
      const selectedFiles = e.target.files[0];

      this.image = selectedFiles;

      let reader = new FileReader();
      reader.onload = () => {
        this.$refs.image.src = reader.result;
      };

      reader.readAsDataURL(this.image);
    },

    openImageDialog() {
      this.dialogImageUpdate = true;
    },

    updateProfile() {
      this.loader = true;
      this.errorMessage = "";
      this.dialogSuccess = false;

      const formdata = new FormData();

      formdata.append("image", this.image);
      formdata.append("firstName", this.userDetail.firstName);
      formdata.append("lastName", this.userDetail.lastName);
      formdata.append("address", this.userDetail.address);
      formdata.append("dob", this.userDetail.dob);
      formdata.append("gender", this.userDetail.gender);

      this.$http
        .post("https://api.caj37.com/v1/update-profile", formdata, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.dialogSuccess = true;
          location.reload();
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
          this.errorMessage = error.response.data.message;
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
