<template>
  <v-row wrap class="mt-10 mb-5">
    <v-col cols="12" md="10" offset-md="1" class="mt-10">
      <v-layout wrap>
        <v-col cols="12">
          <h1>Get an Instant Loan now</h1>
        </v-col>
      </v-layout>
      <v-layout wrap>
        <v-col cols="12">
          <v-layout wrap>
            <v-col cols="12" md="6">
              <v-text-field
                dense
                outlined
                type="text"
                label="Full Name"
                v-model="loanData.name"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                dense
                outlined
                type="text"
                label="Phone Number"
                v-model="loanData.phoneNumber"
              ></v-text-field>
            </v-col>
          </v-layout>
          <v-layout wrap>
            <v-col cols="12" md="6">
              <v-text-field
                dense
                outlined
                label="Email"
                type="email"
                v-model="loanData.email"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                dense
                type="text"
                outlined
                label="Occupation"
                v-model="loanData.occupation"
              ></v-text-field>
            </v-col>
          </v-layout>
          <v-layout wrap>
            <v-col cols="12">
              <v-text-field
                dense
                outlined
                label="Address"
                v-model="loanData.address"
              ></v-text-field>
            </v-col>
          </v-layout>
          <v-layout wrap>
            <v-col cols="12" md="6">
              <label>
                ₦{{ Number(loanData.loanAmount).toLocaleString() }}
              </label>
              <v-text-field
                dense
                outlined
                label="Loan Amount"
                type="number"
                v-model="loanData.loanAmount"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <label> </label>
              <v-select
                :items="['3 Months', '6 Months', '12 Months', '18 Months']"
                dense
                outlined
                label="Payment Duration"
                v-model="loanData.paymentDuration"
              ></v-select>
            </v-col>
          </v-layout>

          <h3>Car Finance</h3>

          <v-layout wrap>
            <v-col cols="12" md="4">
              <v-text-field
                dense
                outlined
                label="Car Type"
                hint="Lexus 350"
                type="text"
                v-model="loanData.typeOfCar"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="4">
              <v-select
                :items="[
                  '1999',
                  '2000',
                  '2001',
                  '2002',
                  '2003',
                  '2004',
                  '2005',
                  '2006',
                  '2007',
                  '2008',
                  '2009',
                  '2010',
                  '2011',
                  '2012',
                  '2013',
                  '2014',
                  '2015',
                  '2016',
                  '2017',
                  '2018',
                  '2019',
                  '2020',
                  '2021',
                  '2022',
                ]"
                dense
                outlined
                label="Year of Manufacture"
                v-model="loanData.yearOfManufacture"
              ></v-select>
            </v-col>
            <v-col cols="12" md="4">
              <v-select
                :items="['Foreign Used', 'Nigeria Use']"
                dense
                outlined
                label="Car Usability"
                v-model="loanData.locationOfUse"
              ></v-select>
            </v-col>
          </v-layout>

          <v-layout wrap>
            <v-col cols="12">
              <v-progress-linear
                color="#000000"
                v-show="loader"
                :indeterminate="true"
              ></v-progress-linear>
            </v-col>
          </v-layout>

          <v-layout wrap class="mb-10">
            <v-col cols="12" align="center">
              <v-btn color="#fd7e14" depressed dark @click="submitLoan"
                >Submit Request</v-btn
              >
            </v-col>
          </v-layout>

          <!-- Success Dialog -->
          <v-dialog v-model="dialogSuccess" width="400" persistent>
            <v-card>
              <v-card-title>
                <v-spacer></v-spacer>
                <v-btn icon @click="dialogSuccess = false">
                  <v-icon>mdi-close</v-icon>
                </v-btn>
              </v-card-title>
              <v-card-text>
                <v-layout>
                  <v-col cols="11" align="center">
                    <v-icon size="140" color="green"
                      >mdi-checkbox-marked-circle</v-icon
                    >
                    <br />
                    <h6>
                      Loan request submited successfully. One of our loan agent
                      will contact you soon.
                    </h6>
                  </v-col>
                </v-layout>
              </v-card-text>
            </v-card>
          </v-dialog>
        </v-col>
      </v-layout>
    </v-col>
  </v-row>
</template>
<script>
export default {
  name: "LoanRequest",
  data: () => ({
    dialogSuccess: false,
    loader: false,
    messageError: "",
    loanData: {
      name: "",
      phoneNumber: "",
      email: "",
      occupation: "",
      address: "",
      loanAmount: "",
      paymentDuration: "",
      typeOfCar: "",
      yearOfManufacture: "",
      locationOfUse: "",
    },
  }),
  methods: {
    submitLoan() {
      this.loader = true;
      this.messageError = "";

      this.$http
        .post("https://api.caj37.com/v1/loan-application", this.loanData)
        .then(() => {
          this.loader = false;
          this.dialogSuccess = true;
          this.loanData = {
            name: "",
            phoneNumber: "",
            email: "",
            occupation: "",
            address: "",
            loanAmount: "",
            paymentDuration: "",
            typeOfCar: "",
            yearOfManufacture: "",
            locationOfUse: "",
          };
        })
        .catch((error) => {
          this.loader = false;
          if (error.response.data.data.length >= 1) {
            this.errorMessage = error.response.data.data.toString();
          }
        });
    },
  },
};
</script>
<style scoped>
.borderLayoutMain {
  /* border: 1px solid #c4c4c4; */
  border-radius: 10px;
  background: #ffffff;
}
</style>
