import Vue from "vue";
import Router from "vue-router";

Vue.use(Router);

let routes = [
  {
    path: "/",
    name: "HomePage",
    component: require("./components/HomePage.vue").default,
  },
  {
    path: "/category-list",
    name: "CategoryLists",
    component: require("./components/others/CategoryList.vue").default,
  },
  {
    path: "/system/faqs",
    name: "FAQ",
    component: require("./components/FAQ.vue").default,
  },
  {
    path: "/loan-request",
    name: "LoanRequest",
    component: require("./components/others/LoanRequest.vue").default,
  },
  {
    path: "/about-us",
    name: "AboutUs",
    component: require("./components/AboutUs.vue").default,
    // meta: { userDashboard: true },
  },
  {
    path: "/travel-and-tours",
    name: "AboutUs",
    component: require("./components/TravelTours.vue").default,
    // meta: { userDashboard: true },
  },
  {
    path: "/terms-and-conditions",
    name: "TermsAndConditions",
    component: require("./components/TermsAndConditions.vue").default,
    // meta: { userDashboard: true },
  },
  {
    path: "/privacy-policy",
    name: "PrivacyPolicy",
    component: require("./components/PrivacyPolicy.vue").default,
    // meta: { userDashboard: true },
  },

  {
    path: "/shop-products",
    name: "ShopProducts",
    component: require("./components/Stores.vue").default,
  },

  {
    path: "/email-verification/success",
    name: "EmailVerificationSuccess",
    component: require("./components/EmailVerificationSuccess.vue").default,
  },

  {
    path: "/email-verification/done",
    name: "EmailVerificationDone",
    component: require("./components/EmailVerificationDone.vue").default,
  },

  {
    path: "/reset/password-link/:userId",
    name: "pharmaPasswordReset",
    component: require("./components/others/PasswordReset.vue").default,
    meta: { hideNavigation: true, userDashboard: true },
  },

  ///////////// Admin Routes ////////////////////////
  {
    path: "/admin/0/login",
    name: "AdminLogin",
    component: require("./components/admin/AdminLogin.vue").default,
    meta: { hideNavigation: true, userDashboard: true },
  },
  {
    path: "/admin/en/0/sign-up",
    name: "AdminSignUp",
    component: require("./components/admin/AdminSignUp.vue").default,
    meta: { hideNavigation: true, userDashboard: true },
  },
  {
    path: "/admin/0/dashboard",
    name: "AdminDashboard",
    component: require("./components/admin/AdminDashboard.vue").default,
    meta: {
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
      forAdmin: true,
    },
  },
  {
    path: "/admin/all-users",
    name: "AdminUsers",
    component: require("./components/admin/AdminUsers.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },
  {
    path: "/admin/all-users/vips",
    name: "AdminVipUsers",
    component: require("./components/admin/AdminUserVIP.vue").default,
    meta: {
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
      forAdmin: true,
    },
  },
  {
    path: "/admin/all-categories",
    name: "AdminCategories",
    component: require("./components/admin/AdminCategories.vue").default,
    meta: {
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
      forAdmin: true,
    },
  },
  {
    path: "/admin/subscription-portal",
    name: "AdminSubscriptions",
    component: require("./components/admin/AdminSubscriptions.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },
  {
    path: "/admin/loan-portal",
    name: "AdminLoansPortal",
    component: require("./components/admin/AdminLoansRequest.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },
  {
    path: "/admin/active-products",
    name: "AdminProducts",
    component: require("./components/admin/AdminActiveProducts.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },
  {
    path: "/admin/reviewing-products",
    name: "AdminReviewedProducts",
    component: require("./components/admin/AdminReviewedProducts.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },
  {
    path: "/admin/declined-products",
    name: "AdminDeclinedProducts",
    component: require("./components/admin/AdminDeclinedProducts.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },
  {
    path: "/admin/closed-products",
    name: "AdminClosedProducts",
    component: require("./components/admin/AdminClosedProducts.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },
  {
    path: "/admin/all-adverts",
    name: "AdminAdverts",
    component: require("./components/admin/AdminAdverts.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },
  {
    path: "/admin/reports",
    name: "AdminReports",
    component: require("./components/admin/AdminReports.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },
  {
    path: "/admin/locations",
    name: "AdminLocations",
    component: require("./components/admin/AdminLocations.vue").default,
    meta: {
      forAdmin: true,
      hideNavigation: true,
      userDashboard: true,
      AdminNavigation: true,
    },
  },

  ////////////// Logged in user Routes//////////////
  {
    path: "/saved/items/:userId",
    name: "UserSavedItems",
    component: require("./components/user/SavedItems.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/product/bids/:userId",
    name: "UserBids",
    component: require("./components/user/ProductBids.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/call-requests/:userId",
    name: "UserCallRequest",
    component: require("./components/user/CallRequests.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/notifications/:userId",
    name: "UserNotification",
    component: require("./components/user/Notifications.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/messages/:userId",
    name: "UserMessages",
    component: require("./components/user/Messages.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/feedbacks/0/:userId",
    name: "UserFeedBacks",
    component: require("./components/user/Feedbacks.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/product/swap/:userId",
    name: "UserSwapDeals",
    component: require("./components/user/SwapDeals.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/support-tickets/:userId",
    name: "UserSupportTickets",
    component: require("./components/user/SupportTicket.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/share/:userId",
    name: "UserShare",
    component: require("./components/user/Share.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/ad-subscribe/:userId",
    name: "UserSubscription",
    component: require("./components/user/AdSubscription.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/ad-subscribe/pay/success",
    name: "UserPaymentSuccess",
    component: require("./components/user/PaymentSuccess.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/account-settings/:userId",
    name: "UserSettings",
    component: require("./components/settings/Settings.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/account-business/information/:userId",
    name: "UserBusinessInformation",
    component: require("./components/settings/BusinessInfo.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/settings/change-phonenumber/:userId",
    name: "UserSettingsChangePhoneNumber",
    component: require("./components/settings/PhoneNumberSettings.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/settings/change-email/:userId",
    name: "UserEmailSettings",
    component: require("./components/settings/EmailSettings.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/settings/chats/:userId",
    name: "UserChatSettings",
    component: require("./components/settings/ChatSettings.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/settings/feedback/:userId",
    name: "UserFeedbackSettings",
    component: require("./components/settings/FeedBackSettings.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/settings/notification/:userId",
    name: "UserNotificationSettings",
    component: require("./components/settings/NotificationSettings.vue")
      .default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/settings/change-password/:userId",
    name: "UserChangePasswordSettings",
    component: require("./components/settings/UpdatePassword.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/settings/delete-account/:userId",
    name: "UserDeleteAccountSettings",
    component: require("./components/settings/DeleteAccount.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },

  ////////////// Ads Route /////////////////////////
  {
    path: "/post/items/:userId",
    name: "UserPostItems",
    component: require("./components/user/PostAds.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },

  {
    path: "/edit/post/items/:productId",
    name: "UserEditPostItems",
    component: require("./components/user/EditPostAd.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },

  /////////////Product Routes ///////////////////////
  {
    path: "/single-product/:productCatName/:productId",
    name: "singleProduct",
    component: require("./components/products/SingleProduct.vue").default,
    props: true,
  },

  {
    path: "/category-products/:subCategoryName/:subCategoryId",
    name: "categoryProduct",
    component: require("./components/others/Categories.vue").default,
    props: true,
    meta: { categoryResult: true },
  },

  {
    path: "/category/products/:productCategoryId",
    name: "productCategory",
    component: require("./components/products/CategoryProducts.vue").default,
    props: true,
    meta: { categoryResult: true },
  },

  {
    path: "/search",
    name: "ProductSearch",
    component: require("./components/others/Search.vue").default,
    meta: { searchResult: true },
  },

  {
    path: "/product-feedback/:productId",
    name: "productFeedBack",
    component: require("./components/others/ProductFeedback").default,
    meta: { userDashboard: true, forUsers: true },
  },

  ///////////// Advert Routes ////////////////////

  {
    path: "/ads/en/:categoryName/:categoryId",
    name: "AdvertCategory",
    component: require("./components/user/SimilarAdverts.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/advert/active/:userId",
    name: "UserActiveAdverts",
    component: require("./components/user/Adverts/ActiveAds.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/advert/reviewing/:userId",
    name: "UserReviewedAdverts",
    component: require("./components/user/Adverts/ReviewingAds.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/advert/declined/:userId",
    name: "UserDeclinedAdverts",
    component: require("./components/user/Adverts/DeclinedAds.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/advert/closed/:userId",
    name: "UserClosedAdverts",
    component: require("./components/user/Adverts/ClosedAds.vue").default,
    meta: { userDashboard: true, forUsers: true },
  },
  {
    path: "/review-product/:productId",
    name: "UserReviewedProduct",
    component: require("./components/products/ReveiwedProduct.vue").default,
    props: true,
  },

  ////////////// Error Routes //////////////////////
  {
    path: "/unauthorized",
    name: "UnAuthorized",
    component: require("./components/errors/unauthorized.vue").default,
  },
];

export default new Router({
  routes,
  scrollBehavior() {
    return { x: 0, y: 0 };
  },
  //mode:'history'
});
