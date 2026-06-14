<template>
  <v-container fluid>
    <v-row class="hidden-sm-and-down">
      <v-list color="#FFFFFF">
        <v-list-item-group>
          <h6>
            Admin Dashboard
          </h6>
          <v-list-item
            v-for="item in menuitems"
            :key="item.text"
            :to="item.path"
            active-class="highlighted"
            :class="item.path === $route.path ? 'highlighted' : ''"
          >
            <v-list-item-icon>
              <v-icon v-text="item.icon"></v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title v-text="item.text"></v-list-item-title>
            </v-list-item-content>
          </v-list-item>

          <!-- <h6 class="mt-2">
            Support
          </h6> -->
          <v-list-item
            v-for="item in settingMenuitems"
            :key="item.text"
            :to="item.path"
            active-class="highlighted"
            :class="item.path === $route.path ? 'highlighted' : ''"
          >
            <v-list-item-icon>
              <v-icon v-text="item.icon"></v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title v-text="item.text"></v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-row>

    <v-row class="hidden-md-and-up">
      <v-slide-group center-active show-arrows>
        <v-slide-item
          v-for="(item, n) in menuitems"
          :key="n"
          active-class="highlighted"
          center-active
          :class="item.path === $route.path ? 'highlighted' : ''"
        >
          <v-btn class="mx-2" depressed rounded :to="item.path">
            {{ item.text }}
          </v-btn>
        </v-slide-item>
      </v-slide-group>
    </v-row>

    <v-row class="mt-5 hidden-sm-and-down">
      <v-col cols="12" align="center">
        <p><b>© Caj37.com. 2022</b></p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "AdminMenu",

  components: {},

  data: () => ({
    menuitems: [
      {
        text: "Overview",
        path: "/admin/0/dashboard",
        icon: "mdi-view-dashboard-outline",
      },
      // { text: "Report", path: "/admin/reports", icon: "mdi-poll" },
      {
        text: "Products",
        path: "/admin/active-products",
        icon: "mdi-airballoon-outline",
      },
      {
        text: "Categories",
        path: "/admin/all-categories",
        icon: "mdi-order-bool-ascending-variant",
      },
      {
        text: "Subscriptions",
        path: "/admin/subscription-portal",
        icon: "mdi-sim-outline",
      },
      {
        text: "Loan Manager",
        path: "/admin/loan-portal",
        icon: "mdi-swap-vertical-circle",
      },
      {
        text: "Locations",
        path: "/admin/locations",
        icon: "mdi-map-marker-circle",
      },

      {
        text: "Adverts",
        path: "/admin/all-adverts",
        icon: "mdi-square-opacity",
      },
      {
        text: "User Accounts",
        path: "/admin/all-users",
        icon: "mdi-account-group",
      },
    ],
    settingMenuitems: [
      // { text: "Messages", path: "#", icon: "mdi-email-multiple-outline" },
      // { text: "Settings", path: "#", icon: "mdi-cog-outline" },
    ],
  }),
};
</script>

<style scoped>
.scanBar {
  background: #f4faff;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  border-radius: 10px;
}

.barcodeTitle {
  color: #000000;
  font-size: 16px;
  text-align: center;
}

.barcodeText {
  color: #1882ff;
  font-size: 14px;
  margin-top: 15px;
  text-align: center;
}

.centerImg {
  display: block;
  margin-left: auto;
  margin-right: auto;
  width: 100px;
}

.highlighted {
  background: linear-gradient(
    90deg,
    rgba(114, 189, 97, 0.1) 0%,
    rgba(114, 189, 97, 0) 117.12%
  ) !important;

  border-left: 3px solid #fa9600;
  /* border-left: 3px solid #7cbf46; */
}
</style>
