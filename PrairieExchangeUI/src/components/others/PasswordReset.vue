<template>
  <v-layout style="margin: 0px; padding: 0px; width: 100%;">
    <v-row>
      <v-col col="12" md="5">
        <v-row wrap>
          <v-col cols="8" offset="2">
            <v-row style="margin-top:100px;">
              <v-col cols="12" align="center">
                <router-link to="/">
                  <v-img class="centerImg2" :src="'img/logo.png'" />
                </router-link>
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" align="center" justify="center">
                <span class="titleStyleColor">Reset</span>
                <span class="titleStyle"> Password</span>
              </v-col>
            </v-row>

            <v-row>
              <v-progress-linear
                color="#fa9600"
                v-show="loader"
                :indeterminate="true"
              ></v-progress-linear>
              <v-col cols="12">
                <v-row>
                  <v-text-field
                    name="password"
                    label="New Password"
                    outlined
                    :append-icon="show2 ? 'mdi-eye' : 'mdi-eye-off'"
                    :rules="[rules.required, rules.min]"
                    :type="show2 ? 'text' : 'password'"
                    id="newpassword"
                    dense
                    v-model="passwordData.password"
                    @click:append="show2 = !show2"
                    color="#fa9600"
                  ></v-text-field>
                </v-row>

                <v-layout color="#BD2121">
                  <h5 class="text-danger" align="center">
                    {{ errorMessage }}
                  </h5>
                </v-layout>

                <v-layout>
                  <v-btn
                    align="center"
                    class="buttonStyle"
                    @click.native="changePassword"
                    block
                  >
                    Reset
                  </v-btn>
                </v-layout>

                <!-- Success Dialog -->
                <v-dialog v-model="dialog" width="400" persistent>
                  <v-card>
                    <v-card-text>
                      <v-layout>
                        <v-col cols="11" align="center">
                          <v-icon size="100" color="green"
                            >mdi-checkbox-marked-circle</v-icon
                          >
                          <br />
                          <h6>Password updated successfully.</h6>
                          <br />
                          <v-btn dense color="#FA9600" rounded dark :to="'/'"
                            >Login</v-btn
                          >
                        </v-col>
                      </v-layout>
                    </v-card-text>
                  </v-card>
                </v-dialog>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
      <v-col col="12" md="7" class="loginPadding hidden-sm-and-down">
        <div class="overlay"></div>
      </v-col>
    </v-row>
  </v-layout>
</template>

<script>
export default {
  name: "PasswordReset",

  data: () => ({
    dialog: false,
    loader: false,
    checkbox: false,
    errorMessage: "",
    errorMessage2: "",
    show3: false,
    show2: false,
    passwordData: {
      password: "",
    },
    rules: {
      required: (value) => !!value || "Required.",
      min: (v) => v.length >= 8 || "Min 8 characters",
    },
  }),
  methods: {
    changePassword() {
      this.loader = true;
      this.errorMessage = "";

      this.$http
        .post(
          "https://api.caj37.com/v1/reset-password/" +
            this.$route.params.userId,
          this.passwordData
        )
        .then(() => {
          this.loader = false;
          this.dialog = true;
        })
        .catch((error) => {
          this.loader = false;
          this.errorMessage = error.response.data.data;
        });
    },
  },
};
</script>

<style scoped>
.overlay {
  background-color: rgba(0, 0, 0, 0.4);
  height: 100%;
}

.loginPadding {
  margin: 0px !important;
  padding: 0px !important;
  background: url("/img/forgotPassword.jpeg") no-repeat center right fixed !important;
  -webkit-background-size: cover;
  -moz-background-size: cover;
  -o-background-size: cover;
  background-size: cover;
  height: 100vh;
}

.titleStyle {
  width: 411px;
  font-family: ABeeZee;
  font-style: normal;
  font-weight: normal;
  font-size: 30px;
  color: #fa9600;
}

.titleStyleColor {
  width: 411px;
  font-family: ABeeZee;
  font-style: normal;
  font-weight: normal;
  font-size: 30px;
  color: #000000;
}

.centerImg {
  display: block;
  margin-left: auto;
  margin-right: auto;
  width: 20%;
  text-align: center;
}

.centerImg2 {
  display: block;
  margin-left: auto;
  margin-right: auto;
  width: 40%;
  text-align: center;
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
