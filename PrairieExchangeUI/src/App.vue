<template>
  <v-app>
    <v-system-bar
      app
      color="#7B7B7B"
      dark
      height="37"
      v-if="!$route.meta.hideNavigation"
    >
      <v-row wrap v-if="isOnline">
        <!--- For Small Screens---->
        <v-col
          cols="12"
          class="ma-3 mb-5"
          style="color:#ffffff !important;"
          align="center"
        >
          <span class="mr-10">
            <a href="mailto:support@caj37.com" class="headerALink">
              <span class="headerLink"
                ><v-icon>mdi-email-outline</v-icon> support@caj37.com</span
              >
            </a>
          </span>

          <span>
            <a href="tel:09077357619" class="headerALink">
              <span class="headerLink"
                ><v-icon>mdi-phone-message-outline</v-icon> +234(0)907-735-7619</span
              >
            </a>
          </span>
        </v-col>
      </v-row>
      
      <v-row wrap v-if="!isOnline">
        <!--- For Small Screens---->
        <v-col
          cols="12"
          class="ma-3 mb-5"
          style="color:#ffffff !important;"
          align="center"
        >
          <v-alert
          border="top"
          color="#7B7B7B"
          dark
          >
           <h6 class="mt-3"> No internet connection available </h6>
          </v-alert> 
        </v-col>
      </v-row> 
    </v-system-bar>

    <v-app-bar
      app
      color="#FAFAFA"
      height="80"
      v-if="!$route.meta.hideNavigation"
    >
      <v-row wrap class="pa-0">
        <v-col cols="12">
          <v-row>
            <v-progress-linear
              color="#000000"
              v-show="loader"
              :indeterminate="true"
            ></v-progress-linear>
          </v-row>
          <v-row wrap>
            <v-col cols="3">
              <router-link to="/">
                <v-img
                  alt="System Logo"
                  class="shrink mr-2"
                  contain
                  :src="'img/logo.png'"
                  transition="scale-transition"
                  width="85"
                />
              </router-link>
            </v-col>

            <v-col cols="9">
              <!--- Unauthicated Menu Bar--->
              <v-row wrap v-if="!isAuth" class="mb-4">
                <v-col cols="4" md="2" offset="1" offset-md="8">
                  <!--Sign In Dialog--->
                  <v-dialog v-model="dialogLogin" max-width="400">
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn text color="#000000" v-bind="attrs" v-on="on">
                        Login
                      </v-btn>
                    </template>
                    <v-card>
                      <v-card-title class="text-h5">
                        <v-layout wrap>
                          <v-layout wrap>
                            <v-col cols="8">
                              <span>SIGN IN</span>
                            </v-col>
                            <v-col cols="4" align="right">
                              <v-btn icon @click="dialogLogin = false">
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-col>
                          </v-layout>
                        </v-layout>
                      </v-card-title>
                      <v-divider></v-divider>
                      <v-card-text>
                        <v-layout>
                          <v-progress-linear
                            color="#000000"
                            v-show="loader"
                            :indeterminate="true"
                          ></v-progress-linear>
                        </v-layout>
                        <v-layout wrap v-show="!showEmailSignIn">
                          <v-col cols="12" align="center">
                            <v-btn
                              color="#FA9600"
                              dark
                              v-on:click="toggleEmailSignin"
                            >
                              Sign in with Email
                            </v-btn>
                          </v-col>
                        </v-layout>

                        <v-layout wrap v-show="showEmailSignIn">
                          <v-col cols="12" align="center">
                            <v-layout color="#BD2121">
                              <h5 class="text-danger">
                                {{ errorMessage }}
                              </h5>
                            </v-layout>

                            <v-row>
                              <v-text-field
                                v-model="loginData.email"
                                label="Email"
                                outlined
                                dense
                                color="#FA9600"
                              ></v-text-field>
                            </v-row>

                            <v-row>
                              <v-text-field
                                name="password"
                                label="Password"
                                outlined
                                v-model="loginData.password"
                                :append-icon="show3 ? 'mdi-eye' : 'mdi-eye-off'"
                                :rules="[rules.required, rules.min]"
                                :type="show3 ? 'text' : 'password'"
                                id="password"
                                dense
                                @click:append="show3 = !show3"
                                color="#FA9600"
                              ></v-text-field>
                            </v-row>

                            <v-row>
                              <v-btn color="#FA9600" dark @click="login">
                                Sign In
                              </v-btn>
                            </v-row>

                            <v-row>
                              <v-btn
                                text
                                color="#D93F21"
                                @click="openForgotPassword"
                              >
                                Forgot Password
                              </v-btn>
                              <v-dialog
                                v-model="dialogForgotPassword"
                                max-width="400"
                              >
                                <v-card>
                                  <v-card-title class="text-h5">
                                    <v-layout wrap>
                                      <v-col cols="12" align="center">
                                        <span>Forgot Password</span>
                                      </v-col>
                                    </v-layout>
                                  </v-card-title>
                                  <v-card-text>
                                    <v-layout>
                                      <v-progress-linear
                                        color="#000000"
                                        v-show="loader"
                                        :indeterminate="true"
                                      ></v-progress-linear>
                                    </v-layout>

                                    <v-layout color="#BD2121">
                                      <h5 class="text-danger">
                                        {{ errorMessage }}
                                      </h5>
                                    </v-layout>

                                    <v-layout color="#BD2121">
                                      <h5 style="color:green; font-size:14px;">
                                        {{ successMessage }}
                                      </h5>
                                    </v-layout>

                                    <v-layout wrap>
                                      <v-col cols="12" align="center">
                                        <v-row>
                                          <v-text-field
                                            v-model="forgotPasswordData.email"
                                            label="Email"
                                            outlined
                                            dense
                                            color="#FA9600"
                                          ></v-text-field>
                                        </v-row>
                                        <v-row>
                                          <v-btn
                                            color="#FA9600"
                                            dark
                                            @click="sendPasswordReset"
                                          >
                                            Send
                                          </v-btn>
                                        </v-row>
                                      </v-col>
                                    </v-layout>
                                  </v-card-text>
                                </v-card>
                              </v-dialog>
                            </v-row>
                          </v-col>
                        </v-layout>

                        <v-divider></v-divider>

                        <v-layout wrap>
                          <v-col cols="12" align="center">
                            <span>Don't have an account? </span>
                            <v-btn text color="#FA9600" @click="loadSignUp"
                              >Register</v-btn
                            >
                          </v-col>
                        </v-layout>
                      </v-card-text>
                    </v-card>
                  </v-dialog>
                </v-col>

                <v-col cols="4" md="2">
                  <!--SignUp Dialog--->
                  <v-dialog v-model="dialogSignUp" max-width="400">
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn dark color="#646262" v-bind="attrs" v-on="on">
                        Register
                      </v-btn>
                    </template>
                    <v-card>
                      <v-card-title class="text-h5">
                        <v-layout wrap>
                          <v-layout wrap>
                            <v-col cols="8">
                              <span>REGISTER</span>
                            </v-col>
                            <v-col cols="4" align="right">
                              <v-btn icon @click="dialogSignUp = false">
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-col>
                          </v-layout>
                        </v-layout>
                      </v-card-title>
                      <v-divider></v-divider>
                      <v-card-text>
                        <v-layout wrap v-show="!showEmailSignUp">
                          <v-col cols="12" align="center">
                            <v-btn
                              color="#FA9600"
                              dark
                              v-on:click="toggleEmailSignup"
                            >
                              Register with Email
                            </v-btn>
                          </v-col>
                        </v-layout>

                        <v-layout wrap v-show="showEmailSignUp">
                          <v-col cols="12" align="center">
                            <v-row>
                              <v-text-field
                                v-model="regData.email"
                                label="Email"
                                outlined
                                dense
                                color="#FA9600"
                                @keyup="emailValidation"
                              ></v-text-field>
                            </v-row>

                            <v-row>
                              <v-text-field
                                v-model="regData.password"
                                name="password"
                                label="Password"
                                outlined
                                :append-icon="show3 ? 'mdi-eye' : 'mdi-eye-off'"
                                :rules="[rules.required, rules.min]"
                                :type="show3 ? 'text' : 'password'"
                                dense
                                @click:append="show3 = !show3"
                                color="#FA9600"
                              ></v-text-field>
                            </v-row>

                            <v-row>
                              <v-text-field
                                v-model="regData.firstName"
                                name="firstname"
                                label="First Name"
                                outlined
                                dense
                                color="#FA9600"
                              ></v-text-field>
                            </v-row>

                            <v-row>
                              <v-text-field
                                v-model="regData.lastName"
                                name="lastname"
                                label="Last Name"
                                outlined
                                dense
                                color="#FA9600"
                              ></v-text-field>
                            </v-row>

                            <v-row>
                              <v-text-field
                                v-model="regData.phoneNumber"
                                name="phone"
                                label="Phone number"
                                outlined
                                dense
                                color="#FA9600"
                              ></v-text-field>
                            </v-row>

                            <v-layout wrap>
                              <v-col cols="12" align="left">
                                <v-switch
                                  v-model="checkbox"
                                  @change="confirmTCheck"
                                >
                                  <template v-slot:label>
                                    <div>
                                      I agree to the
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <a
                                            target="_blank"
                                            :href="'/#/terms-and-conditions'"
                                            @click.stop
                                            v-on="on"
                                            style="color:#FA9600;text-decoration:none;"
                                          >
                                            Terms & Conditions
                                          </a>
                                        </template>
                                      </v-tooltip>
                                    </div>
                                  </template>
                                </v-switch>
                              </v-col>
                            </v-layout>

                            <v-layout>
                              <v-progress-linear
                                color="#000000"
                                v-show="loader"
                                :indeterminate="true"
                              ></v-progress-linear>
                            </v-layout>

                            <v-layout color="#BD2121">
                              <h5 class="text-danger">
                                {{ errorMessage2 }}
                              </h5>
                            </v-layout>
                            <v-layout color="#BD2121" v-if="networkErrorDailog">
                              <h5 class="text-danger">
                                You are offline, Please check you network
                                connectivity
                              </h5>
                            </v-layout>

                            <v-row v-show="showSubmit">
                              <v-btn color="#FA9600" dark @click="signUpUser">
                                Register
                              </v-btn>
                            </v-row>
                          </v-col>
                        </v-layout>

                        <v-divider></v-divider>

                        <v-layout wrap>
                          <v-col cols="12" align="center">
                            <span>Already have an account? </span>
                            <v-btn text color="#FA9600" @click="loadSignIn"
                              >Sign In</v-btn
                            >
                          </v-col>
                        </v-layout>
                      </v-card-text>
                    </v-card>
                  </v-dialog>

                  <v-dialog v-model="dialogSuccessModal" width="500">
                    <v-card>
                      <v-card-text>
                        <p>
                          <v-img
                            alt="System Logo"
                            class="shrink mr-2"
                            contain
                            :src="'/img/emailConfirmation.png'"
                            transition="scale-transition"
                            width="100%"
                          />
                        </p>
                        <p>
                          Hello {{ regData.fullName }}, an email has just been
                          sent to your email <b>{{ regData.email }}</b
                          >. Please go to your email and confirm your
                          registration.
                        </p>
                      </v-card-text>

                      <v-divider></v-divider>

                      <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn color="primary" text @click="closeDialog">
                          Close
                        </v-btn>
                      </v-card-actions>
                    </v-card>
                  </v-dialog>
                </v-col>
              </v-row>

              <v-row wrap v-if="isAuth" class="mb-4">
                <v-col cols="10" class="hidden-sm-and-down" align="center">
                  <v-btn
                    text
                    color="#000000"
                    :to="'/saved/items/' + this.userId"
                  >
                    Saved
                  </v-btn>

                  <v-badge
                    bordered
                    color="#ED573B"
                    v-if="UserNotifications.length <= 0"
                    content="0"
                    overlap
                  >
                    <v-btn
                      text
                      color="#000000"
                      :to="'/notifications/' + this.userId"
                      depressed
                    >
                      Notification
                    </v-btn>
                  </v-badge>

                  <v-badge
                    bordered
                    color="#ED573B"
                    v-if="UserNotifications.length >= 1"
                    :content="UserNotifications.length"
                    overlap
                  >
                    <v-btn
                      text
                      color="#000000"
                      :to="'/notifications/' + this.userId"
                      depressed
                    >
                      Notification
                    </v-btn>
                  </v-badge>

                  <v-btn
                    text
                    color="#000000"
                    class="ml-2"
                    :to="'/ad-subscribe/' + this.userId"
                  >
                    <v-icon size="35">mdi-store-outline</v-icon>
                  </v-btn>

                  <v-btn
                    text
                    color="#000000"
                    class="ml-2"
                    :to="'/advert/active/' + this.userId"
                  >
                    <v-icon size="35">mdi-advertisements</v-icon>
                  </v-btn>

                  <v-menu offset-y>
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn
                        text
                        color="#000000"
                        class="ml-2"
                        v-bind="attrs"
                        v-on="on"
                      >
                        <v-icon size="35">mdi-dots-grid</v-icon>
                      </v-btn>
                    </template>
                    <v-list>
                      <v-list-item
                        v-for="(item, index) in userMenu"
                        :to="item.link"
                        :key="index"
                        link
                      >
                        <v-list-item-icon>
                          <v-icon v-text="item.icon"></v-icon>
                        </v-list-item-icon>
                        <v-list-item-title
                          v-text="item.title"
                        ></v-list-item-title>
                      </v-list-item>

                      <v-list-item
                        link
                        :to="'/account-settings/' + this.userId"
                      >
                        <v-list-item-icon>
                          <v-icon>mdi-cog-transfer-outline</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>
                          Settings
                        </v-list-item-title>
                      </v-list-item>

                      <v-list-item @click="logoutUser" link>
                        <v-list-item-icon>
                          <v-icon>mdi-account-lock</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>
                          Logout
                        </v-list-item-title>
                      </v-list-item>
                    </v-list>
                  </v-menu>
                </v-col>

                <v-col cols="2" class="hidden-sm-and-down">
                  <v-btn
                    dark
                    color="#646262"
                    :to="'/post/items/' + this.userId"
                  >
                    Sell
                  </v-btn>
                </v-col>

                <v-col cols="11" offset="1" class="hidden-md-and-up">
                  <!--- Notification Icon--->
                  <v-btn
                    text
                    color="#000000"
                    v-if="UserNotifications.length >= 1"
                    :to="'/notifications/' + this.userId"
                  >
                    <v-badge
                      value="0"
                      color="red"
                      :content="UserNotifications.length"
                      :to="'/notifications/' + this.userId"
                    >
                      <v-icon size="30" color="#000000" dark>mdi-bell</v-icon>
                    </v-badge>
                  </v-btn>

                  <v-btn
                    text
                    color="#000000"
                    v-if="UserNotifications.length <= 0"
                    :to="'/notifications/' + this.userId"
                  >
                    <v-badge
                      value="0"
                      color="red"
                      content="0"
                      :to="'/notifications/' + this.userId"
                    >
                      <v-icon size="30" color="#000000" dark>mdi-bell</v-icon>
                    </v-badge>
                  </v-btn>

                  <!-- Sell icon--->
                  <v-btn
                    dark
                    small
                    color="#646262"
                    class="mr-3 ml-3"
                    :to="'/post/items/' + this.userId"
                  >
                    Sell
                  </v-btn>

                  <!--- User Menu--->
                  <v-menu offset-y>
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn text color="white" v-bind="attrs" v-on="on">
                        <v-icon size="35" color="#000000">
                          mdi-dots-grid
                        </v-icon>
                      </v-btn>
                    </template>
                    <v-list>
                      <v-list-item
                        v-for="(item, index) in userMenu"
                        :to="item.link"
                        :key="index"
                        link
                      >
                        <v-list-item-icon>
                          <v-icon class="mr-3" v-text="item.icon"></v-icon>
                        </v-list-item-icon>
                        <v-list-item-title
                          v-text="item.title"
                        ></v-list-item-title>
                      </v-list-item>

                      <v-list-item
                        :to="'/account-settings/' + this.userId"
                        link
                      >
                        <v-list-item-icon>
                          <v-icon class="mr-3">mdi-cog-transfer-outline</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>
                          Settings
                        </v-list-item-title>
                      </v-list-item>

                      <v-list-item @click="logoutUser" link>
                        <v-list-item-icon>
                          <v-icon class="mr-3">mdi-account-lock</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>
                          Log out
                        </v-list-item-title>
                      </v-list-item>
                    </v-list>
                  </v-menu>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-app-bar>


  
   

    <v-app-bar
      app
      color="#000000"
      height="100"
      style="background-color:#FA9600; margin-top:105px;"
      v-if="!$route.meta.userDashboard"
    >
      <v-row wrap>
        <v-col cols="2" md="3" class="mt-5" v-if="!$route.meta.searchResult"> 
          <v-btn text dark small to="/category-list">
                <v-icon>mdi-menu</v-icon>
                <span class="hidden-sm-and-down">Shop by Categories</span>
          </v-btn>
        </v-col>

        <!-- view on small screens-->
        <v-col cols="6" md="6" align="center">
          <v-layout
            v-if="$route.meta.searchResult"
            class="mt-3 hidden-md-and-up"
          >
            <v-menu v-model="menuCat" offset-y class="mt-3" open-on-hover>
              <template v-slot:activator="{ on, attrs }">
                <v-btn text dark large v-bind="attrs" v-on="on">
                  <v-icon>mdi-menu</v-icon> Shop by Categories
                </v-btn>
              </template>
              <v-list flat>
                <v-list-group
                  :value="false"
                  prepend-icon="mdi-circle-half"
                  v-for="(item, index) in categories"
                  :key="index"
                >
                  <template v-slot:activator>
                    <v-list-item-content>
                      <v-list-item-title v-text="item.name"></v-list-item-title>
                    </v-list-item-content>
                  </template>
                  <v-list-item
                    v-for="(subitem, index) in item.ProductSubCategories"
                    :key="index"
                  >
                    <router-link
                      style="text-decoration:none;"
                      :to="{
                        name: 'categoryProduct',
                        params: {
                          subCategoryName: subitem.name,
                          subCategoryId: subitem.productSubCategoryId,
                        },
                      }"
                    >
                      <v-list-item-title
                        @click="menuCat = false"
                        v-text="subitem.name"
                      ></v-list-item-title>
                    </router-link>
                  </v-list-item>
                </v-list-group>
              </v-list>
            </v-menu>
          </v-layout>

          <v-layout class="mt-3" v-if="!$route.meta.searchResult">
            <v-text-field
              solo
              dense
              v-model="searchItem"
              label="Product search..."
              append-icon="mdi-magnify"
              @click="searchProducts"
              @keyup.enter="searchProducts"
            ></v-text-field>
          </v-layout>
        </v-col>

        <v-col cols="3">
          <v-layout wrap align="right">
            <v-google-translate :defaultLanguageCode="defaultLanguageCode" />
          </v-layout>
        </v-col>
      </v-row>
    </v-app-bar>

    <!-- Admin Header Menu Starts ------>
    <v-app-bar
      app
      color="#FFFFFF"
      height="80"
      v-if="$route.meta.AdminNavigation"
    >
      <v-row wrap>
        <v-col cols="3" class="mt-2" justify="center">
          <v-img
            alt="System Logo"
            class="shrink mr-2"
            contain
            :src="'img/logo.png'"
            transition="scale-transition"
            width="100"
          />
        </v-col>
        <v-col cols="9" class="mt-3" align="right">
          <v-menu v-model="menu2" :close-on-content-click="false" offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-btn
                v-bind="attrs"
                v-on="on"
                fab
                small
                color="#000000"
                dark
                class="ml-3 hidden-md-and-up"
              >
                <v-icon size="26" justify="center"
                  >mdi-microsoft-xbox-controller-menu</v-icon
                >
              </v-btn>
            </template>

            <v-card>
              <v-list>
                <v-list-item>
                  <v-list-item-content>
                    <v-layout>
                      <v-btn text dense @click="AdminlogoutUser">Log Out</v-btn>
                    </v-layout>
                  </v-list-item-content>
                </v-list-item>
              </v-list>
            </v-card>
          </v-menu>

          <v-menu v-model="menu" :close-on-content-click="false" offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-btn
                v-bind="attrs"
                v-on="on"
                rounded
                large
                class="ml-5 hidden-sm-and-down"
                color="#F2F2F2"
              >
                <v-layout>
                  <v-col cols="3">
                    <v-avatar size="36px">
                      <img
                        alt="Avatar"
                        src="https://res.cloudinary.com/ecrtechdev/image/upload/v1641679875/avatar_yzh0yi.png"
                      />
                    </v-avatar>
                  </v-col>
                  <v-col cols="8" class="mt-2">
                    <span style="font-size:15px;">Admin Manager</span>
                  </v-col>
                </v-layout>
              </v-btn>
            </template>

            <v-card>
              <v-list>
                <v-list-item>
                  <v-list-item-content>
                    <!-- <v-layout>
                      <v-btn text dense>Profile</v-btn>
                    </v-layout> -->
                    <v-layout>
                      <v-btn text dense @click="AdminlogoutUser">Log Out</v-btn>
                    </v-layout>
                  </v-list-item-content>
                </v-list-item>
              </v-list>
            </v-card>
          </v-menu>
        </v-col>
      </v-row>
    </v-app-bar>
    <!-- Admin Header Menu Ends ------>

    



    <v-main>
      <router-view></router-view>
    </v-main>

    <v-footer
      app
      bottom
      fixed
      dark
      padless
      class="hidden-md-and-up"
      v-if="$route.meta.userDashboard"
    >
      <v-row justify="center" no-gutters v-if="!$route.meta.hideNavigation">
        <v-card flat tile class="white--text text-left">
          <v-card-text class="padding:8px !important;">
            <!--Footer Menus--->
            <v-row>
              <v-flex class="linkStyle2 mb-3 white--text">
                <router-link
                  to="/"
                  style="text-decoration: none; color: white;"
                >
                  <v-row>
                    <v-flex xs12 justify="center">
                      <v-icon size="24px" color="#FA9600" justify="center">
                        mdi-home-city
                      </v-icon>
                    </v-flex>
                  </v-row>
                  <v-row justify="center">
                    <span style="font-size:11px !important">Home</span>
                  </v-row>
                </router-link>
              </v-flex>

              <v-flex class="linkStyle2 mb-3 white--text">
                <router-link
                  to="/shop-products"
                  style="text-decoration: none; color: white;"
                >
                  <v-row>
                    <v-flex xs12 justify="center">
                      <v-icon size="24px" color="#FA9600" justify="center">
                        mdi-store
                      </v-icon>
                    </v-flex>
                  </v-row>
                  <v-row justify="center">
                    <span style="font-size:11px !important">Shop</span>
                  </v-row>
                </router-link>
              </v-flex>

              <v-flex class="linkStyle2 mb-3 white--text">
                <v-row>
                  <v-flex xs12 justify="center" v-if="!isAuth">
                    <v-icon
                      size="24px"
                      color="#FA9600"
                      justify="center"
                      @click="dialogSignUp = true"
                    >
                      mdi-shopping-outline
                    </v-icon>
                  </v-flex>
                  <v-flex xs12 justify="center" v-if="isAuth">
                    <router-link
                      :to="'/saved/items/' + this.userId"
                      style="text-decoration: none; color: white;"
                    >
                      <v-icon size="24px" color="#FA9600" justify="center">
                        mdi-content-save-check
                      </v-icon>
                    </router-link>
                  </v-flex>
                </v-row>
                <v-row justify="center" v-if="!isAuth">
                  <span style="font-size:11px !important">Sell</span>
                </v-row>
                <v-row justify="center" v-if="isAuth">
                  <span style="font-size:11px !important">Saved</span>
                </v-row>
              </v-flex>

              <v-flex class="linkStyle2 mb-3 white--text">
                <v-row>
                  <v-flex xs12 justify="center" v-if="!isAuth">
                    <v-icon
                      size="24px"
                      color="#FA9600"
                      justify="center"
                      @click="dialogSignUp = true"
                    >
                      mdi-shopping-outline
                    </v-icon>
                  </v-flex>
                  <v-flex xs12 justify="center" v-if="isAuth">
                    <router-link
                      :to="'/account-settings/' + this.userId"
                      style="text-decoration: none; color: white;"
                    >
                      <v-icon size="24px" color="#FA9600" justify="center">
                        mdi-account-circle
                      </v-icon>
                    </router-link>
                  </v-flex>
                </v-row>
                <v-row justify="center" v-if="!isAuth">
                  <span style="font-size:11px !important">Register</span>
                </v-row>
                <v-row justify="center" v-if="isAuth">
                  <span style="font-size:11px !important">Profile</span>
                </v-row>
              </v-flex>

              <v-flex class="linkStyle2 mb-3 white--text" v-if="!isAuth">
                <v-row>
                  <v-flex xs12 justify="center">
                    <v-icon
                      size="24px"
                      color="#FA9600"
                      justify="center"
                      @click="dialogLogin = true"
                    >
                      mdi-account-arrow-right
                    </v-icon>
                  </v-flex>
                </v-row>
                <v-row justify="center">
                  <span style="font-size:11px !important">Login</span>
                </v-row>
              </v-flex>

              <v-flex class="linkStyle2 mb-3 white--text" v-if="isAuth">
                <v-row>
                  <v-flex xs12 justify="center">
                    <v-icon
                      size="24px"
                      color="#FA9600"
                      justify="center"
                      @click="logoutUser"
                    >
                      mdi-lock
                    </v-icon>
                  </v-flex>
                </v-row>
                <v-row justify="center">
                  <span style="font-size:11px !important">Logout</span>
                </v-row>
              </v-flex>
            </v-row>
          </v-card-text>
        </v-card>
      </v-row>
    </v-footer>

    <v-footer
      dark
      padless
      class="hidden-sm-and-down"
      style="background-color: #FA9600;"
      v-if="!$route.meta.userDashboard"
    >
      <v-row wrap v-if="!$route.meta.hideNavigation">
        <v-col cols="2" offset="1">
          <v-layout class="circleLogo">
            <v-img
              alt="System Logo"
              class="shrink ml-5"
              contain
              :src="'img/logo.png'"
              transition="scale-transition"
              width="80"
            />
          </v-layout>
        </v-col>
        <v-col cols="4">
          <h6>New to CAJ35?</h6>
          <p>
            Subscribe to our newsletter to stay updated with discounts and
            interesting offers.
          </p>
          <v-layout wrap>
            <v-col cols="9">
              <v-text-field
                label="Enter Email Address"
                append-icon="mdi-email"
                light
                solo
                dense
              ></v-text-field>
            </v-col>
            <v-col cols="3">
              <v-btn color="#000000" dark>
                Subscribe
              </v-btn>
            </v-col>
          </v-layout>
        </v-col>
        <v-col cols="4" offset="1">
          <h6>DOWNLOAD CAJ37 APP</h6>
          <p>
            Get access to Explore more
          </p>
          <v-layout wrap>
            <v-col cols="6">
              <v-img
                class="shrink"
                contain
                src="img/appleStore.png"
                transition="scale-transition"
              />
            </v-col>
            <v-col cols="6">
              <v-img
                class="shrink"
                contain
                src="img/googleStore.png"
                transition="scale-transition"
              />
            </v-col>
          </v-layout>
        </v-col>
      </v-row>
    </v-footer>

    <!--- Footer for guest---->
    <v-footer
      bottom
      fixed
      dark
      padless
      class="hidden-md-and-up"
      style="background-color: #FA9600;"
      v-if="!$route.meta.userDashboard"
    >
      <v-row justify="center" no-gutters v-if="!$route.meta.hideNavigation">
        <v-card flat tile class="white--text text-left">
          <v-card-text class="padding:8px !important;">
            <!--Footer Menus--->
            <v-row>
              <v-flex class="linkStyle mb-3 white--text">
                <router-link
                  to="/"
                  style="text-decoration: none; color: white;"
                >
                  <v-row>
                    <v-flex xs12 justify="center">
                      <v-icon size="24px" color="#FA9600" justify="center">
                        mdi-home-city
                      </v-icon>
                    </v-flex>
                  </v-row>
                  <v-row justify="center">
                    <span style="font-size:11px !important">Home</span>
                  </v-row>
                </router-link>
              </v-flex>

              <v-flex class="linkStyle mb-3 white--text">
                <router-link
                  to="/shop-products"
                  style="text-decoration: none; color: white;"
                >
                  <v-row>
                    <v-flex xs12 justify="center">
                      <v-icon size="24px" color="#FA9600" justify="center">
                        mdi-store
                      </v-icon>
                    </v-flex>
                  </v-row>
                  <v-row justify="center">
                    <span style="font-size:11px !important">Shop</span>
                  </v-row>
                </router-link>
              </v-flex>

              <v-flex class="linkStyle mb-3 white--text">
                <v-row>
                  <v-flex xs12 justify="center" v-if="!isAuth">
                    <v-icon
                      size="24px"
                      color="#FA9600"
                      justify="center"
                      @click="dialogSignUp = true"
                    >
                      mdi-shopping-outline
                    </v-icon>
                  </v-flex>
                  <v-flex xs12 justify="center" v-if="isAuth">
                    <router-link
                      :to="'/saved/items/' + this.userId"
                      style="text-decoration: none; color: white;"
                    >
                      <v-icon size="24px" color="#FA9600" justify="center">
                        mdi-content-save-check
                      </v-icon>
                    </router-link>
                  </v-flex>
                </v-row>
                <v-row justify="center" v-if="!isAuth">
                  <span style="font-size:11px !important">Sell</span>
                </v-row>
                <v-row justify="center" v-if="isAuth">
                  <span style="font-size:11px !important">Saved</span>
                </v-row>
              </v-flex>

              <v-flex class="linkStyle mb-3 white--text" v-if="!isAuth">
                <v-row>
                  <v-flex xs12 justify="center">
                    <v-icon
                      size="24px"
                      color="#FA9600"
                      justify="center"
                      @click="dialogLogin = true"
                    >
                      mdi-account-arrow-right
                    </v-icon>
                  </v-flex>
                </v-row>
                <v-row justify="center">
                  <span style="font-size:11px !important">Login</span>
                </v-row>
              </v-flex>

              <v-flex class="linkStyle mb-3 white--text" v-if="isAuth">
                <v-row>
                  <v-flex xs12 justify="center">
                    <v-icon
                      size="24px"
                      color="#FA9600"
                      justify="center"
                      @click="logoutUser"
                    >
                      mdi-lock
                    </v-icon>
                  </v-flex>
                </v-row>
                <v-row justify="center">
                  <span style="font-size:11px !important">Logout</span>
                </v-row>
              </v-flex>
            </v-row>
          </v-card-text>
        </v-card>
      </v-row>
    </v-footer>

    <v-footer
      dark
      padless
      class="hidden-sm-and-down"
      v-if="!$route.meta.userDashboard"
    >
      <v-card class="flex" flat tile v-if="!$route.meta.hideNavigation">
        <v-card-text
          style="
          background-color: #3A3A3A;"
        >
          <v-row wrap>
            <v-col cols="12">
              <v-row>
                <v-col cols="3">
                  <v-layout>
                    <p class="body-1 text-center">
                      Caj37.com is Nigeria’s number one online buying and
                      selling destination. We pride ourselves in having
                      everything you could possibly need for living at the best
                      prices than anywhere else.
                    </p>
                  </v-layout>
                </v-col>
                <v-col cols="2" offset="1">
                  <h6 class="ml-4">ABOUT US</h6>
                  <v-list color="#3A3A3A">
                    <v-list-item
                      v-for="(menu, index) in aboutUs"
                      :key="index"
                      :to="menu.link"
                    >
                      <v-list-item-content>
                        <v-list-item-title color="#3A3A3A">
                          {{ menu.text }}
                        </v-list-item-title>
                      </v-list-item-content>
                    </v-list-item>
                  </v-list>
                </v-col>
                <v-col cols="2" offset="1">
                  <h6 class="ml-4">SUPPORT</h6>
                  <v-list color="#3A3A3A">
                    <v-list-item
                      v-for="(menu, index) in supportLink"
                      :key="index"
                      :to="menu.link"
                    >
                      <v-list-item-content>
                        <v-list-item-title color="#3A3A3A">
                          {{ menu.text }}
                        </v-list-item-title>
                      </v-list-item-content>
                    </v-list-item>
                  </v-list>
                </v-col>
                <v-col cols="2" offset="1">
                  <h6>JOIN US ON</h6>
                  <v-btn
                    v-for="(icon, index) in icons"
                    :key="index"
                    class="mx-2"
                    dark
                    icon
                    :href="icon.link"
                  >
                    <v-icon size="24px">
                      {{ icon.icon }}
                    </v-icon>
                  </v-btn>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-text class="py-2 white--text text-center">
          {{ new Date().getFullYear() }} —
          <strong>Caj37 Limited | All rights reserved</strong>
        </v-card-text>
      </v-card>
    </v-footer>
   
    <v-snackbar
      :model="!isOnline"
    >
      You are currently offline. Please check your internet connectivity

      <template v-slot:action="{ attrs }">
        <v-btn
          color="pink"
          text
          v-bind="attrs"
          @click="snackbar = false"
        >
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>
<script>
export default {
  name: "App",

  data() {
    return {
      connectionStatus: null,
      defaultLanguageCode: "en",
      dialogLogin: false,
      dialogSignUp: false,
      networkErrorDailog: false,
      dialogSuccessModal: false,
      showEmailSignIn: false,
      dialogForgotPassword: false,
      menu: false,
      menuCat: false,
      menu2: false,
      show3: false,
      checkbox: false,
      loader: false,
      errorMessage: "",
      errorMessage2: "",
      searchItem: "",
      loginData: {
        email: "",
        password: "",
      },
      forgotPasswordData: {
        email: "",
      },
      regData: {
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        phoneNumber: "",
      },
      showEmailSignUp: false,
      showSubmit: false,
      userMenu: [
        {
          title: "Saved Items",
          link: "/saved/items/" + localStorage.getItem("userId"),
          icon: "mdi-format-list-text",
        },
        {
          title: "My Adverts",
          link: "/advert/active/" + localStorage.getItem("userId"),
          icon: "mdi-advertisements",
        },
        {
          title: "VIP Subscription",
          link: "/ad-subscribe/" + localStorage.getItem("userId"),
          icon: "mdi-point-of-sale",
        },
        {
          title: "Product Bids",
          link: "/product/bids/" + localStorage.getItem("userId"),
          icon: "mdi-message-alert-outline",
        },
        {
          title: "Call Requests",
          link: "/call-requests/" + localStorage.getItem("userId"),
          icon: "mdi-phone",
        },
        {
          title: "Swap Deals",
          link: "/product/swap/" + localStorage.getItem("userId"),
          icon: "mdi-swap-horizontal-variant",
        },
        {
          title: "Share",
          link: "/share/" + localStorage.getItem("userId"),
          icon: "mdi-share-variant-outline",
        },
        {
          title: "FAQs",
          link: "/system/faqs",
          icon: "mdi-help-circle-outline",
        },
        {
          title: "Chats",
          link: "/messages/" + localStorage.getItem("userId"),
          icon: "mdi-comment-outline",
        },
      ],
      categories: [],
      successMessage: "",
      rules: {
        required: (value) => !!value || "Required.",
        min: (v) => v.length >= 8 || "Min 8 characters",
      },
      icons: [
        {
          icon:"mdi-facebook",
          link:"https://www.facebook.com/caj37nigeria"
      },
      {
          icon:"mdi-instagram",
          link:"https://www.instagram.com/Caj37.com1"
      },
      {
          icon:"mdi-youtube",
          link:"https://www.youtube.com/channel/UCClgCRSus6kE43348YJhZ2w"
      }],
      aboutUs: [
        {
          text: "About Caj37",
          link: "/about-us",
        },
        {
          text: "Privacy Policy",
          link: "/privacy-policy",
        },
        {
          text: "Terms & Conditions",
          link: "/terms-and-conditions",
        },
      ],
      supportLink: [
        {
          text: "support@caj37.com",
          link: "#",
        },
        {
          text: "Contact Us",
          link: "#",
        },
        {
          text: "FAQ",
          link: "/system/faqs",
        },
      ],
      isAuth: null,
      userId: "",
      userDetails: {
        name: "",
      },
      location: null,
      gettingLocation: false,
      errorStr: null,
      UserNotifications: [],
    };
  },

  created() {
    this.userId = localStorage.getItem("userId");
    this.isAuth = this.$auth.isAuthenticated();
    this.token = localStorage.getItem("token");

    this.setAuthenticatedUser();
    this.getCategories();
    this.fetchUserNotifications();

    //do we support geolocation
    // if (!("geolocation" in navigator)) {
    //   this.errorStr = "Geolocation is not available.";
    //   return;
    // }

    // this.gettingLocation = true;
    // get position
    // navigator.geolocation.getCurrentPosition(displayLocationInfo);

    // function displayLocationInfo(position) {
    //   const lng = position.coords.longitude;
    //   const lat = position.coords.latitude;

    //   localStorage.setItem("longitude", lng);
    //   localStorage.setItem("latitude", lat);
    // }
  },

  watch: {
    $route: function() {
      if (!this.$auth.getToken()) {
        this.isAuth = false;
      } else {
        this.isAuth = true;
      }
    },
  },

  methods: {
    searchProducts() {
      const searchData = {
        name: this.searchItem,
      };

      this.$http
        .post("https://api.caj37.com/v1/search-products-by-name", searchData)
        .then((response) => {
          localStorage.setItem(
            "searchedProducts",
            JSON.stringify(response.data.data)
          );
          this.$router.push("/search");
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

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
          this.$auth.setAuthenticatedUser(response);
        });
    },

    fetchUserNotifications() {
      this.$http
        .get("https://api.caj37.com/v1/get-my-notifications", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          response.data.data.forEach((element) => {
            if (element.seen == false) {
              this.UserNotifications.push(element);
            }
          });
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
          this.categories = response.data.data;
        });
    },

    sendPasswordReset() {
      this.loader = true;
      this.successMessage = "";
      this.$http
        .post(
          "https://api.caj37.com/v1/send-reset-password-mail",
          this.forgotPasswordData
        )
        .then(() => {
          this.loader = false;
          this.successMessage =
            "An email has been sent to you with a password reset link.";
        })
        .catch((error) => {
          this.loader = false;
          this.errorMessage = error.response.data.data;
        });
    },

    toggleEmailSignin() {
      this.showEmailSignIn = true;
    },

    openLoginModal() {
      this.dialogSignUp = false;
      this.dialogLogin = true;
    },

    openForgotPassword() {
      this.dialogForgotPassword = true;
      this.dialogLogin = false;
    },

    logoutUser() {
      localStorage.removeItem("userId");
      localStorage.removeItem("product");
      this.$auth.destroyToken();
      window.location.reload(true);
      // this.$router.push({
      //   path: "/",
      // });
    },

    AdminlogoutUser() {
      this.menu2 = false;
      localStorage.removeItem("userId");
      this.$auth.destroyToken();
      this.$router.push({
        path: "/admin/0/login",
      });
    },

    loadSignIn() {
      this.dialogSignUp = false;
      this.dialogLogin = true;
    },

    loadSignUp() {
      this.dialogLogin = false;
      this.dialogSignUp = true;
    },

    toggleEmailSignup() {
      this.showEmailSignUp = true;
    },

    confirmTCheck() {
      if (this.checkbox == false) {
        this.showSubmit = false;
      } else {
        //this.showSubmit = true;
        this.emailValidation();
      }
    },

    emailValidation() {
      if (this.regData.email == "" || this.checkbox == false) {
        this.showSubmit = false;
      } else {
        this.showSubmit = true;
      }
    },

    login() {
      this.loader = true;
      this.errorMessage = "";
      const data = {
        email: this.loginData.email.trim(),
        password: this.loginData.password,
      };

      this.$http
        .post("https://api.caj37.com/v1/login", data)
        .then((response) => {
          localStorage.setItem("userId", response.data.data.userId);
          this.$auth.setToken(response.data.token, 240 + Date.now());
          this.$auth.setAuthenticatedUser(response.data.data);
          window.location.reload(true);
        })
        .catch((error) => {
          this.loader = false;
          if (error.response.data.data.length >= 1) {
            this.errorMessage = error.response.data.data.toString();
          }
        });
    },

    signUpUser() {
      this.loader = true;
      this.errorMessage2 = "";

      const data = {
        email: this.regData.email.trim(),
        password: this.regData.password,
        firstName: this.regData.firstName,
        lastName: this.regData.lastName,
        phoneNumber: this.regData.phoneNumber,
      };

      if (this.checkbox == false) {
        this.errorMessage2 =
          "You need to accept our Terms and Conditions to continue";
        this.loader = false;
      } else {
        this.$http
          .post("https://api.caj37.com/v1/sign-up", data)
          .then(() => {
            this.loader = false;
            this.dialogSuccessModal = true;
          })
          .catch((error) => {
            this.loader = false;
            if (error.response.data.data.length >= 1) {
              this.errorMessage2 = error.response.data.data.toString();
            }
          });
      }
    },

    closeDialog() {
      this.dialogSuccessModal = false;
      this.regData = {};
    },

    reloadPage() {
      location.reload();
    },
  },
};
</script>

<style scoped>
.headerLink {
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
}

.headerALink {
  text-decoration: none;
}

.buttonStyle {
  background: linear-gradient(192.88deg, #111212 43.53%, #72bd61 90.69%);
  border-radius: 5px;
  color: #ffffff !important;
}

.menuStyle {
  background-color: #fafafa;
}

.topMenu {
  color: #111212 !important;
  font-size: 14px !important;
  margin: 10px !important;
}

.topMenu2 {
  color: #ffffff !important;
  font-size: 14px !important;
  margin: 5px 20px 10px 20px !important;
}

.topMenu3 {
  color: #ffffff !important;
  font-size: 16px !important;
  margin: 0px 5px 5px 0px !important;
}

.topMenuIcon {
  color: #c4c4c4 !important;
  font-size: 14px !important;
}

.textStyle {
  text-align: center;
}

.linkStyle {
  flex-basis: 25%;
  flex-grow: 0;
  max-width: 25%;
}

.linkStyle2 {
  flex-basis: 20%;
  flex-grow: 0;
  max-width: 20%;
}

.footStylePadding {
  padding: 60px;
}

.circleLogo {
  width: 123px;
  height: 119px;
  background: #ffffff;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.4);
  border-radius: 100px;
  margin-bottom: 15px;
  margin-top: 15px;
}
</style>
