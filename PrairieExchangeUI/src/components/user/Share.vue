<template>
  <v-container class="mt-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12">
            <h3>Invite your friends</h3>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout>
          <!------Show when saved item is empty---->
          <v-col cols="12">
            <v-layout wrap>
              <v-col cols="9">
                <v-icon size="40">mdi-whatsapp</v-icon> <span>WhatsApp</span>
              </v-col>

              <v-col cols="3">
                <a
                  href="whatsapp://send?&text=Please visit https://caj37.com and get your products and services"
                  data-action="share/whatsapp/share"
                  onClick="javascript:window.open(this.href, '', 'menubar=no,toolbar=no,resizable=yes,scrollbars=yes,height=300,width=600');return false;"
                  airtarget="_blank"
                  title="Share on whatsapp"
                  target="_blank"
                  style="text-decoration:none;"
                >
                  <v-btn color="#FA9600" dark small> Invite</v-btn>
                </a>
              </v-col>
            </v-layout>

            <v-layout wrap>
              <v-col cols="9">
                <v-icon size="40">mdi-facebook</v-icon> <span>Facebook</span>
              </v-col>

              <v-col cols="3">
                <a
                  href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fcaj37.com%2F&amp;src=sdkpreparse"
                  target="_blank"
                  style="text-decoration:none;"
                >
                  <v-btn color="#FA9600" dark small> Invite</v-btn>
                </a>
              </v-col>
            </v-layout>

            <v-layout wrap>
              <v-col cols="9">
                <v-icon size="40">mdi-twitter</v-icon> <span>Twitter</span>
              </v-col>

              <v-col cols="3">
                <a
                  href="http://twitter.com/share?&text=Please visit https://caj37.com and buy our products&hashtags=simplesharebuttons"
                  target="_blank"
                  style="text-decoration:none;"
                >
                  <v-btn color="#FA9600" dark small> Invite</v-btn>
                </a>
              </v-col>
            </v-layout>
            <!-- 
            <v-layout wrap>
              <v-col cols="9">
                <v-icon size="40">mdi-instagram</v-icon> <span>Instagram</span>
              </v-col>

              <v-col cols="3">
                <v-btn color="#FA9600" dark small> Invite</v-btn>
              </v-col>
            </v-layout> -->
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import UserMenu from "../others/UserMenu";

export default {
  name: "Share",
  components: {
    UserMenu,
  },
  data: () => ({
    userDetails: {},
  }),
};
</script>
<style scoped>
.borderLayout {
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  background-color: #ffffff;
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
