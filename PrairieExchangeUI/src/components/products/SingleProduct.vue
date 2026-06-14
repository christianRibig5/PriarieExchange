<template class="rowBg">
  <v-container
    fluid
    class="rowBg"
    style="margin-top:70px; padding:0px !important"
  >
    <v-row>
      <v-col cols="12">
        <v-row>
          <!-- Right Side Layout-->
          <v-col cols="12" md="8">
            <v-layout wrap class="mb-3">
              <v-col cols="11" offset="1" class="sideBg">
                <v-layout wrap>
                  <v-col cols="12" md="10">
                    <v-carousel cycle height="300" hide-delimiters>
                      <v-carousel-item
                        v-for="(image, i) in product.ProductImages"
                        :key="i"
                        :src="image.imageUrl"
                      ></v-carousel-item>
                    </v-carousel>
                  </v-col>
                  <v-col cols="12" md="2" class="hidden-sm-and-down">
                    <v-layout
                      v-for="(image, i) in product.ProductImages.slice(1,5)"
                      :key="i"
                    >
                      <v-col cols="12">
                        <v-img
                          alt="Product Listing"
                          :src="image.imageUrl"
                          transition="scale-transition"
                          width="100%"
                          height="100%"
                        />
                      </v-col>
                    </v-layout>
                  </v-col>

                  <v-col cols="12" md="2" class="hidden-md-and-up">
                    <v-layout wrap>
                      <v-col
                        cols="3"
                        v-for="(image, i) in product.ProductImages"
                        :key="i"
                      >
                        <v-img
                          alt="Product Listing"
                          :src="image.imageUrl"
                          transition="scale-transition"
                          width="100%"
                        />
                      </v-col>
                    </v-layout>
                  </v-col>
                </v-layout>

                <v-layout wrap>
                  <v-col cols="12">
                    <h2>{{ product.name }}</h2>
                    <p>
                      <span>
                        <v-icon>mdi-clock-time-five-outline</v-icon>
                        Posted
                        {{ product.createdAt | moment("from", true) }} ago</span
                      >
                      <br />
                      <br />
                      <span>
                        <v-icon>mdi-map-marker</v-icon>
                        {{ product.address }}, {{ product.city }},
                        {{ product.state }}, {{ product.country }}</span
                      >
                    </p>
                  </v-col>
                </v-layout>
                <v-divider></v-divider>
                <v-layout wrap>
                  <v-col cols="12">
                    <v-expansion-panels focusable>
                      <v-expansion-panel>
                        <v-expansion-panel-header
                          >Product Description</v-expansion-panel-header
                        >
                        <v-expansion-panel-content>
                          {{ product.description }}
                        </v-expansion-panel-content>
                      </v-expansion-panel>

                      <v-expansion-panel>
                        <v-expansion-panel-header
                          >Product Details</v-expansion-panel-header
                        >
                        <v-expansion-panel-content>
                          <v-layout wrap>
                            <v-col cols="12">
                              <v-simple-table dense height="200px">
                                <template v-slot:default>
                                  <tbody>
                                    <tr
                                      v-for="item in product.ProductFormDetails"
                                      :key="item.productFormDetailId"
                                    >
                                      <th>{{ item.title }}</th>
                                      <td>{{ item.value }}</td>
                                    </tr>
                                  </tbody>
                                </template>
                              </v-simple-table>
                            </v-col>
                          </v-layout>
                        </v-expansion-panel-content>
                      </v-expansion-panel>

                      <v-expansion-panel
                        v-if="product.User.userId !== this.userId"
                      >
                        <v-expansion-panel-header
                          >Contact Seller</v-expansion-panel-header
                        >
                        <v-expansion-panel-content>
                          <v-layout>
                            <v-col cols="12">
                              <v-btn
                                color="#FA9600"
                                block
                                dark
                                v-show="!showContact"
                                v-on:click="toggleShowContact"
                              >
                                <v-icon>mdi-phone</v-icon> Show Contact
                              </v-btn>
                              <v-btn
                                color="#FA9600"
                                block
                                dark
                                v-show="showContact"
                              >
                                <a
                                  style="text-decoration:none !important; color:#ffffff !important;"
                                  :href="'tel:' + product.User.phoneNumber"
                                  ><v-icon>mdi-phone</v-icon>
                                  {{ product.User.phoneNumber }}
                                </a>
                              </v-btn>
                            </v-col>
                          </v-layout>
                        </v-expansion-panel-content>
                      </v-expansion-panel>

                      <v-expansion-panel
                        v-if="product.User.userId !== this.userId"
                      >
                        <v-expansion-panel-header
                          >Request Seller to call back</v-expansion-panel-header
                        >
                        <v-expansion-panel-content>
                          <v-layout>
                            <v-col cols="12">
                              <v-layout>
                                <v-progress-linear
                                  color="#000000"
                                  v-show="callBackLoader"
                                  :indeterminate="true"
                                ></v-progress-linear>
                              </v-layout>
                              <v-layout>
                                <h5 style="color:red;">
                                  {{ callBackErrorMessage }}
                                </h5>
                              </v-layout>

                              <p>
                                <v-text-field
                                  v-model="callbackData.fullName"
                                  label="Full Name"
                                  solo
                                ></v-text-field>
                              </p>
                              <p>
                                <v-text-field
                                  v-model="callbackData.phoneNumber"
                                  label="Phone Number"
                                  solo
                                ></v-text-field>
                              </p>
                              <p>
                                <v-btn
                                  color="#FA9600"
                                  dark
                                  @click="requestCallBack(product.productId)"
                                >
                                  Send
                                </v-btn>
                              </p>
                            </v-col>
                          </v-layout>
                        </v-expansion-panel-content>
                      </v-expansion-panel>
                    </v-expansion-panels>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>
          </v-col>

          <!-- Left Side Layout-->
          <v-col cols="12" md="4">
            <v-layout class="mb-3">
              <v-col cols="10" offset="1" class="sideBg">
                <h3 v-if="product.currency !== 'NGN'">
                  {{ product.currency
                  }}{{ Number(product.price).toLocaleString() }}
                </h3>
                <h3 v-if="product.currency == 'NGN'">
                  ₦{{ Number(product.price).toLocaleString() }}
                </h3>
                <v-layout v-if="product.User.userId !== this.userId">
                  <v-col cols="12">
                    <h6 style="color:green">{{ bidSucessmessage }}</h6>
                    <v-dialog v-model="dialogOffer" persistent max-width="390">
                      <template v-slot:activator="{ on, attrs }">
                        <v-btn
                          outlined
                          color="#FA9600"
                          block
                          v-if="isAuth"
                          v-bind="attrs"
                          v-on="on"
                          >Make an offer</v-btn
                        >
                      </template>
                      <v-card>
                        <v-card-title>
                          <h4>MAKE AN OFFER</h4>
                          <v-spacer></v-spacer>
                          <v-btn
                            icon
                            @click="dialogOffer = false"
                            color="#000000"
                          >
                            <v-icon>mdi-close</v-icon>
                          </v-btn>
                        </v-card-title>
                        <v-divider></v-divider>
                        <v-card-text>
                          <v-layout>
                            <label v-if="product.currency !== 'NGN'">
                              {{ product.currency
                              }}{{ Number(bidData.amount).toLocaleString() }}
                            </label>
                            <label v-if="product.currency == 'NGN'">
                              ₦{{ Number(bidData.amount).toLocaleString() }}
                            </label>
                          </v-layout>
                          <v-layout class="mt-2">
                            <v-progress-linear
                              color="#000000"
                              v-show="loader"
                              :indeterminate="true"
                            ></v-progress-linear>
                          </v-layout>
                          <v-layout>
                            <v-text-field
                              label="Bidding Amount"
                              outlined
                              v-model="bidData.amount"
                            ></v-text-field>
                          </v-layout>
                        </v-card-text>
                        <v-card-actions>
                          <v-btn
                            color="#FA9600"
                            dark
                            block
                            dense
                            @click="saveBid(product.productId)"
                          >
                            Send
                          </v-btn>
                        </v-card-actions>
                      </v-card>
                    </v-dialog>

                    <v-dialog v-model="dialogLogin" max-width="400">
                      <template v-slot:activator="{ on, attrs }">
                        <v-btn
                          outlined
                          color="#FA9600"
                          block
                          v-if="!isAuth"
                          v-bind="attrs"
                          v-on="on"
                          >Make an offer</v-btn
                        >
                      </template>
                      <v-card>
                        <v-card-title class="text-h5">
                          <v-layout wrap>
                            <v-col cols="12" align="center">
                              <span>Sign in</span>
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
                                  :append-icon="
                                    show3 ? 'mdi-eye' : 'mdi-eye-off'
                                  "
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
                                <v-dialog
                                  v-model="dialogForgotPassword"
                                  max-width="400"
                                >
                                  <template v-slot:activator="{ on, attrs }">
                                    <v-btn
                                      text
                                      color="#D93F21"
                                      v-bind="attrs"
                                      v-on="on"
                                    >
                                      Forgot Password
                                    </v-btn>
                                  </template>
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

                                      <v-layout wrap>
                                        <v-col cols="12" align="center">
                                          <v-layout color="#BD2121">
                                            <h5 class="text-danger">
                                              {{ errorMessage }}
                                            </h5>
                                          </v-layout>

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
                                              @click="login"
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

                          <!-- <v-layout wrap>
                            <v-col cols="12" align="center">
                              <v-btn color="#ffffff">
                                <v-icon>mdi-google</v-icon> Sign in via Google
                              </v-btn>
                            </v-col>
                          </v-layout>

                          <v-layout wrap>
                            <v-col cols="12" align="center">
                              <v-btn color="#154FA6" dark>
                                <v-icon>mdi-facebook</v-icon> Sign in via
                                Facebook
                              </v-btn>
                            </v-col>
                          </v-layout> -->

                          <v-layout wrap>
                            <v-col cols="12" align="center">
                              <span>Don't have an account? </span>
                              <v-btn
                                text
                                color="#FA9600"
                                @click="openSignupModal"
                                >Sign Up</v-btn
                              >
                            </v-col>
                          </v-layout>
                        </v-card-text>
                      </v-card>
                    </v-dialog>

                    <v-dialog v-model="dialogSignUp" max-width="400">
                      <v-card>
                        <v-card-title class="text-h5">
                          <v-layout wrap>
                            <v-col cols="12" align="center">
                              <span>Sign Up</span>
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
                          <v-layout wrap v-show="!showEmailSignUp">
                            <v-col cols="12" align="center">
                              <v-btn
                                color="#FA9600"
                                dark
                                v-on:click="toggleEmailSignup"
                              >
                                Sign up with Email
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
                                  :append-icon="
                                    show3 ? 'mdi-eye' : 'mdi-eye-off'
                                  "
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

                              <v-row v-show="showSubmit">
                                <v-btn color="#FA9600" dark @click="signUpUser">
                                  Sign Up
                                </v-btn>
                              </v-row>
                            </v-col>
                          </v-layout>

                          <v-divider></v-divider>
                          <!-- 
                          <v-layout wrap>
                            <v-col cols="12" align="center">
                              <v-btn color="#ffffff">
                                <v-icon>mdi-google</v-icon> Sign in via Google
                              </v-btn>
                            </v-col>
                          </v-layout>

                          <v-layout wrap>
                            <v-col cols="12" align="center">
                              <v-btn color="#154FA6" dark>
                                <v-icon>mdi-facebook</v-icon> Sign in via
                                Facebook
                              </v-btn>
                            </v-col>
                          </v-layout> -->
                        </v-card-text>
                      </v-card>
                    </v-dialog>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>

            <v-layout class="mb-3">
              <v-col cols="10" offset="1" class="sideBg">
                <v-layout>
                  <v-col cols="12" align="center">
                    <p>
                      <v-avatar color="#4190D9">
                        <span class="white--text text-h5">{{
                          product.User.firstName.substring(0, 2)
                        }}</span>
                      </v-avatar>
                    </p>
                    <p>
                      <b
                        >Seller Name: {{ product.User.firstName }}
                        {{ product.User.lastName }}
                      </b>
                    </p>
                    <p v-if="product.User.userId !== this.userId">
                      <v-btn
                        fab
                        color="green"
                        dark
                        :href="
                          'https://wa.me/' +
                            product.User.phoneNumber.replace(0, '234') +
                            '/?text=Hello, I will like to buy a product https://caj37.com/' + '%23' + '/single-product/Cars/' + $route.params.productId +' you posted on Caj37.com . Thanks'
                        "
                      >
                        <v-icon size="40">mdi-whatsapp</v-icon>
                      </v-btn>
                    </p>
                  </v-col>
                </v-layout>
                <v-layout>
                  <v-col cols="10" offset="1">
                    <v-btn
                      color="#FA9600"
                      block
                      dark
                      v-show="!showContact"
                      v-on:click="toggleShowContact"
                    >
                      <v-icon>mdi-phone</v-icon> Show Contact
                    </v-btn>
                    <v-btn color="#FA9600" block dark v-show="showContact">
                      <a
                        style="text-decoration:none !important; color:#ffffff !important;"
                        :href="'tel:' + product.User.phoneNumber"
                        ><v-icon>mdi-phone</v-icon>
                        {{ product.User.phoneNumber }}
                      </a>
                    </v-btn>
                  </v-col>
                </v-layout>
                <v-layout
                  v-if="product.User.userId !== this.userId"
                  v-show="!startChat"
                >
                  <v-col cols="12" v-if="isAuth">
                    <v-btn
                      outlined
                      color="#FA9600"
                      block
                      @click="toggleStartChat"
                      >Start Chat</v-btn
                    >
                  </v-col>

                  <v-col cols="12" v-if="!isAuth">
                    <v-btn
                      outlined
                      color="#FA9600"
                      block
                      @click="dialogLogin = true"
                      >Start Chat</v-btn
                    >
                  </v-col>
                </v-layout>
                
                <v-layout v-if="startChat">
                  <v-col cols="12">
                    <p>
                      <v-textarea
                        label="Type a message to the seller of this product."
                        outlined
                        dense
                        v-model="chatData.message"
                      ></v-textarea>
                    </p>
                    <v-layout>
                      <v-progress-linear
                        color="#000000"
                        v-show="chatloader"
                        :indeterminate="true"
                      ></v-progress-linear>
                    </v-layout>
                    <v-btn
                      outlined
                      color="#FA9600"
                      block
                      @click="sendChatMessage(product.User.userId)"
                      >Send Message</v-btn
                    >
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>

            <v-layout class="mb-3" v-if="product.User.userId !== this.userId">
              <v-col cols="10" offset="1" class="sideBg">
                <v-layout wrap>
                  <v-col cols="12" v-if="isAuth">
                    <v-btn
                      outlined
                      color="#ED573B"
                      block
                      @click="toggleDropFeedback"
                      >Drop a Feedback</v-btn
                    >
                  </v-col>

                  <v-col cols="12" v-if="!isAuth">
                    <v-btn
                      outlined
                      color="#ED573B"
                      block
                      @click="dialogLogin = true"
                      >Drop a Feedback</v-btn
                    >
                  </v-col>
                </v-layout>

                <v-layout v-if="dropFeedback">
                  <v-col cols="12" align="center">
                    <h5>Tell us what you think about this product</h5>
                    <p>
                      <v-progress-linear
                        class="mt-3"
                        color="#000000"
                        v-show="feedbackLoader"
                        :indeterminate="true"
                      ></v-progress-linear>
                    </p>
                    <p>
                      <v-textarea
                        label="Type a feedback to the seller of this product."
                        outlined
                        dense
                        v-model="feedData.description"
                      ></v-textarea>
                      <v-rating
                        v-model="feedData.rating"
                        color="yellow darken-3"
                        background-color="grey darken-1"
                        empty-icon="$ratingFull"
                        half-increments
                        hover
                        Small
                      ></v-rating>
                      <span class="black--text text-caption mr-2">
                        ({{ feedData.rating }})
                      </span>
                    </p>
                    <v-btn
                      outlined
                      color="#FA9600"
                      block
                      @click="sendFeedback(product.productId)"
                      >Send Feedback</v-btn
                    >
                  </v-col>
                </v-layout>

                <v-layout wrap>
                  <v-col cols="12">
                    <v-row
                      v-for="(feedback, index) in productFeedbacks"
                      :key="index"
                    >
                      <v-col cols="2">
                        <v-avatar size="40">
                          <img
                            v-if="feedback.User.profilePicture == null"
                            src="https://cdn.vuetifyjs.com/images/john.jpg"
                            alt="Profile Picture"
                          />

                          <img
                            v-if="feedback.User.profilePicture !== null"
                            :src="feedback.User.profilePicture"
                            alt="Profile Picture"
                          />
                        </v-avatar>
                      </v-col>
                      <v-col cols="10">
                        <p class="fontStyle">
                          <span style="color:red;">
                            {{ feedback.User.firstName }}
                            {{ feedback.User.lastName }} </span
                          ><br />
                          <span>{{ feedback.description }}</span>
                          <br />
                          <v-rating
                            v-model="feedback.rating"
                            color="yellow darken-3"
                            half-increments
                            Small
                          ></v-rating>
                        </p>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>

            <v-layout class="mb-5">
              <v-col cols="10" offset="1" class="sideBg">
                <v-layout>
                  <v-col cols="12">
                    <h5 align="center">Safety Tips</h5>
                    <ul>
                      <li>
                        Don't Send out any payment with out seeing the product.
                      </li>
                      <li>Meet with the seller at a safe place</li>
                      <li>
                        Check all the docs and only pay if you're satified
                      </li>
                    </ul>
                  </v-col>
                </v-layout>
              </v-col>
            </v-layout>

            <v-layout class="mb-10" v-if="isAuth">
              <v-col cols="10" offset="1" class="sideBg" v-if="product.User.userId !== this.userId">
                <p style="color:red;" v-if="swapSuccess">
                  <v-icon size="30" color="red">mdi-alert-box</v-icon>Swap deal
                  posted. The seller will get back to you if he/she is
                  interested in your deal.
                </p>
                <v-dialog
                  v-model="dialogSwap"
                  fullscreen
                  hide-overlay
                  transition="dialog-bottom-transition"
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-btn color="#FA9600" block dark v-bind="attrs" v-on="on">
                      <v-icon>mdi-swap-horizontal-variant</v-icon> Swap Deal
                    </v-btn>
                  </template>
                  <v-card>
                    <v-toolbar dark color="#FA9600">
                      <v-btn icon dark @click="dialogSwap = false">
                        <v-icon>mdi-close</v-icon>
                      </v-btn>
                      <v-toolbar-title>Swap Deal</v-toolbar-title>
                      <v-spacer></v-spacer>
                      <v-toolbar-items>
                        <v-btn dark text @click="dialogSwap = false">
                          Close
                        </v-btn>
                      </v-toolbar-items>
                    </v-toolbar>

                    <v-layout wrap>
                      <v-col cols="12">
                        <v-layout class="mt-2">
                          <v-progress-linear
                            color="#000000"
                            v-show="swaploader"
                            :indeterminate="true"
                          ></v-progress-linear>
                        </v-layout>

                        <v-layout wrap>
                          <v-col cols="12" md="10" offset-md="1" align="left">
                            <p>
                              <span class="text-h5"><b>Add Swap Photo</b></span>
                              <br />
                              Add images of product to swap.
                            </p>
                            <v-layout>
                              <v-col cols="12" align="center" justify="center">
                                <v-icon
                                  size="100"
                                  @click="onPickAvatar"
                                  color="#FA9600"
                                >
                                  mdi-camera
                                </v-icon>
                                <input
                                  type="file"
                                  style="display:none;"
                                  ref="fileInput"
                                  multiple
                                  accept="image/*"
                                  @change="avatarPicked"
                                />
                                <v-progress-linear
                                  class="mt-3"
                                  color="#7CBF46"
                                  v-show="imageLoader"
                                  :indeterminate="true"
                                ></v-progress-linear>
                              </v-col>
                            </v-layout>
                            <v-layout>
                              <v-col cols="12" v-show="preview">
                                <v-layout wrap>
                                  <v-col
                                    v-for="(image, key) in images"
                                    :key="key"
                                    cols="12"
                                    md="4"
                                  >
                                    <v-btn
                                      fab
                                      small
                                      color="#000000"
                                      dark
                                      @click="deletePreview(image)"
                                      ><v-icon>mdi-delete-empty</v-icon></v-btn
                                    >
                                    <v-img
                                      class="centerImg"
                                      contain
                                      :ref="'image'"
                                      height="150"
                                      align="center"
                                    >
                                    </v-img>
                                  </v-col>
                                </v-layout>
                              </v-col>
                            </v-layout>
                          </v-col>
                        </v-layout>

                        <v-layout wrap>
                          <v-col cols="12" md="6">
                            <v-select
                              :items="categories"
                              item-text="name"
                              item-value="productCategoryId"
                              outlined
                              label="CATEGORY"
                              required
                              dense
                              @change="getSubCategory"
                            ></v-select>
                          </v-col>
                          <v-col cols="12" md="6">
                            <v-select
                              :items="subcategories"
                              item-text="name"
                              item-value="productSubCategoryId"
                              v-model="swapData.productSubCategoryId"
                              outlined
                              label="SUB CATEGORY"
                              required
                              dense
                              @change="getSubCategoryFormItems"
                            ></v-select>
                          </v-col>
                        </v-layout>

                        <v-layout wrap>
                          <v-col
                            cols="12"
                            md="6"
                            v-for="(field, index) in categoryFormData"
                            :key="index"
                          >
                            <v-text-field
                              v-if="field.type != 'select'"
                              :type="field.type"
                              :label="field.name"
                              outlined
                              dense
                              @change="(e) => changefield(field, e)"
                            >
                            </v-text-field>
                            <v-select
                              v-if="field.type == 'select'"
                              :items="field.FormValues"
                              :label="field.name"
                              item-text="value"
                              outlined
                              dense
                              @change="(e) => changefield(field, e)"
                            ></v-select>
                          </v-col>
                        </v-layout>

                        <!---  Show inner sub catergoires --->
                        <v-layout wrap>
                          <v-col
                            cols="12"
                            md="6"
                            v-for="(field, index) in subFormItems"
                            :key="index"
                          >
                            <v-text-field
                              v-if="field.type != 'select'"
                              :type="field.type"
                              :label="field.name"
                              outlined
                              dense
                              @change="(e) => changefieldInner(field, e)"
                            >
                            </v-text-field>
                            <v-select
                              v-if="field.type == 'select'"
                              :items="field.SubFormValues"
                              :label="field.name"
                              item-text="value"
                              outlined
                              dense
                              @change="(e) => changefieldInner(field, e)"
                            ></v-select>
                          </v-col>
                        </v-layout>

                         <v-layout color="#BD2121">
                                <h5 class="text-danger">
                                  {{ errorMessage }}
                                </h5>
                              </v-layout>

                        <v-layout>
                          <v-col cols="12" align="center">
                            <v-btn
                              color="#000000"
                              outlined
                              dark
                              @click="postSwap"
                            >
                              Submit
                            </v-btn>
                          </v-col>
                        </v-layout>
                      </v-col>
                    </v-layout>
                  </v-card>
                </v-dialog>
              </v-col>
            </v-layout>

            <!-- Success Dialog -->
            <v-dialog v-model="dialogSuccess" width="400" persistent>
              <v-card>
                <v-card-text>
                  <v-layout class="mt-8">
                    <v-col cols="12" align="center">
                      <v-icon size="140" color="green"
                        >mdi-checkbox-marked-circle</v-icon
                      >
                      <br />
                      <h5>
                        Your Request has been sent to the seller. The seller
                        will contact you soon.
                      </h5>
                      <br />
                      <v-btn
                        dense
                        color="#000000"
                        @click="dialogSuccess = false"
                        rounded
                        dark
                        >Close</v-btn
                      >
                    </v-col>
                  </v-layout>
                </v-card-text>
              </v-card>
            </v-dialog>
          </v-col>
        </v-row>

        <v-row class="mb-10">
          <v-col cols="12">
            <h4 class="ml-3">Similar Posts</h4>
            <v-layout wrap>
              <v-col cols="6" md="3" class="mx-auto" elevation="10"  v-for="(deal, index) in relatedProducts"
                    :key="index">
                    <v-card
                      class="ma-4"
                      height="250"
                      width="200"
                    >
                      <router-link
                        style="text-decoration:none;"
                        :to="{
                          name: 'singleProduct',
                          params: {
                            productCatName: deal.ProductSubCategory.name,
                            productId: deal.productId,
                            product: deal,
                          },
                        }"
                      >
                        <v-img
                          :src="deal.ProductImages[0].imageUrl"
                          alt="product"
                          cover
                          height="180"
                          class="productImg"
                        >
                          <template v-slot:placeholder>
                            <v-row
                              class="fill-height ma-0"
                              align="center"
                              justify="center"
                            >
                              <v-progress-circular
                                indeterminate
                                size="100"
                                color="grey darken-1"
                              ></v-progress-circular>
                            </v-row>
                          </template>
                          <v-layout>
                            <v-col cols="6" align="left">
                              <span
                                class="VIPStyle"
                                v-if="deal.User.isVIP == true"
                                >VIP</span
                              >
                            </v-col>
                            <v-col cols="6" align="right">
                              <v-img
                                :src="'img/logo.png'"
                                alt="logo"
                                width="55%"
                                height="35"
                              />
                            </v-col>
                          </v-layout>
                        </v-img>
                      </router-link>

                      <v-layout wrap class="productRow">
                        <v-col cols="12">
                          <span class="fontStyle"> {{ deal.name }} </span>
                          <br />
                          <span
                            style="color:#ED573B"
                            v-if="deal.currency !== 'NGN'"
                          >
                            {{ deal.currency
                            }}{{ Number(deal.price).toLocaleString() }}
                          </span>
                          <span
                            style="color:#ED573B"
                            v-if="deal.currency == 'NGN'"
                          >
                            ₦{{ Number(deal.price).toLocaleString() }}
                          </span>
                        </v-col>
                        <!-- <v-col cols="12" md="3" align="center">
                          <v-btn
                            small
                            outlined
                            color="#ED573B"
                            class="mt-2 mr-1"
                            v-if="isAuth"
                            v-show="deal.saved == false"
                            @click="saveItem(deal)"
                          >
                            save
                          </v-btn>
                          <v-btn
                            small
                            outlined
                            class="mt-2 mr-1"
                            v-if="isAuth"
                            v-show="deal.saved == true"
                            disabled
                          >
                            saved
                          </v-btn>
                          <v-btn
                            small
                            outlined
                            color="#ED573B"
                            class="mt-2 mr-1"
                            v-if="!isAuth"
                            @click="errorInSaving"
                          >
                            save
                          </v-btn>
                          <v-btn
                            small
                            outlined
                            color="#ED573B"
                            class="mt-2"
                            :href="'tel:' + deal.User.phoneNumber"
                          >
                            call
                          </v-btn>
                        </v-col> -->
                      </v-layout>
                    </v-card>
              </v-col>
            </v-layout>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "SingleProduct",

  data() {
    return {
      feedbackLoader: false,
      swaploader: false,
      showSubmit: false,
      dialogOffer: false,
      dialogLogin: false,
      dialogSignUp: false,
      dialogSwap: false,
      dialogSuccess: false,
      showEmailSignIn: false,
      showEmailSignUp: false,
      startChat: false,
      dropFeedback: false,
      imageLoader: false,
      preview: false,
      show3: false,
      loader: false,
      callBackLoader: false,
      errorMessage: "",
      dialogForgotPassword: false,
      forgotPasswordData: {
        email: "",
      },
      callbackData: {
        fullName: "",
        phoneNumber: "",
      },
      loginData: {
        email: "",
        password: "",
      },
      errorMessage2: "",
      rules: {
        required: (value) => !!value || "Required.",
        min: (v) => v.length >= 8 || "Min 8 characters",
      },
      isAuth: null,
      showContact: false,
      chatData: {
        message: "",
      },
      feedData: {
        description: "",
        rating: null,
      },
      regData: {
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        phoneNumber: "",
      },
      product: {
        ProductImages: [],
        User: {
          phoneNumber: "",
          firstName: "",
        },
        Chats: [],
      },
      relatedProducts: [],
      productId: null,
      checkbox: false,
      bidData: {
        amount: "",
      },
      token: "",
      swapSuccess: false,
      UserChats: [],
      bidSucessmessage: "",
      productFeedbacks: [],
      userId: "",
      callBackErrorMessage: "",
      chatloader: false,
      images: [],
      categories: [],
      subcategories: [],
      categoryFormData: [],
      subFormItems: [],
      swapData: {
        productSubCategoryId: "",
        productId: "",
        details: [],
        images: null,
      },
    };
  },

  watch: {
    $route: function() {
      if (!this.$auth.getToken()) {
        this.isAuth = false;
      } else {
        this.isAuth = true;
      }
      this.fetchProductDetails();
      this.fetchChats();
      this.fetchFeedbacks();
    },
  },

  created() {
    this.isAuth = this.$auth.isAuthenticated();
    this.token = localStorage.getItem("token");
    this.userId = localStorage.getItem("userId");
    this.fetchProductDetails();
    this.fetchChats();
    this.fetchFeedbacks();
    this.getCategories();
  },

  methods: {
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

    changefield(field, e) {
      this.categoryFormData.forEach((element) => {
        element.FormValues.forEach((index) => {
          if (index.value == e) {
            this.subFormItems = index.SubFormItems;
          }
        });
      });

      const fields = [...this.swapData.details];
      const index = fields.findIndex((element) => {
        return element.title === field.name;
      });

      if (index === -1) {
        fields.push({
          title: field.name,
          value: e,
        });
      } else {
        fields[index].title = field.name;
        fields[index].value = e;
      }
      this.swapData.details = fields;
    },

    changefieldInner(field, e) {
      const fields = [...this.swapData.details];
      const index = fields.findIndex((element) => {
        return element.title === field.name;
      });

      if (index === -1) {
        fields.push({
          title: field.name,
          value: e,
        });
      } else {
        fields[index].title = field.name;
        fields[index].value = e;
      }
      this.swapData.details = fields;
    },

    getSubCategory(evt) {
      this.$http
        .get("https://api.caj37.com/v1/product-category/" + evt, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.subcategories = response.data.data.ProductSubCategories;
        });
    },

    getSubCategoryFormItems(evt) {
      this.nextBtn = true;
      this.$http
        .get("https://api.caj37.com/v1/product-sub-category/" + evt, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.categoryFormData = response.data.data.FormItems;
        });
    },

    fetchProductDetails() {
      this.$http
        .get(
          "https://api.caj37.com/v1/product/" + this.$route.params.productId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          this.product = response.data.data;
          this.swapData.productId = this.$route.params.productId;
          this.fetchRelatedProducts(response.data.data.User.userId);
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    fetchRelatedProducts(userId) {
      this.relatedProducts = [];
      this.$http
        .get("https://api.caj37.com/v1/user-products/" + userId, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          response.data.data.forEach((element) => {
            if (element.status == "active") {
              if (element.productId !== this.$route.params.productId) {
                this.relatedProducts.push(element);
              }
            }
          });
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    requestCallBack(productId) {
      this.callBackLoader = true;
      this.callBackErrorMessage = "";

      const data = {
        productId: productId,
        name: this.callbackData.fullName,
        phone: this.callbackData.phoneNumber,
      };

      this.$http
        .post("https://api.caj37.com/v1/call-request", data)
        .then(() => {
          this.callBackLoader = false;
          this.closeDialog();
        })
        .catch((error) => {
          console.log(error.response);
          this.callBackLoader = false;
          if (error.response.data.data.length >= 1) {
            this.callBackErrorMessage = error.response.data.data.toString();
          }
        });
    },

    closeDialog() {
      this.callbackData = {
        fullName: "",
        phoneNumber: "",
      };
      this.dialogSuccess = true;
      this.callBackLoader = false;
    },

    fetchChats() {
      this.$http
        .get("https://api.caj37.com/v1/get-my-messages", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.UserChats = response.data.data;
        });
    },

    //// TODO::Remove the header auth from the Product Feedback
    fetchFeedbacks() {
      this.$http
        .get(
          "https://api.caj37.com/v1/product-feedbacks/" +
            this.$route.params.productId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          this.productFeedbacks = response.data.data;
        })
        .catch((error) => {
          console.log(error.response);
        });
    },

    saveBid(productId) {
      this.loader = true;
      this.bidSucessmessage = "";
      const data = {
        productId: productId,
        amount: this.bidData.amount,
      };

      this.$http
        .post("https://api.caj37.com/v1/bid-for-product", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.dialogOffer = false;
          this.loader = false;
          this.bidSucessmessage =
            "Your Bid was successful. The Seller will get back to you.";
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response.data.data);
        });
    },

    onPickAvatar() {
      this.$refs.fileInput.click();
    },

    deletePreview(key) {
      const index = this.images.indexOf(key);
      if (index > -1) {
        this.images.splice(key, 1); // 2nd parameter means remove one item only
      }
    },

    avatarPicked(e) {
      this.imageLoader = true;
      this.preview = true;
      this.imageLoader = false;
      const selectedFiles = e.target.files;
      for (let i = 0; i < selectedFiles.length; i++) {
        this.images.push(selectedFiles[i]);
        this.imageLoader = false;
      }

      for (let i = 0; i < this.images.length; i++) {
        let reader = new FileReader();
        reader.onload = () => {
          this.$refs.image[i].src = reader.result;
        };

        reader.readAsDataURL(this.images[i]);
      }
    },

    sendChatMessage(receiverId) {
      this.chatloader = true;
      const data = {
        productId: this.$route.params.productId,
        receiverId: receiverId,
        clientId: localStorage.getItem("userId"),
        message: this.chatData.message,
      };

      this.$http
        .post("https://api.caj37.com/v1/send-message", data, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.chatloader = false;
          this.$router.push("/messages/" + localStorage.getItem("userId"));
        })
        .catch((error) => {
          this.chatloader = false;
          console.log(error.response);
        });
    },

    sendFeedback(productId) {
      this.feedbackLoader = true;
      const data = {
        productId: productId,
        rating: this.feedData.rating,
        description: this.feedData.description,
      };

      this.$http
        .post("https://api.caj37.com/v1/create-product-feedback", data, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          this.feedbackLoader = false;
          this.dropFeedback = false;
          //this.fetchChats();
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response.data.data);
        });
    },

    toggleShowContact() {
      this.showContact = !this.showContact;
    },
    toggleEmailSignin() {
      this.showEmailSignIn = true;
    },

    openLoginModal() {
      this.dialogSignUp = false;
      this.dialogLogin = true;
    },

    openSignupModal() {
      this.dialogSignUp = true;
      this.dialogLogin = false;
    },

    toggleStartChat() {
      this.startChat = !this.startChat;
    },

    toggleDropFeedback() {
      this.dropFeedback = !this.dropFeedback;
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
        this.errorMessage =
          "You need to accept out Terms and Conditions to continue";
      } else {
        this.$http
          .post("https://api.caj37.com/v1/sign-up", data)
          .then(() => {
            this.loader = false;
            setInterval(2000, this.openLoginModal());
          })
          .catch((error) => {
            this.loader = false;
            if (error.response.data.data.length >= 1) {
              this.errorMessage = error.response.data.data.toString();
            }
          });
      }
    },

    postSwap() {
      this.swaploader = true;
      this.errorMessage = "";

      this.swapData.images = this.images;

      const formdata = new FormData();

      for (var i = 0; i < this.images.length; i++) {
        formdata.append("images[]", this.images[i]);
      }

      for (var x = 0; x < this.swapData.details.length; x++) {
        formdata.append("details[]", JSON.stringify(this.swapData.details[x]));
      }

      formdata.append("productId", this.swapData.productId);

      ////// Create swap deal
      this.$http
        .post("https://api.caj37.com/v1/swap-product", formdata, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.swapSuccess = true;
          this.swaploader = false;
          this.dialogSwap = false;
        })
        .catch((error) => {
          this.swaploader = false;
          if (error.response.data.data.length >= 1) {
            this.errorMessage = error.response.data.data.toString();
          }
        });
    },
  },
};
</script>
<style scoped>
.rowBg {
  background-color: #f6f6f6;
}

.sideBg {
  background-color: #ffffff;
  border-radius: 5px;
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
  font-size: 13px;
}
</style>
