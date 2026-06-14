<template>
  <v-container class="mt-5" style="margin-top:20px;margin-bottom:50px;">
    <v-row wrap>
      <SettingsMenu></SettingsMenu>
      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h4><b>Change Phone Number</b></h4>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout wrap>
          <v-col cols="12" md="8" offset-md="2" align="center">
            <v-layout wrap class="mt-10" v-if="!startEditting">
              <v-col cols="9">
                <v-text-field
                  outlined
                  color="#FA9600"
                  label="Your Phone Number"
                  v-model="userDetail.phoneNumber"
                  dense
                  disabled
                ></v-text-field>
              </v-col>
              <v-col cols="3" class="mt-1">
                <v-btn small @click="toggleEdit">
                  <v-icon>mdi-note-edit-outline</v-icon>
                </v-btn>
              </v-col>
            </v-layout>

            <v-layout wrap class="mt-10" v-if="startEditting">
              <v-col cols="12">
                <v-layout wrap class="bgGray">
                  There are two (2) ways to change your Phone Number.
                </v-layout>

                <v-layout wrap class="bgBorderd">
                  <v-col cols="2">
                    <v-avatar size="40" color="#EFEFEF">
                      <v-icon dark size="25" color="#FA9600">
                        mdi-cellphone-information
                      </v-icon>
                    </v-avatar>
                  </v-col>
                  <v-col cols="8">
                    <p class="mt-2">
                      Send a code to your old number:
                      {{ userDetail.phoneNumber }}
                    </p>
                  </v-col>
                  <v-col cols="2" align="right">
                    <v-progress-linear
                      class="mt-3"
                      color="#000000"
                      v-show="Smsloader"
                      :indeterminate="true"
                    ></v-progress-linear>
                    <v-icon
                      dark
                      size="25"
                      color="#000000"
                      class="mt-2"
                      @click="sendOtp"
                    >
                      mdi-arrow-right-drop-circle-outline
                    </v-icon>
                  </v-col>
                </v-layout>

                <v-layout wrap class="bgBorderd mt-3">
                  <v-col cols="2">
                    <v-avatar size="40" color="#EFEFEF">
                      <v-icon dark size="25" color="#FA9600">
                        mdi-paperclip
                      </v-icon>
                    </v-avatar>
                  </v-col>
                  <v-col cols="8" align="left">
                    <span class="mt-2">
                      Attach your ID
                    </span>
                    <br />
                    <span style="font-size:12px;">
                      If you have no access to your old phone number, please use
                      this method.
                    </span>
                  </v-col>
                  <v-col cols="2" align="right">
                    <v-dialog v-model="dialogIDVerification" width="500">
                      <template v-slot:activator="{ on, attrs }">
                        <v-btn
                          color="red lighten-2"
                          dark
                          text
                          v-bind="attrs"
                          v-on="on"
                          small
                        >
                          <v-icon dark size="25" color="#000000" class="mt-2">
                            mdi-arrow-right-drop-circle-outline
                          </v-icon>
                        </v-btn>
                      </template>

                      <v-card>
                        <v-card-title class="text-h5 grey lighten-2">
                          Change Phone Number
                        </v-card-title>

                        <v-card-text>
                          <v-layout class="mt-8">
                            <v-col cols="12" md="6">
                              <v-select
                                :items="[
                                  'Passport',
                                  'Drivers Licence',
                                  'NIN (National Identity Number)',
                                  'Voter\'s Card',
                                ]"
                                v-model="verificationData.idType"
                                label="Choose document type"
                              ></v-select>
                            </v-col>
                            <v-col cols="12" md="6">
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
                                    v-model="verificationData.dob"
                                    label="Date of Birth"
                                    readonly
                                    v-bind="attrs"
                                    v-on="on"
                                  ></v-text-field>
                                </template>
                                <v-date-picker
                                  v-model="verificationData.dob"
                                  no-title
                                  scrollable
                                >
                                  <v-spacer></v-spacer>
                                  <v-btn
                                    text
                                    color="primary"
                                    @click="menu = false"
                                  >
                                    Cancel
                                  </v-btn>
                                  <v-btn
                                    text
                                    color="primary"
                                    @click="
                                      $refs.menu.save(verificationData.dob)
                                    "
                                  >
                                    OK
                                  </v-btn>
                                </v-date-picker>
                              </v-menu>
                            </v-col>
                          </v-layout>
                          <v-layout wrap>
                            <v-col cols="12" md="6">
                              <v-text-field
                                v-model="verificationData.idNumber"
                                label="Document ID"
                              ></v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                              <v-text-field
                                v-model="verificationData.phoneNumber"
                                label="New Phone Number"
                              ></v-text-field>
                            </v-col>
                          </v-layout>
                          <v-layout wrap>
                            <v-col cols="12" md="6">
                              <v-text-field
                                v-model="verificationData.firstName"
                                label="First Name"
                              ></v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                              <v-text-field
                                v-model="verificationData.lastName"
                                label="Last Name"
                              ></v-text-field>
                            </v-col>
                          </v-layout>
                          <v-layout wrap>
                            <v-col cols="12">
                              <v-file-input
                                label="Attach Doc"
                                v-model="verificationData.docImage"
                              ></v-file-input>
                            </v-col>
                          </v-layout>

                          <v-layout>
                            <v-progress-linear
                              color="#000000"
                              v-show="loader2"
                              :indeterminate="true"
                            ></v-progress-linear>
                          </v-layout>

                          <v-layout wrap>
                            <v-col cols="12" align="center">
                              <p>
                                Please note, by submitting any information and
                                document to our customer support for processing
                                of such data for use in identification and
                                authentication that such processing is also
                                required to continue providing our services to
                                you.
                              </p>
                            </v-col>
                          </v-layout>

                          <v-layout>
                            <v-col cols="12" align="center">
                              <v-btn
                                color="#FA9600"
                                dense
                                dark
                                @click="submitVerificationFiles"
                              >
                                APPLY
                              </v-btn>
                            </v-col>
                          </v-layout>
                        </v-card-text>
                      </v-card>
                    </v-dialog>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>

            <v-dialog
              v-model="dialogOTPCodeVerification"
              width="500"
              persistent
            >
              <v-card>
                <v-card-title class="text-h5 grey lighten-2">
                  Caj37 sent a code to {{ userDetail.phoneNumber }}
                </v-card-title>

                <v-card-text>
                  <v-layout class="mt-8">
                    <v-progress-linear
                      class="mt-3"
                      color="#000000"
                      v-show="Verificationloader"
                      :indeterminate="true"
                    ></v-progress-linear>
                  </v-layout>
                  <v-layout class="mt-8">
                    <v-col cols="12" md="8" offset-md="2">
                      <v-text-field
                        v-model="OTPData.pin"
                        label="Enter Code Here"
                      ></v-text-field>
                    </v-col>
                  </v-layout>
                  <v-layout>
                    <v-col cols="12" align="center">
                      <v-btn color="#FA9600" dense dark @click="verifyOTPCode">
                        Verify Code
                      </v-btn>
                    </v-col>
                  </v-layout>
                  <!-- <v-layout>
                    <v-col cols="12" align="center">
                      <v-btn
                        color="primary"
                        text
                        @click="dialogOTPCodeVerification = false"
                      >
                        Resend in 20 Secs
                      </v-btn>
                    </v-col>
                  </v-layout> -->
                </v-card-text>
              </v-card>
            </v-dialog>

            <v-dialog v-model="dialogChangePhoneNumber" width="500" persistent>
              <v-card>
                <v-card-title class="text-h5 grey lighten-2">
                  Change Phone Number
                </v-card-title>

                <v-card-text>
                  <v-layout class="mt-8">
                    <v-progress-linear
                      class="mt-3"
                      color="#000000"
                      v-show="Verificationloader"
                      :indeterminate="true"
                    ></v-progress-linear>
                  </v-layout>
                  <v-layout class="mt-8">
                    <v-col cols="12" md="8" offset-md="2">
                      <v-text-field
                        label="New Phone Number"
                        solo
                        v-model="UserData.phoneNumber"
                      ></v-text-field>
                    </v-col>
                  </v-layout>
                  <v-layout>
                    <v-col cols="12" align="center">
                      <v-btn color="#FA9600" dense dark @click="saveNewNumber">
                        Save
                      </v-btn>
                    </v-col>
                  </v-layout>
                </v-card-text>
              </v-card>
            </v-dialog>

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
                      <h5>Phone Number Changed Successfully</h5>
                    </v-col>
                  </v-layout>
                </v-card-text>
              </v-card>
            </v-dialog>

            <!-- Success Dialog -->
            <v-dialog v-model="dialogAdminSuccess" width="400" persistent>
              <v-card>
                <v-card-text>
                  <v-layout class="mt-8">
                    <v-col cols="12" align="center">
                      <v-icon size="140" color="green"
                        >mdi-checkbox-marked-circle</v-icon
                      >
                      <br />
                      <p>
                        Change Phone Number Request submitted successfully. As
                        soon as your ID is verified, your phone number will take
                        effect.
                      </p>
                    </v-col>
                  </v-layout>
                </v-card-text>
              </v-card>
            </v-dialog>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import SettingsMenu from "../others/SettingsMenu";

export default {
  name: "PhoneNumberSettings",
  components: {
    SettingsMenu,
  },
  data: () => ({
    dialogOTPCodeVerification: false,
    dialogIDVerification: false,
    dialogChangePhoneNumber: false,
    dialogSuccess: false,
    dialogAdminSuccess: false,
    Smsloader: false,
    loader2: false,
    Verificationloader: false,
    userDetail: {},
    UserData: {
      phoneNumber: "",
    },
    OTPData: {
      pinId: "",
      pin: "",
    },
    verificationData: {
      idType: "",
      idNumber: "",
      dob: "",
      firstName: "",
      lastName: "",
      phoneNumber: "",
      docImage: null,
    },
    startEditting: false,
    userId: "",
    token: "",
    date: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .substr(0, 10),
    menu: false,
  }),
  created() {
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
          this.userDetail = response.data.data;
          this.UserData.phoneNumber = response.data.data.phoneNumber;
        });
    },
    toggleEdit() {
      const self = this;
      self.startEditting = true;
    },
    sendOtp() {
      const data = {
        phoneNumber: this.UserData.phoneNumber.replace(0, "234"),
      };

      this.Smsloader = true;
      this.$http
        .post("https://api.caj37.com/v1/send-otp", data, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.OTPData.pinId = response.data.data.pinId;
          this.Smsloader = false;
          this.dialogOTPCodeVerification = true;
        });
    },

    verifyOTPCode() {
      this.Verificationloader = true;
      this.dialogChangePhoneNumber = false;
      this.$http
        .post("https://api.caj37.com/v1/verify-otp", this.OTPData, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.Verificationloader = false;
          this.dialogOTPCodeVerification = false;
          this.dialogChangePhoneNumber = true;
        });
    },

    saveNewNumber() {
      this.Verificationloader = true;
      this.$http
        .post("https://api.caj37.com/v1/change-phone-number", this.UserData, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.Verificationloader = false;
          this.dialogChangePhoneNumber = false;
          this.dialogSuccess = true;
          location.reload();
        });
    },

    submitVerificationFiles() {
      this.loader2 = true;
      this.errorMessage = "";

      const formdata = new FormData();

      formdata.append("firstName", this.verificationData.firstName);
      formdata.append("lastName", this.verificationData.lastName);
      formdata.append("idType", this.verificationData.idType);
      formdata.append("idNumber", this.verificationData.idNumber);
      formdata.append("dob", this.verificationData.dob);
      formdata.append("phoneNumber", this.verificationData.phoneNumber);
      formdata.append("docImage", this.verificationData.docImage);

      this.$http
        .post("https://api.caj37.com/v1/request-number-change", formdata, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.loader2 = false;
          this.dialogIDVerification = false;
          this.dialogAdminSuccess = true;
          this.verificationData = {
            idType: "",
            idNumber: "",
            dob: "",
            firstName: "",
            lastName: "",
            phoneNumber: "",
            docImage: null,
          };
          console.log(response);
        })
        .catch((error) => {
          this.loader2 = false;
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

.bgGray {
  background-color: #ecebeb;
  padding: 10px;
  border-radius: 10px;
}

.bgBorderd {
  border: 1px solid #ecebeb;
  padding: 10px;
  margin-top: 10px;
  border-radius: 10px;
}
</style>
