<template>
  <v-container class="mt-5">
    <v-row wrap>
      <v-col cols="12" class="ml-2">
        <v-layout wrap>
          <v-col cols="12">
            <h3>Similar Adverts</h3>
          </v-col>
        </v-layout>

        <v-layout wrap>
          <v-col
            cols="6"
            md="3"
            v-for="(deal, index) in todaysDeals"
            :key="index"
          >
            <v-img
              :src="deal.productImg"
              alt="product"
              cover
              class="productImg"
            >
              <v-layout>
                <v-col cols="6" align="left">
                  <span class="VIPStyle" v-if="deal.status == 'VIP'">VIP</span>
                </v-col>
                <v-col cols="6" align="right">
                  <v-img
                    :src="'img/logo.png'"
                    alt="logo"
                    width="30"
                    height="30"
                  />
                </v-col>
              </v-layout>
            </v-img>
            <v-layout wrap class="productRow">
              <v-col cols="10">
                <span class="fontStyle">
                  {{ deal.productName }} - {{ deal.productColor }}
                </span>
                <br />
                <span style="color:#ED573B">
                  {{ systemSetting.systemCurrency }}
                  {{ deal.productPrice }}</span
                >
              </v-col>
              <v-col cols="12" md="2" align-self="right">
                <v-icon color="#ED573B" size="20"
                  >mdi-check-decagram-outline</v-icon
                >
              </v-col>
            </v-layout>
            <v-row wrap>
              <v-col cols="6">
                <v-btn color="#FA9600" dark small>
                  MORE DETAILS
                </v-btn>
              </v-col>
              <v-col cols="6">
                <v-btn outlined color="#FA9600" small>
                  SHOW PHONE
                </v-btn>
              </v-col>
            </v-row>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  name: "SimilarAdverts",

  data: () => ({
    todaysDeals: [
      {
        id: 1,
        productImg:
          "https://res.cloudinary.com/ecrtechdev/image/upload/v1635539875/venza2015_cklasy.png",
        productName: "Toyotal Venza 2010",
        productPrice: "3,800,000",
        productColor: "White",
        status: null,
      },
      {
        id: 2,
        productImg:
          "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542105/toyotaCamry2019_xlf8tz.png",
        productName: "Toyotal Camry 2019",
        productPrice: "1,400,000",
        productColor: "Silver",
        status: "VIP",
      },
      {
        id: 3,
        productImg:
          "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542102/BMW2019_foz01k.png",
        productName: "BMW 2019",
        productPrice: "2,800,000",
        productColor: "Cream",
        status: null,
      },
      {
        id: 4,
        productImg:
          "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542101/ToyotaCamry2007_hntzbj.png",
        productName: "Toyotal Camry 2007",
        productPrice: "1,800,000",
        productColor: "Red",
        status: null,
      },
      {
        id: 5,
        productImg:
          "https://res.cloudinary.com/ecrtechdev/image/upload/v1635539875/venza2015_cklasy.png",
        productName: "Toyotal Venza 2010",
        productPrice: "3,800,000",
        productColor: "White",
        status: null,
      },
      {
        id: 6,
        productImg:
          "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542105/toyotaCamry2019_xlf8tz.png",
        productName: "Toyotal Camry 2019",
        productPrice: "1,400,000",
        productColor: "Silver",
        status: "VIP",
      },
      {
        id: 7,
        productImg:
          "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542102/BMW2019_foz01k.png",
        productName: "BMW 2019",
        productPrice: "2,800,000",
        productColor: "Cream",
        status: null,
      },
      {
        id: 8,
        productImg:
          "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542101/ToyotaCamry2007_hntzbj.png",
        productName: "Toyotal Camry 2007",
        productPrice: "1,800,000",
        productColor: "Red",
        status: null,
      },
    ],
    systemSetting: {
      systemCurrency: "₦",
    },
  }),
};
</script>
<style scoped>
.VIPStyle {
  width: 70px;
  height: auto;
  background-color: #fa9600;
  color: #ffffff;
  padding: 5px;
  border-bottom-right-radius: 5px;
}
</style>
