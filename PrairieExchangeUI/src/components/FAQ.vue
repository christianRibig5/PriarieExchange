<template>
  <v-container fluid style="margin-top:80px; padding:0px !important">
    <v-row>
      <v-col cols="12" md="8" offset-md="2">
        <v-text-field
          solo
          dense
          label="Search our frequently asked Questions"
          append-icon="mdi-magnify"
          color="#FA9600"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" class="ma-3">
        <h5>POPULAR</h5>
        <v-layout wrap>
          <v-col cols="12" md="4">
            <v-tabs v-model="tabs" vertical>
              <v-tab v-for="(faq, i) in faqs" :key="i" :href="`#${faq.id}`">
                <v-btn small color="#FA9600" dark text>
                  {{ faq.question }}
                </v-btn>
              </v-tab>
            </v-tabs>
          </v-col>
          <v-col cols="12" md="7">
            <v-layout>
              <v-col cols="12" style="background-color:#F6F3F3;">
                <v-tabs-items v-model="tabs">
                  <v-tab-item
                    v-for="(faq, i) in faqs"
                    :key="i"
                    :value="`${faq.id}`"
                    style="background-color:#F6F3F3;"
                  >
                    <v-layout wrap>
                      <v-col cols="12">
                        <h5>{{ faq.question }}</h5>
                        <v-divider></v-divider>
                        <p class="ma-5">{{ faq.answer }}</p>
                      </v-col>
                    </v-layout>
                  </v-tab-item>
                </v-tabs-items>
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
  name: "FAQ",

  data: () => ({
    tabs: null,
    faqs: [
      {
        id: "tab1",
        question: "How to post an advert on Caj37.com",
        answer:
          "Posting ads on caj37.com is easy and fast, Just take the following steps to proceed",
      },
      {
        id: "tab2",
        question: "What are VIP Services",
        answer:
          "VIP Services are used to Boost your product traffic. You can subscribe using any of the packages below.",
      },
      {
        id: "tab3",
        question: "How do i make payment for products",
        answer:
          "Caj37 doesn't collect any form of payment for Goods and services. We only connect you to the right sell.",
      },
    ],
  }),
};
</script>

<style scoped></style>
