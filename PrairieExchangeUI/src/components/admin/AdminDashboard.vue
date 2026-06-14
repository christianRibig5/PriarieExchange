<template>
  <v-row>
    <v-col cols="12" md="3">
      <AdminMenu></AdminMenu>
    </v-col>
    <v-col cols="12" md="9" class="adminBg">
      <AdminStatistics></AdminStatistics>
    </v-col>
  </v-row>
</template>
<script>
import AdminMenu from "../others/AdminMenu";
import AdminStatistics from "../others/AdminStatistics";
export default {
  name: "AdminDashboard",
  components: {
    AdminMenu,
    AdminStatistics,
  },
  data() {
    return {
      systemSetting: {
        systemCurrency: "$",
      },
      saleOrders: [],
      categoryLists: [],
    };
  },
  created() {
    this.setAuthenticatedUser();
    this.getCategories();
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
    getCategories() {
      this.$http
        .get("https://api.caj37.com/v1/product-categories", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.categoryLists = response.data.data;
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
</style>
