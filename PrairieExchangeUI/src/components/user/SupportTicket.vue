<template>
  <v-container class="mt-10">
    <v-row wrap>
      <UserMenu></UserMenu>

      <v-col cols="12" md="7" class="borderLayout ml-2 mt-3">
        <v-layout wrap>
          <v-col cols="12" md="4">
            <h3>Support Ticket</h3>
          </v-col>

          <v-col cols="12" md="8">
            <v-tabs v-model="tabs" fixed-tabs>
              <v-tab href="#opened">
                <v-btn small color="#FA9600" dark text>
                  <v-badge
                    class="mr-2"
                    value="0"
                    dark
                    color="#000000"
                    :content="openTickets.length"
                  >
                    Open Tickets
                  </v-badge>
                </v-btn>
              </v-tab>

              <v-tab href="#closed">
                <v-btn text small color="#FA9600" dark>
                  <v-badge
                    class="mr-2"
                    value="0"
                    dark
                    color="#000000"
                    :content="closedTickets.length"
                  >
                    Closed Tickets
                  </v-badge>
                </v-btn>
              </v-tab>
            </v-tabs>
          </v-col>
        </v-layout>
        <v-divider></v-divider>

        <v-layout>
          <v-col cols="12">
            <v-tabs-items v-model="tabs">
              <v-tab-item value="opened">
                <v-card flat>
                  <v-card-text>
                    <v-row v-if="openTickets.length <= 0">
                      <v-col
                        cols="12"
                        class="fill-height"
                        align="center"
                        justify="center"
                      >
                        <p>
                          <v-icon size="80">mdi-face-agent</v-icon>
                        </p>
                        <p>
                          you have no open ticket yet.
                        </p>
                        <p>
                          <v-btn dense small color="#FA9600" dark
                            >Open Ticket</v-btn
                          >
                        </p>
                      </v-col>
                    </v-row>

                    <v-row v-if="openTickets.length >= 1">
                      <v-col cols="12">
                        <v-layout
                          wrap
                          class="savedItemStyle"
                          v-for="(ticket, index) in openTickets"
                          :key="index"
                        >
                          <v-col cols="12">
                            <v-layout>
                              <v-col cols="1">
                                <v-icon color="red">mdi-forum</v-icon>
                              </v-col>
                              <v-col cols="11">
                                <span class="fontStyle1">
                                  {{ ticket.title }}
                                </span>

                                <p class="fontStyle mt-3">
                                  <span style="font-size:15px;">{{
                                    ticket.details
                                  }}</span>
                                  <br />
                                  <br />
                                  <span style="color:red;"
                                    >Ticket Id:{{ ticket.ticketId }}</span
                                  >
                                </p>

                                <p class="fontStyle mt-3">
                                  <v-btn
                                    dense
                                    color="#000000"
                                    dark
                                    @click="openDialogOpenTickets(ticket)"
                                    >View Ticket Messages</v-btn
                                  >
                                </p>
                              </v-col>
                            </v-layout>
                          </v-col>
                        </v-layout>
                        <v-dialog
                          v-model="dialogOpenTickets"
                          width="400"
                          persistent
                        >
                          <v-card>
                            <v-card-text>
                              <v-layout>
                                <v-col cols="1" class="mt-3">
                                  <v-icon color="red">mdi-forum</v-icon>
                                </v-col>
                                <v-col cols="11">
                                  <span>
                                    <b
                                      ><u>{{ userDetails.fullName }}</u></b
                                    >
                                  </span>
                                  <br />
                                  <span>
                                    {{ singleticket.details }}
                                  </span>
                                </v-col>
                              </v-layout>
                              <v-divider></v-divider>

                              <v-layout
                                v-for="(agentresponse,
                                index) in singleticket.response"
                                :key="index"
                              >
                                <v-col cols="11">
                                  <span align="right">
                                    <b><u>Caj37 Agent</u></b>
                                  </span>
                                  <br />
                                  <span>
                                    {{ agentresponse.response }}
                                  </span>
                                </v-col>
                                <v-col cols="1" class="mt-3">
                                  <v-icon color="green">mdi-forum</v-icon>
                                </v-col>
                              </v-layout>
                            </v-card-text>

                            <v-divider></v-divider>

                            <v-row>
                              <v-col cols="12">
                                <v-layout wrap>
                                  <v-col cols="12">
                                    <v-textarea
                                      solo
                                      label="Type a reply"
                                    ></v-textarea>
                                  </v-col>
                                </v-layout>
                                <v-layout wrap>
                                  <v-col cols="12">
                                    <v-btn color="#000000" dark dense>
                                      Submit
                                    </v-btn>
                                    <v-btn
                                      color="primary"
                                      class="ml-5"
                                      dense
                                      @click="dialogOpenTickets = false"
                                    >
                                      Close
                                    </v-btn>
                                  </v-col>
                                </v-layout>
                              </v-col>
                            </v-row>
                          </v-card>
                        </v-dialog>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-tab-item>

              <v-tab-item value="closed">
                <v-card flat>
                  <v-card-text>
                    <v-row v-if="closedTickets.length <= 0">
                      <v-col
                        cols="12"
                        class="fill-height"
                        align="center"
                        justify="center"
                      >
                        <p>
                          <v-icon size="80">mdi-face-agent</v-icon>
                        </p>
                        <p>
                          you have no open ticket yet.
                        </p>
                        <p>
                          <v-btn dense small color="#FA9600" dark
                            >Open Ticket</v-btn
                          >
                        </p>
                      </v-col>
                    </v-row>

                    <v-row v-if="closedTickets.length >= 1">
                      <v-col cols="12">
                        <v-layout
                          wrap
                          class="savedItemStyle"
                          v-for="(ticket, index) in closedTickets"
                          :key="index"
                        >
                          <v-col cols="12">
                            <v-layout>
                              <v-col cols="1">
                                <v-icon color="red">mdi-forum</v-icon>
                              </v-col>
                              <v-col cols="11">
                                <span class="fontStyle1">
                                  {{ ticket.title }}
                                </span>

                                <p class="fontStyle mt-3">
                                  <span style="font-size:15px;">{{
                                    ticket.details
                                  }}</span>
                                  <br />
                                  <br />
                                  <span style="color:red;"
                                    >Ticket Id:{{ ticket.ticketId }}</span
                                  >
                                </p>

                                <p class="fontStyle mt-3">
                                  <v-btn
                                    dense
                                    color="#000000"
                                    dark
                                    @click="openDialogCloseTickets(ticket)"
                                    >View Ticket Messages</v-btn
                                  >
                                </p>
                              </v-col>
                            </v-layout>
                          </v-col>
                        </v-layout>
                        <v-dialog
                          v-model="dialogCloseTickets"
                          width="400"
                          persistent
                        >
                          <v-card>
                            <v-card-text>
                              <v-layout>
                                <v-col cols="1" class="mt-3">
                                  <v-icon color="red">mdi-forum</v-icon>
                                </v-col>
                                <v-col cols="11">
                                  <span>
                                    <b
                                      ><u>{{ userDetails.fullName }}</u></b
                                    >
                                  </span>
                                  <br />
                                  <span>
                                    {{ singleticket.details }}
                                  </span>
                                </v-col>
                              </v-layout>
                              <v-divider></v-divider>

                              <v-layout
                                v-for="(agentresponse,
                                index) in singleticket.response"
                                :key="index"
                              >
                                <v-col cols="11">
                                  <span align="right">
                                    <b><u>Caj37 Agent</u></b>
                                  </span>
                                  <br />
                                  <span>
                                    {{ agentresponse.response }}
                                  </span>
                                </v-col>
                                <v-col cols="1" class="mt-3">
                                  <v-icon color="green">mdi-forum</v-icon>
                                </v-col>
                              </v-layout>
                            </v-card-text>

                            <v-divider></v-divider>

                            <v-card-actions>
                              <v-spacer></v-spacer>
                              <v-btn
                                color="primary"
                                text
                                @click="dialogCloseTickets = false"
                              >
                                Close
                              </v-btn>
                            </v-card-actions>
                          </v-card>
                        </v-dialog>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-tab-item>
            </v-tabs-items>
          </v-col>
        </v-layout>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import UserMenu from "../others/UserMenu";

export default {
  name: "SupportTicket",
  components: {
    UserMenu,
  },
  data: () => ({
    dialogCloseTickets: false,
    dialogOpenTickets: false,
    tabs: null,
    closedTickets: [
      {
        id: 1,
        ticketId: "twrye-2sdsw-45RE21-ythshi",
        title: "Issues updating my profile",
        details:
          "I have been having issues trying to update my profile on Caj37.com. Please i need",
        status: "Close",
        response: [
          {
            id: 1,
            agentId: "yt63y-23jjh2-8792sd-ygetbsj",
            response:
              "Sorry to hear about this, please can you allow me check why this is happening from your end? Thanks.",
          },
        ],
      },
      {
        id: 2,
        ticketId: "twrye-2sdsw-45RE21-ythshi",
        title: "Email Update error",
        details: "Not been able to update my email",
        status: "Close",
        response: [
          {
            id: 1,
            agentId: "yt63y-23jjh2-8792sd-ygetbsj",
            response:
              "Sorry to hear about this, please can you allow me check why this is happening from your end? Thanks.",
          },
        ],
      },
    ],
    openTickets: [
      {
        id: 1,
        ticketId: "twrye-2sdsw-45RE21-ythshi",
        title: "Issues updating my profile",
        details:
          "I have been having issues trying to update my profile on Caj37.com. Please i need",
        status: "Open",
        response: [
          {
            id: 1,
            agentId: "yt63y-23jjh2-8792sd-ygetbsj",
            response:
              "Sorry to hear about this, please can you allow me check why this is happening from your end? Thanks.",
          },
        ],
      },
    ],
    singleticket: {},
    userDetails: {},
    systemSetting: {
      systemCurrency: "₦",
    },
    userId: "",
    token: "",
  }),
  mounted() {
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.setAuthenticatedUser();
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
          this.userDetails = response.data.data;
        })
        .catch((error) => {
          console.log(error);
          //this.logoutUser();
        });
    },
    openDialogCloseTickets(ticket) {
      this.singleticket = ticket;
      this.dialogCloseTickets = true;
    },
    openDialogOpenTickets(ticket) {
      this.singleticket = ticket;
      this.dialogOpenTickets = true;
    },
  },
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
