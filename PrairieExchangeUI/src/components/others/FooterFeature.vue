<template>
  <v-container fluid class="hidden-sm-and-down">
    <v-row wrap style="background-color:#ffffff;">
      <v-col
        cols="2"
        justify="center"
        align="center"
        v-for="feature in footerFeatures"
        :key="feature.id"
      >
        <p>
          <v-icon color="#000000">{{ feature.icon }}</v-icon>
        </p>
        <h6>{{ feature.header }}</h6>
        <p
          style="font-size:12px; border-right:1px solid #C2C2C2; padding-right:5px;"
        >
          {{ feature.description }}
        </p>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  name: "FooterFeatures",
  data() {
    return {
      footerFeatures: [
        {
          icon: "mdi-currency-usd",
          header: "Greate value",
          description:
            "We offer direct prices of drugs from original manufacturers.",
        },
        {
          icon: "mdi-earth",
          header: "Worldwide Shipping",
          description:
            "We ship to over 200 countries and regions, and our site comes in 12 languages.",
        },
        {
          icon: "mdi-credit-card-outline",
          header: "Safe Payment",
          description:
            "Pay with the world's most popular and secure payment methods",
        },
        {
          icon: "mdi-shield-check-outline",
          header: "Buy with Confidence",
          description:
            "Our Buyer Protection Olicy covers your entire purchase journey",
        },
        {
          icon: "mdi-apple",
          header: "Shop Better",
          description:
            "Download the app for mobile-only features and flexibility",
        },
      ],
    };
  },
};
</script>
<style scoped>
.topMenu {
  color: #111212 !important;
  font-size: 14px !important;
  margin: 10px !important;
}

.topMenuIcon {
  color: #c4c4c4 !important;
  font-size: 12px !important;
}

.textStyle {
  text-align: center;
}
</style>
