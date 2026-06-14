<template>
  <v-container fluid class="rowBg mb-5">
    <v-row>
      <v-col cols="12">
        <h4>Trending Ads</h4>
      </v-col>
    </v-row>
    <v-row class="mb-8">
      <v-col cols="6" md="3" v-for="(deal, index) in trendingAds" :key="index">
        <router-link
          style="text-decoration:none;"
          :to="{
            name: 'singleProduct',
            params: {
              productCatName: deal.productCatName,
              productId: deal.productId,
              product: deal,
            },
          }"
        >
          <v-img :src="deal.productImg" alt="product" cover class="productImg">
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
        </router-link>
        <v-layout wrap class="productRow">
          <v-col cols="12" md="8">
            <span class="fontStyle"> {{ deal.productName }} </span> <br />
            <span class="fontStyle"> {{ deal.productColor }}</span> <br />
            <span style="color:#ED573B">
              {{ systemSetting.systemCurrency }} {{ deal.productPrice }}</span
            >
          </v-col>
          <v-col cols="12" md="3" align="center">
            <v-btn small outlined color="#ED573B" class="mt-2 mr-1">
              save
            </v-btn>
            <v-btn
              small
              outlined
              color="#ED573B"
              class="mt-2"
              :href="'tel:' + deal.productPhone"
            >
              call
            </v-btn>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "TrendingAds",
  data() {
    return {
      trendingAds: [
        {
          id: 1,
          productId: "gfd3433-3434h2-543934-34323",
          productImg:
            "https://res.cloudinary.com/ecrtechdev/image/upload/v1635539875/venza2015_cklasy.png",
          productName: "Toyotal Venza 2010",
          productPrice: "3,800,000",
          productColor: "White",
          productCatName: "Cars",
          status: null,
        },
        {
          id: 2,
          productId: "eerfdde3-3434h2-543934-34323",
          productImg:
            "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542105/toyotaCamry2019_xlf8tz.png",
          productName: "Toyotal Camry 2019",
          productPrice: "1,400,000",
          productColor: "Silver",
          productCatName: "Cars",
          status: "VIP",
        },
        {
          id: 3,
          productId: "eerfdde3-3434h2-543934-34323",
          productImg:
            "https://res.cloudinary.com/ecrtechdev/image/upload/v1635543429/houseSale1_kykj6m.png",
          productName: "4 Bed Room",
          productPrice: "72,800,000",
          productColor: "White",
          productCatName: "Cars",
          status: "VIP",
        },
        {
          id: 4,
          productId: "eerfdde3-3434h2-543934-34323",
          productImg:
            "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542101/ToyotaCamry2007_hntzbj.png",
          productName: "Toyotal Camry 2007",
          productPrice: "1,800,000",
          productColor: "Red",
          productCatName: "Cars",
          status: null,
        },
        {
          id: 5,
          productId: "eerfdde3-3434h2-543934-34323",
          productImg:
            "https://res.cloudinary.com/ecrtechdev/image/upload/v1635539875/venza2015_cklasy.png",
          productName: "Toyotal Venza 2010",
          productPrice: "3,800,000",
          productColor: "White",
          productCatName: "Cars",
          status: null,
        },
        {
          id: 6,
          productId: "eerfdde3-3434h2-543934-34323",
          productImg:
            "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542105/toyotaCamry2019_xlf8tz.png",
          productName: "Toyotal Camry 2019",
          productPrice: "1,400,000",
          productColor: "Silver",
          productCatName: "Cars",
          status: null,
        },
        {
          id: 7,
          productId: "eerfdde3-3434h2-543934-34323",
          productImg:
            "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542102/BMW2019_foz01k.png",
          productName: "BMW 2019",
          productPrice: "2,800,000",
          productColor: "Cream",
          productCatName: "Cars",
          status: null,
        },
        {
          id: 8,
          productId: "eerfdde3-3434h2-543934-34323",
          productImg:
            "https://res.cloudinary.com/ecrtechdev/image/upload/v1635542101/ToyotaCamry2007_hntzbj.png",
          productName: "Toyotal Camry 2007",
          productPrice: "1,800,000",
          productColor: "Red",
          productCatName: "Cars",
          status: "VIP",
        },
      ],
      systemSetting: {
        systemCurrency: "$",
      },
    };
  },
};
</script>
<style scoped>
.rowBg {
  background-color: #f6f6f6;
}

.productImg {
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
}

.productRow {
  background-color: #ffffff;
}

.VIPStyle {
  width: 70px;
  height: auto;
  background-color: #fa9600;
  color: #ffffff;
  padding: 5px;
  border-bottom-right-radius: 5px;
}

.fontStyle {
  font-size: 12px;
}
</style>
