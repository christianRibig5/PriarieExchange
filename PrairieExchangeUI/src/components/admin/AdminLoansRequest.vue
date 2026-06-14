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
                <h5>Loans Request Portal</h5>
              </v-layout>

              <v-row>
                <v-progress-linear
                  color="#000000"
                  v-show="loader"
                  :indeterminate="true"
                ></v-progress-linear>
              </v-row>

              <v-layout wrap>
                <v-col cols="12">
                  <v-text-field
                    label="Search"
                    append-icon="mdi-magnify"
                    color="#000000"
                  ></v-text-field>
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
                            PHONE NUMBER
                          </th>
                          <th class="text-left">
                            AMOUNT
                          </th>
                          <th class="text-left">
                            PAYMENT DURATION
                          </th>
                          <th class="text-left">
                            ACTION
                          </th>
                        </tr>
                        <tr v-for="(loan, index) in loanRequests" :key="index">
                          <td>
                            {{ loan.name }}
                          </td>
                          <td>{{ loan.phoneNumber }}</td>
                          <td>
                            ₦{{ Number(loan.loanAmount).toLocaleString() }}
                          </td>
                          <td>{{ loan.paymentDuration }}</td>

                          <td>
                            <v-btn
                              small
                              @click="openSubscriptionDialog(loan)"
                              class="mr-3"
                              >Details</v-btn
                            >

                            <v-btn
                              small
                              color="red"
                              dark
                              @click="showDeleteDialog(loan)"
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
            <span>Loan Detail</span>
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
                    label="Full Name"
                    v-model="singleLoanDetail.name"
                    outlined
                    readonly
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-text-field
                    dense
                    type="text"
                    label="Phone Number"
                    v-model="singleLoanDetail.phoneNumber"
                    outlined
                    readonly
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-text-field
                    dense
                    type="text"
                    label="Email"
                    v-model="singleLoanDetail.email"
                    outlined
                    readonly
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-text-field
                    dense
                    type="text"
                    label="Loan Amount"
                    v-model="singleLoanDetail.loanAmount"
                    outlined
                    readonly
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-text-field
                    dense
                    type="text"
                    label="Payment Duration"
                    v-model="singleLoanDetail.paymentDuration"
                    outlined
                    readonly
                  >
                  </v-text-field>
                </v-layout>

                <v-layout>
                  <v-text-field
                    dense
                    type="text"
                    label="Loan ID"
                    v-model="singleLoanDetail.loanApplicationId"
                    outlined
                    readonly
                  >
                  </v-text-field>
                </v-layout>
              </v-col>
            </v-layout>
          </v-card-text>
        </v-card>
      </v-dialog>

      <!-- Delete Loan ---->
      <v-dialog v-model="deleteDialog" width="400" persistent>
        <v-card>
          <v-card-title class="text-h5 grey lighten-2">
            <span>Delete Loan Request</span>
            <v-spacer></v-spacer>
            <v-btn icon dark @click="deleteDialog = false">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-card-title>

          <v-card-text>
            <v-layout wrap>
              <v-col cols="12" align="center">
                <p>
                  Are you sure you want to delete this loan request?
                </p>
                <v-layout wrap>
                  <v-col cols="12">
                    <v-btn
                      dense
                      rounded
                      color="red"
                      dark
                      @click="deleteLoanRequest"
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
  name: "AdminLoansRequest",
  components: {
    AdminMenu,
  },
  data() {
    return {
      loader: false,
      deleteAddSubDialog: false,
      dialogEdit: false,
      deleteDialog: false,
      loanRequests: [],
      userId: "",
      token: "",
      subscriptionData: {
        price: "",
        days: 0,
        numberOfAds: 0,
        name: "",
        description: "",
      },
      singleLoanDetail: {
        loanApplicationId: "",
      },
    };
  },
  created() {
    this.setAuthenticatedUser();
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.getLoanRequests();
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
    getLoanRequests() {
      this.$http
        .get("https://api.caj37.com/v1/get-loan-applications", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.loanRequests = response.data.data;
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

    openSubscriptionDialog(loan) {
      this.dialogEdit = true;
      this.singleLoanDetail = loan;
    },

    showDeleteDialog(loan) {
      this.deleteDialog = true;
      this.singleLoanDetail = loan;
    },

    deleteLoanRequest() {
      this.loader = true;
      this.$http
        .delete(
          "https://api.caj37.com/v1/delete-loan-application/" +
            this.singleLoanDetail.loanApplicationId,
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
