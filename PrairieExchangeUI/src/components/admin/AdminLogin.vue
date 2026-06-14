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
                <span class="titleStyleColor">Admin</span>
                <span class="titleStyle"> Signin</span>
              </v-col>
            </v-row>

            <v-row>
              <v-layout wrap>
                <v-progress-linear
                  color="#fa9600"
                  v-show="loader"
                  :indeterminate="true"
                ></v-progress-linear>
              </v-layout>

              <v-layout color="#BD2121">
                <h5 class="text-danger" align="center">
                  {{ errorMessage }}
                </h5>
              </v-layout>

              <v-col cols="12">
                <v-row>
                  <v-text-field
                    v-model="login.email"
                    label="Admin Email"
                    append-icon="mdi-email"
                    outlined
                    dense
                    color="#fa9600"
                  ></v-text-field>
                </v-row>

                <v-row>
                  <v-text-field
                    name="password"
                    label="Password"
                    outlined
                    :append-icon="show3 ? 'mdi-eye' : 'mdi-eye-off'"
                    :rules="[rules.required, rules.min]"
                    :type="show3 ? 'text' : 'password'"
                    id="password"
                    dense
                    v-model="login.password"
                    @click:append="show3 = !show3"
                    color="#fa9600"
                  ></v-text-field>
                </v-row>

                <!-- <v-layout wrap>
                  <v-switch v-model="checkbox" color="#72bd61">
                    <template v-slot:label>
                      <div>
                        remember login
                      </div>
                    </template>
                  </v-switch>
                </v-layout> -->

                <v-layout>
                  <v-btn
                    align="center"
                    class="buttonStyle"
                    @click.native="signin"
                    block
                  >
                    Sign In
                  </v-btn>
                </v-layout>

                <v-dialog v-model="dialog" width="400" persistent>
                  <v-card>
                    <v-card-text>
                      <v-layout wrap>
                        <v-col cols="12" align="center">
                          <p>
                            <v-progress-linear
                              color="#fa9600"
                              v-show="loader2"
                              :indeterminate="true"
                            ></v-progress-linear>
                          </p>
                          <p>
                            <v-icon size="60">mdi-lock</v-icon>
                          </p>
                          <p>
                            Enter admin verification code
                          </p>
                          <h5 class="text-danger" align="center">
                            {{ errorMessage2 }}
                          </h5>
                          <p>
                            <v-text-field
                              dense
                              outlined
                              label="enter code"
                              append-icon="mdi-lock"
                              v-model="adminVerify.code"
                            >
                            </v-text-field>
                          </p>
                          <p>
                            <v-btn class="buttonStyle" @click="verifyAdmin">
                              Unlock access
                            </v-btn>
                          </p>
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
  name: "AdminLogin",

  data: () => ({
    dialog: false,
    loader: false,
    loader2: false,
    checkbox: false,
    errorMessage: "",
    errorMessage2: "",
    show3: false,
    login: {
      email: "",
      password: "",
    },
    adminVerify: {
      adminId: "",
      code: "",
    },
    rules: {
      required: (value) => !!value || "Required.",
      min: (v) => v.length >= 8 || "Min 8 characters",
    },
  }),
  computed: {
    // email: {
    //   get() {
    //     return `${this.login.email}`;
    //   },
    //   set(newValue) {
    //     this.login.email = newValue;
    //     this.adminVerify.email = newValue;
    //   },
    // },
  },
  methods: {
    signin() {
      this.loader = true;
      this.errorMessage = "";

      const data = {
        email: this.login.email.trim(),
        password: this.login.password,
      };

      this.$http
        .post("https://api.caj37.com/v1/login-admin", data)
        .then((response) => {
          this.adminVerify.adminId = response.data.adminId;
          this.loader = false;
          this.dialog = true;
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response.data.data);
          if (error.response.data.data.length >= 1) {
            this.errorMessage = error.response.data.data.toString();
          }
        });
    },

    verifyAdmin() {
      this.loader2 = true;
      this.errorMessage2 = "";

      this.$http
        .post("https://api.caj37.com/v1/verify-admin-login", this.adminVerify)
        .then((response) => {
          console.log(response);
          this.$auth.setToken(response.data.token, 240 + Date.now());
          this.$auth.setAuthenticatedUser(response.data.data);
          localStorage.setItem("userId", response.data.data.adminId);
          this.$router.push({
            path: "/admin/0/dashboard",
          });
        })
        .catch((error) => {
          this.loader2 = false;
          this.errorMessage2 = error.response.data.data;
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
  background: url("/img/adminloginImg.png") no-repeat center right fixed !important;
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
