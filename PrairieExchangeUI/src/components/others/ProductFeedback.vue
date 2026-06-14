<template>
  <v-container class="mt-10">
    <v-row wrap>
      <v-col cols="12" md="3" class="borderLayout ml-2 mt-3">
        <v-layout>
          <v-col cols="12" align="center">
            <p>
              <v-icon size="40">mdi-forum-outline</v-icon>
            </p>
            <p>
              Your feedback is very important for seller reviews. Please leave
              your reviews to help other buyers get a reliable attraction
            </p>
          </v-col>
        </v-layout>
      </v-col>
      <v-col cols="12" md="8" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h3>
              Drop a feedback
            </h3>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout>
          <v-col cols="12" align="center">
            <p class="text-h5">Tell us about your Experience</p>
            <v-layout>
              <v-col cols="8" offset="2" align="center">
                <v-radio-group v-model="row" row>
                  <v-radio
                    label="Positive"
                    value="positive"
                    color="#0DCE20"
                  ></v-radio>
                  <v-radio
                    label="Neutral"
                    value="neutral"
                    color="#FA9600"
                  ></v-radio>
                  <v-radio
                    label="Negative"
                    value="negative"
                    color="#D93F21"
                  ></v-radio>
                </v-radio-group>
              </v-col>
            </v-layout>
            <v-layout>
              <v-col cols="12" md="8" offset-md="2" align="center">
                <v-select
                  :items="reviewStatus"
                  label="How was your experience with the seller?"
                  solo
                ></v-select>
              </v-col>
            </v-layout>
            <v-layout>
              <v-col cols="12" md="8" offset-md="2" align="center">
                <v-textarea
                  solo
                  name="input-7-4"
                  label="Tell us more"
                ></v-textarea>
              </v-col>
            </v-layout>
            <v-layout>
              <v-col cols="12" md="8" offset-md="2" align="center">
                <v-btn depressed color="#FA9600" dark>Send Feedback</v-btn>
              </v-col>
            </v-layout>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  name: "ProductFeedback",

  data: () => ({
    userDetails: {},
    systemSetting: {
      systemCurrency: "₦",
    },
    reviewStatus: ["Very Good", "Good", "Fair", "Bad"],
  }),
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
