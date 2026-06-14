export default function(Vue) {
  let authenticatedUser = {};

  Vue.auth = {
    //set token

    setToken(token) {
      localStorage.setItem("token", token);
    },

    //get token

    getToken() {
      var token = localStorage.getItem("token");

      if (!token) return null;
      else return token;
    },

    //destroy token

    destroyToken() {
      localStorage.removeItem("token");
    },

    //isAuthenticated

    isAuthenticated() {
      if (this.getToken()) return true;
      else return false;
    },

    //setAuthenticatedUser

    setAuthenticatedUser(data) {
      authenticatedUser = data;
    },

    //getAuthenticatedUser

    getAuthenticatedUser() {
      return authenticatedUser;
    },

    //getAuthenticatedUserID

    getAuthenticatedUserID() {
      return authenticatedUser.data.userId;
    },
  };

  Object.defineProperties(Vue.prototype, {
    $auth: {
      get() {
        return Vue.auth;
      },
    },
  });
}
