<template>
  <v-layout wrap>
    <!--Active Ads ---->
    <v-col cols="5" md="3">
      <v-btn
        text
        small
        color="#0DCE20"
        dark
        v-if="activeAds.length <= 0"
        :to="'/advert/active/' + this.userId"
      >
        <v-badge class="mr-2" value="0" dark color="#0DCE20" content="0">
          Active
        </v-badge>
      </v-btn>
      <v-btn
        text
        small
        color="#0DCE20"
        dark
        v-if="activeAds.length >= 1"
        :to="'/advert/active/' + this.userId"
      >
        <v-badge
          class="mr-2"
          value="0"
          dark
          color="#0DCE20"
          :content="activeAds.length"
        >
          Active
        </v-badge>
      </v-btn>
    </v-col>

    <!--Review Ads ---->
    <v-col cols="5" md="3">
      <v-btn
        text
        small
        color="#FA9600"
        dark
        v-if="reviewedAds.length <= 0"
        :to="'/advert/reviewing/' + this.userId"
      >
        <v-badge class="mr-2" value="0" dark color="#FA9600" content="0">
          Reviewing
        </v-badge>
      </v-btn>

      <v-btn
        text
        small
        color="#FA9600"
        dark
        v-if="reviewedAds.length >= 1"
        :to="'/advert/reviewing/' + this.userId"
      >
        <v-badge
          class="mr-2"
          value="0"
          dark
          color="#FA9600"
          :content="reviewedAds.length"
        >
          Reviewing
        </v-badge>
      </v-btn>
    </v-col>

    <!--Declined Ads ---->
    <v-col cols="5" md="3">
      <v-btn
        text
        small
        color="#D93F21"
        dark
        v-if="declinedAds.length <= 0"
        :to="'/advert/declined/' + this.userId"
      >
        <v-badge class="mr-2" value="0" dark color="#D93F21" content="0">
          Declined
        </v-badge>
      </v-btn>

      <v-btn
        text
        small
        color="#D93F21"
        dark
        v-if="declinedAds.length >= 1"
        :to="'/advert/declined/' + this.userId"
      >
        <v-badge
          class="mr-2"
          value="0"
          dark
          color="#D93F21"
          :content="declinedAds.length"
        >
          Declined
        </v-badge>
      </v-btn>
    </v-col>

    <v-col cols="5" md="3">
      <v-btn
        text
        small
        color="#3A3C3B"
        dark
        v-if="closedAds.length <= 0"
        :to="'/advert/closed/' + this.userId"
      >
        <v-badge class="mr-2" value="0" dark color="black" content="0">
          Closed
        </v-badge>
      </v-btn>
      <v-btn
        text
        small
        color="#3A3C3B"
        dark
        v-if="closedAds.length >= 1"
        :to="'/advert/closed/' + this.userId"
      >
        <v-badge
          class="mr-2"
          value="0"
          dark
          color="black"
          :content="closedAds.length"
        >
          Closed
        </v-badge>
      </v-btn>
    </v-col>
  </v-layout>
</template>
<script>
export default {
  name: "AdMenu",
  data: () => ({
    userId: "",
    token: "",
    activeAds: [],
    reviewedAds: [],
    declinedAds: [],
    closedAds: [],
  }),
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.fetchUserProducts();
  },
  methods: {
    fetchUserProducts() {
      this.$http
        .get("https://api.caj37.com/v1/user-products", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          response.data.data.forEach((element) => {
            if (element.status == "reviewing") {
              this.reviewedAds.push(element);
            }
            if (element.status == "active") {
              this.activeAds.push(element);
            }
            if (element.status == "declined") {
              this.declinedAds.push(element);
            }
            if (element.status == "closed") {
              this.closedAds.push(element);
            }
          });
        });
    },
  },
};
</script>
<style scoped></style>
