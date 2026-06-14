<template>
  <v-container class="mt-15" style="margin-top:10px;margin-bottom:10px;">
    <v-row wrap>
      <v-col
        cols="10"
        offset="1"
        class="mt-3"
        style="background:#FAFAFA !important;"
      >
        <v-layout wrap>
          <v-col cols="12" align="center">
            <h2>Boost your ads and sell faster</h2>
            <p>
              Your ad will be more visible on the page with VIP mark on the
              photo.
            </p>
          </v-col>
        </v-layout>
        <v-layout wrap>
          <v-col
            cols="12"
            md="4"
            v-for="item in subscriptionTypes"
            :key="item.id"
          >
            <v-layout wrap>
              <v-col cols="12" class="borderLayout2">
                <v-layout wrap>
                  <v-col cols="4">
                    <h6>{{ item.numberOfAds }} ADs</h6>
                  </v-col>
                  <v-col cols="8">
                    <span
                      >{{
                        Intl.NumberFormat("en-NG", {
                          style: "currency",
                          currency: "NGN",
                        }).format(item.price)
                      }}
                      per ad</span
                    >
                  </v-col>
                </v-layout>
                <v-layout wrap>
                  <v-col cols="12" align="center">
                    <span
                      >Your ad will be in front of the
                      {{ item.days }} days</span
                    >
                  </v-col>
                </v-layout>
                <v-layout wrap>
                  <v-col cols="12" align="center">
                    <h4>
                      {{
                        Intl.NumberFormat("en-NG", {
                          style: "currency",
                          currency: "NGN",
                        }).format(item.price)
                      }}
                    </h4>
                  </v-col>
                </v-layout>
                <v-layout wrap>
                  <v-col cols="12" align="center">
                    <v-btn
                      small
                      rounded
                      color="#000000"
                      dark
                      @click="subSelected(item)"
                      >Select Package</v-btn
                    >
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>
          </v-col>
        </v-layout>

        <v-dialog v-model="dialogPaymentMethods" width="600" persistent>
          <v-card>
            <v-card-title>
              Choose a payment method
              <v-spacer></v-spacer>
              <v-btn icon @click="dialogPaymentMethods = false">
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-card-title>
            <v-card-text>
              <v-layout>
                <v-col cols="12" align="center">
                  <v-layout wrap v-if="showPaymentBtn">
                    <v-col cols="12" md="6" offset-md="3" align="center">
                      <v-layout wrap>
                        <v-img height="100%" src="/img/paystack.png" contain />
                      </v-layout>
                      <v-layout wrap>
                        <v-col cols="12" align="center">
                          <paystack
                            :amount="payoutTotal"
                            :email="userDetails.email"
                            :paystackkey="paystackkey"
                            :reference="reference"
                            :callback="callback"
                            :close="close"
                            :embed="false"
                          >
                            <v-btn class="buttonStyle">
                              Pay with Paystack
                            </v-btn>
                          </paystack>
                        </v-col>
                      </v-layout>
                    </v-col>
                  </v-layout>
                  <!-- <v-layout wrap v-if="showPaymentBtn">
                    <v-col cols="12" md="6" offset-md="3" align="center">
                      <v-layout wrap>
                        <v-img height="100%" src="/img/PayPal.png" contain />
                      </v-layout>
                      <v-layout wrap>
                        <v-col cols="12" align="center">
                          <v-btn class="buttonStyle">
                            Pay with Paypal
                          </v-btn>
                        </v-col>
                      </v-layout>
                    </v-col>
                  </v-layout> -->
                </v-col>
              </v-layout>
            </v-card-text>
          </v-card>
        </v-dialog>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import paystack from "vue-paystack";

export default {
  name: "AdSubscription",
  components: {
    paystack,
  },
  data: () => ({
    dialogPaymentMethods: false,
    subscriptionTypes: [],
    paystackkey: "pk_live_da96872d8c330df639e325c0d5486fc5b398971b", //paystack public key
    payoutTotal: 0,
    paymentApproval: {
      reference: "",
      userId: "",
      subscription_id: "",
    },
    userId: "",
    token: "",
    userDetails: {
      email: "",
    },
    showPaymentBtn: false,
    paymentItem: {},
  }),

  computed: {
    reference() {
      let text = "";
      let possible =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

      for (let i = 0; i < 10; i++)
        text += possible.charAt(Math.floor(Math.random() * possible.length));

      return text;
    },
  },

  created() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.setAuthenticatedUser();
    this.getSubscriptions();
  },

  methods: {
    getSubscriptions() {
      this.$http
        .get("https://api.caj37.com/v1/get-boost-ads", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.subscriptionTypes = response.data.data;
        })
        .catch((error) => {
          console.log(error.response);
        });
    },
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
    subSelected(item) {
      console.log(item);
      this.paymentItem = item;
      this.dialogPaymentMethods = true;
      this.payoutTotal = item.price * 100;
      this.showPaymentBtn = true;
    },
    callback: function(response) {
      if (response.status == "success") {
        const data = {
          number: this.paymentItem.ads,
          days: 30,
        };

        this.$http
          .post("https://api.caj37.com/v1/update-product-boost", data, {
            headers: {
              auth: this.token,
            },
          })
          .then((response) => {
            console.log(response);
            this.$router.push("/ad-subscribe/pay/success");
          })
          .catch((error) => {
            this.loader = false;
            console.log(error.response);
          });
      }
      //console.log(response);
    },
    close: function() {
      console.log("Payment closed");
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
