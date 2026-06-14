<template>
  <v-container class="mt-15" style="margin-top:10px;margin-bottom:10px;">
    <v-row wrap>
      <v-col
        cols="10"
        offset="1"
        class="mt-3"
        style="background:#FAFAFA !important;"
      >
        <v-layout class="mb-3">
          <v-col cols="12" align="center">
            <v-img
              src="/img/paymentConfirmation.png"
              alt="Payment Confirmation"
            />
          </v-col>
        </v-layout>
        <v-layout wrap>
          <v-col cols="12" align="center">
            <h2>Your Ad boost purchase was successful.</h2>
            <h5 align="center">
              A Payment receipt have been sent to your email.
            </h5>
            <p>
              <v-btn
                depressed
                color="#FA9600"
                :to="'/advert/active/' + this.userId"
                dark
                >View Active Ads to Boost</v-btn
              >
            </p>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  name: "AdSubscription",

  data: () => ({
    userId: "",
    token: "",
  }),

  created() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.setAuthenticatedUser();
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
          this.userDetails = response.data.data;
          this.userDetails.email = response.data.data.email;
        })
        .catch((error) => {
          console.log(error);
          //this.logoutUser();
        });
    },
  },
};
</script>
<style scoped>
.borderLayout {
  border: 1px solid #fa9600;
  border-radius: 10px;
}

.borderLayout2 {
  border: 1px solid #000000;
  border-radius: 10px;
}

.fontStyle1 {
  font-size: 25px;
}

.fontStyle {
  font-size: 14px;
}
</style>
