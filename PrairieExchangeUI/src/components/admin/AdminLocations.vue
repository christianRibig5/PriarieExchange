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
                <h5>System Locations (Country/States/Cities)</h5>
              </v-layout>

              <v-row>
                <v-progress-linear
                  color="#000000"
                  v-show="loader"
                  :indeterminate="true"
                ></v-progress-linear>
              </v-row>

              <!-- Create a country module---->
              <v-layout wrap>
                <v-col cols="12" md="9">
                  <v-text-field
                    label="Search"
                    append-icon="mdi-magnify"
                    color="#000000"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="3">
                  <v-dialog v-model="dialogAddCountry" width="500">
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn small v-bind="attrs" v-on="on">Add Country</v-btn>
                    </template>

                    <v-card>
                      <v-card-title class="text-h5 grey lighten-2">
                        Add Country
                      </v-card-title>

                      <v-card-text>
                        <v-layout wrap>
                          <v-col cols="12">
                            <v-layout>
                              <v-text-field
                                dense
                                type="text"
                                label="Country Name"
                                v-model="country"
                                outlined
                              >
                              </v-text-field>
                            </v-layout>

                            <v-layout>
                              <v-col cols="12" align="center">
                                <v-btn
                                  class="buttonStyle"
                                  @click="createCountry"
                                >
                                  Add Country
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
                            COUNTRY
                          </th>
                          <th class="text-left">
                            STATES
                          </th>
                          <th class="text-left">
                            ACTIONS
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="(country, index) in countryLists"
                          :key="index"
                        >
                          <td>
                            {{ country.name }}
                          </td>
                          <td>
                            <v-btn small @click="viewStates(country)"
                              >View States</v-btn
                            >
                          </td>
                          <td>
                            <v-btn
                              small
                              @click="openEditCountryDialog(country)"
                              class="mr-3"
                              >edit</v-btn
                            >
                            <v-btn
                              small
                              color="red"
                              dark
                              @click="showDeleteCountryDialog(country)"
                              >Delete</v-btn
                            >
                          </td>
                        </tr>

                        <v-dialog v-model="dialogViewStatelist" width="500">
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <v-btn @click="toggleStateStatus"
                                >Add State</v-btn
                              >
                              <v-spacer></v-spacer>
                              <v-btn icon dark @click="closeStateDialog">
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap v-if="newState == false">
                                <v-col cols="12">
                                  <v-layout wrap>
                                    <v-col
                                      cols="12"
                                      align="center"
                                      class="text-success"
                                    >
                                      <h5>{{ editStateMessage }}</h5>
                                    </v-col>
                                  </v-layout>
                                  <v-simple-table fixed-header height="500px">
                                    <template v-slot:default>
                                      <thead>
                                        <tr>
                                          <th class="text-left">
                                            STATES
                                          </th>
                                          <th class="text-left">
                                            VIEW CITIES
                                          </th>
                                          <th class="text-left">
                                            ACTIONS
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        <tr
                                          v-for="(state, index) in stateLists"
                                          :key="index"
                                        >
                                          <td>
                                            {{ state.name }}
                                          </td>
                                          <td>
                                            <v-btn
                                              small
                                              @click="viewCities(state)"
                                              >View cities</v-btn
                                            >
                                          </td>
                                          <td>
                                            <v-layout wrap>
                                              <v-col cols="12" md="4">
                                                <v-btn
                                                  small
                                                  @click="
                                                    openEditStateDialog(state)
                                                  "
                                                  >edit</v-btn
                                                >
                                                <v-btn
                                                  small
                                                  color="red"
                                                  dark
                                                  @click="
                                                    showDeleteStateDialog(state)
                                                  "
                                                  >Delete</v-btn
                                                >
                                              </v-col>
                                            </v-layout>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </template>
                                  </v-simple-table>
                                </v-col>
                              </v-layout>

                              <v-layout wrap v-if="newState">
                                <v-col cols="12">
                                  <v-layout>
                                    <v-text-field
                                      dense
                                      type="text"
                                      label="State Name"
                                      v-model="stateData.name"
                                      outlined
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="createState"
                                      >
                                        Add State
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog v-model="dialogViewCitylist" width="500">
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <v-btn @click="toggleCityStatus">Add City</v-btn>
                              <v-spacer></v-spacer>
                              <v-btn icon dark @click="closeCityDialog">
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap v-if="newCity == false">
                                <v-col cols="12">
                                  <v-layout wrap>
                                    <v-col
                                      cols="12"
                                      align="center"
                                      class="text-success"
                                    >
                                      <h5>{{ editCityMessage }}</h5>
                                    </v-col>
                                  </v-layout>
                                  <v-simple-table fixed-header height="500px">
                                    <template v-slot:default>
                                      <thead>
                                        <tr>
                                          <th class="text-left">
                                            CITY
                                          </th>
                                          <th class="text-left">
                                            ACTIONS
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        <tr
                                          v-for="(city, index) in citiesLists"
                                          :key="index"
                                        >
                                          <td>
                                            {{ city.name }}
                                          </td>
                                          <td>
                                            <v-layout wrap>
                                              <v-col cols="12" md="4">
                                                <v-btn
                                                  small
                                                  @click="
                                                    openEditCityDialog(city)
                                                  "
                                                  >edit</v-btn
                                                >
                                                <v-btn
                                                  small
                                                  color="red"
                                                  dark
                                                  @click="
                                                    showDeleteCityDialog(city)
                                                  "
                                                  >Delete</v-btn
                                                >
                                              </v-col>
                                            </v-layout>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </template>
                                  </v-simple-table>
                                </v-col>
                              </v-layout>

                              <v-layout wrap v-if="newCity">
                                <v-col cols="12">
                                  <v-layout>
                                    <v-text-field
                                      dense
                                      type="text"
                                      label="City Name"
                                      v-model="cityData.name"
                                      outlined
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="createCity"
                                      >
                                        Add City
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog
                          v-model="dialogEditCountry"
                          width="500"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Edit Country</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="dialogEditCountry = false"
                              >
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
                                      label="Country Name"
                                      v-model="updateCountryData.name"
                                      outlined
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="editCountry"
                                      >
                                        Update Country
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog
                          v-model="dialogEditState"
                          width="500"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Edit State</span>
                              <v-spacer></v-spacer>
                              <v-btn icon dark @click="dialogEditState = false">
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
                                      label="State Name"
                                      v-model="updateStateData.name"
                                      outlined
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="editState"
                                      >
                                        Update State
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog
                          v-model="dialogEditCity"
                          width="500"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Edit City</span>
                              <v-spacer></v-spacer>
                              <v-btn icon dark @click="dialogEditCity = false">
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
                                      label="City Name"
                                      v-model="updateCityData.name"
                                      outlined
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-progress-linear
                                      color="#000000"
                                      v-show="loader3"
                                      :indeterminate="true"
                                    ></v-progress-linear>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="editCity"
                                      >
                                        Update City
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog
                          v-model="deleteCountryDialog"
                          width="400"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Delete Country</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="deleteCountryDialog = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  <p>
                                    Are you sure you want to delete the country
                                    ({{ countryDetail.name }}) and all it's
                                    states and cities?
                                  </p>
                                  <v-layout wrap>
                                    <v-col cols="12">
                                      <v-btn
                                        dense
                                        rounded
                                        color="red"
                                        dark
                                        @click="deleteCountry"
                                        >Yes</v-btn
                                      >
                                      <v-btn
                                        dense
                                        color="#000000"
                                        dark
                                        rounded
                                        @click="deleteCountryDialog = false"
                                        >No</v-btn
                                      >
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog
                          v-model="deleteStateDialog"
                          width="400"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Delete State</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="deleteStateDialog = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  <p>
                                    Are you sure you want to delete
                                    {{ stateDetail.name }}?
                                  </p>
                                  <v-layout wrap>
                                    <v-col cols="12">
                                      <v-btn
                                        dense
                                        rounded
                                        color="red"
                                        dark
                                        @click="deleteState"
                                        >Yes</v-btn
                                      >
                                      <v-btn
                                        dense
                                        color="#000000"
                                        dark
                                        rounded
                                        @click="deleteStateDialog = false"
                                        >No</v-btn
                                      >
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog
                          v-model="deleteCityDialog"
                          width="400"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Delete City</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="deleteCityDialog = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  <p>
                                    Are you sure you want to delete the city
                                    {{ cityDetail.name }}?
                                  </p>
                                  <v-layout wrap>
                                    <v-col cols="12">
                                      <v-btn
                                        dense
                                        rounded
                                        color="red"
                                        dark
                                        @click="deleteCity"
                                        >Yes</v-btn
                                      >
                                      <v-btn
                                        dense
                                        color="#000000"
                                        dark
                                        rounded
                                        @click="deleteCityDialog = false"
                                        >No</v-btn
                                      >
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>
                      </tbody>
                    </template>
                  </v-simple-table>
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
  name: "AdminLocations",
  components: {
    AdminMenu,
  },
  data() {
    return {
      dialogViewStatelist: false,
      dialogViewCitylist: false,
      deleteCountryDialog: false,
      deleteStateDialog: false,
      deleteCityDialog: false,
      country: "",
      countryLists: [],
      stateLists: [],
      citiesLists: [],
      dialogEditState: false,
      dialogEditCity: false,
      dialogEditCountry: false,
      newState: false,
      newCity: false,
      dialogAddCountry: false,
      loader: false,
      loader3: false,
      stateId: "",
      categoryData: {
        name: "",
      },
      updateCountryData: {
        countryId: "",
        name: "",
      },
      updateStateData: {
        countryId: "",
        stateId: "",
        name: "",
      },
      updateCityData: {
        stateId: "",
        cityId: "",
        name: "",
      },
      stateData: {
        countryId: "",
        name: "",
      },
      cityData: {
        stateId: "",
        name: "",
      },
      cityData2: {
        stateId: "",
        cityId: "",
        name: "",
      },
      userId: "",
      token: "",
      countryDetail: {
        countryId: "",
      },
      stateDetail: {
        stateId: "",
      },
      cityDetail: {
        cityId: "",
      },
      editCityMessage: "",
      editStateMessage: "",
    };
  },
  created() {
    this.setAuthenticatedUser();
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.getCountries();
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
    getCountries() {
      this.$http
        .get("https://api.caj37.com/v1/countries", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.countryLists = response.data.data;
        });
    },

    viewStates(country) {
      this.dialogViewStatelist = true;
      this.stateLists = country.States;
      this.stateData.countryId = country.countryId;
      this.updateStateData.countryId = country.countryId;
    },

    viewCities(states) {
      this.dialogViewCitylist = true;
      this.citiesLists = states.Cities;
      this.cityData.stateId = states.stateId;
      this.updateStateData.stateId = states.stateId;
    },

    openEditCountryDialog(country) {
      this.dialogEditCountry = true;
      this.updateCountryData = country;
    },

    openEditStateDialog(state) {
      this.dialogEditState = true;
      this.updateStateData = state;
    },

    openEditCityDialog(city) {
      this.dialogEditCity = true;
      this.updateCityData = city;
    },

    toggleStateStatus() {
      this.newState = true;
    },

    toggleCityStatus() {
      this.newCity = true;
    },

    createCountry() {
      this.loader = true;
      this.errorMessage = "";

      const data = {
        name: this.country,
        iso2: this.country.substring(0, 2),
      };

      this.$http
        .post("https://api.caj37.com/v1/country", data, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.countryLists.push(response.data.data);
          this.dialogAddCountry = false;
          this.loader = false;
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    createState() {
      this.loader = true;
      this.errorMessage = "";

      const data = {
        countryId: this.stateData.countryId,
        name: this.stateData.name,
        iso2: this.stateData.name.substring(0, 2),
      };

      this.$http
        .post("https://api.caj37.com/v1/state", data, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.stateLists.push(response.data.data);
          this.newState = false;
          this.loader = false;
        })
        .catch(() => {
          this.loader = false;
        });
    },

    createCity() {
      this.loader = true;
      this.errorMessage = "";
      this.$http
        .post("https://api.caj37.com/v1/city", this.cityData, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          //location.reload();
          this.citiesLists.push(response.data.data);
          this.newCity = false;
          this.loader = false;
          console.log(response);
        })
        .catch(() => {
          this.loader = false;
        });
    },

    editCountry() {
      this.loader = true;
      const data = {
        countryId: this.updateCountryData.countryId,
        name: this.updateCountryData.name,
      };

      this.$http
        .post("https://api.caj37.com/v1/update-country", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          location.reload();
        })
        .catch(() => {
          this.loader = false;
        });
    },

    editState() {
      this.loader = true;
      this.editStateMessage = "";
      const data = {
        stateId: this.updateStateData.stateId,
        countryId: this.stateData.countryId,
        name: this.updateStateData.name,
      };

      this.$http
        .post("https://api.caj37.com/v1/update-state", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.dialogEditState = false;
          this.editStateMessage = "State updated successfully";
          this.loader = false;
        });
    },

    editCity() {
      this.loader3 = true;
      this.editCityMessage = "";
      const data = {
        stateId: this.cityData.stateId,
        cityId: this.updateCityData.cityId,
        name: this.updateCityData.name,
      };

      this.$http
        .post("https://api.caj37.com/v1/update-city", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.dialogEditCity = false;
          this.editCityMessage = "City updated successfully";
          this.loader3 = false;
          //location.reload();
        });
    },

    closeStateDialog() {
      this.dialogViewStatelist = false;
      this.newState = false;
    },

    closeCityDialog() {
      this.dialogViewCitylist = false;
      this.newCity = false;
    },

    showDeleteCountryDialog(country) {
      this.countryDetail = country;
      this.deleteCountryDialog = true;
    },

    showDeleteStateDialog(state) {
      this.stateDetail = state;
      this.deleteStateDialog = true;
    },

    showDeleteCityDialog(city) {
      this.cityDetail = city;
      this.deleteCityDialog = true;
    },

    deleteCountry() {
      this.loader = true;
      this.$http
        .delete(
          "https://api.caj37.com/v1/delete-country/" +
            this.countryDetail.countryId,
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

    deleteState() {
      this.loader = true;
      this.$http
        .delete(
          "https://api.caj37.com/v1/delete-state/" + this.stateDetail.stateId,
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

    deleteCity() {
      this.loader = true;
      this.$http
        .delete(
          "https://api.caj37.com/v1/delete-city/" + this.cityDetail.cityId,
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
