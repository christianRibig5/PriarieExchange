<template>
  <v-row>
    <v-col cols="12" md="3">
      <AdminMenu></AdminMenu>
    </v-col>
    <v-col cols="12" md="9" class="adminBg">
      <v-layout wrap>
        <v-col cols="12">
          <v-layout wrap class="whiteBg">
            <v-col cols="12">
              <v-layout wrap>
                <h5>Adverts Manager</h5>
              </v-layout>

              <v-layout>
                <v-progress-linear
                  color="#000000"
                  v-show="loader"
                  :indeterminate="true"
                ></v-progress-linear>
              </v-layout>

              <v-divider></v-divider>

              <v-layout wrap>
                <v-col cols="12">
                  <v-layout wrap>
                    <v-col cols="12" md="6">
                      <v-text-field
                        label="Search"
                        append-icon="mdi-magnify"
                        color="#000000"
                      ></v-text-field>
                    </v-col>

                    <!--Add Video Advert-->
                    <v-col cols="12" md="3">
                      <v-dialog v-model="dialogVideoAdvert" width="500">
                        <template v-slot:activator="{ on, attrs }">
                          <v-btn small v-bind="attrs" v-on="on"
                            >Add Video Advert</v-btn
                          >
                        </template>

                        <v-card>
                          <v-card-title class="text-h5 grey lighten-2">
                            Add Video Advert
                          </v-card-title>

                          <v-card-text>
                            <v-layout wrap>
                              <v-col cols="12">
                                <v-layout>
                                  <v-file-input
                                    label="Select a video"
                                    show-size
                                    v-model="videoAdData.video"
                                    filled
                                    prepend-icon="mdi-video-vintage"
                                  ></v-file-input>
                                </v-layout>

                                <v-layout>
                                  <v-col cols="12" align="center">
                                    <v-btn
                                      class="buttonStyle"
                                      @click="createVideoAdvert"
                                    >
                                      create Advert
                                    </v-btn>
                                  </v-col>
                                </v-layout>
                              </v-col>
                            </v-layout>
                          </v-card-text>
                        </v-card>
                      </v-dialog>
                    </v-col>

                    <!--Add Image Advert-->
                    <v-col cols="12" md="3">
                      <v-dialog v-model="dialogImageAdvert" width="500">
                        <template v-slot:activator="{ on, attrs }">
                          <v-btn small v-bind="attrs" v-on="on"
                            >Add Image Advert</v-btn
                          >
                        </template>

                        <v-card>
                          <v-card-title class="text-h5 grey lighten-2">
                            Add Image Advert
                          </v-card-title>

                          <v-card-text>
                            <v-layout wrap>
                              <v-col cols="12">
                                <v-layout>
                                  <v-progress-linear
                                    color="#000000"
                                    v-show="loader"
                                    :indeterminate="true"
                                  ></v-progress-linear>
                                </v-layout>

                                <v-layout wrap>
                                  <v-col cols="12">
                                    <v-layout>
                                      <v-col
                                        cols="12"
                                        align="center"
                                        justify="center"
                                      >
                                        <v-icon
                                          size="100"
                                          @click="onPickAvatar"
                                        >
                                          mdi-camera
                                        </v-icon>
                                        <input
                                          type="file"
                                          style="display:none;"
                                          ref="fileInput"
                                          accept="image/*"
                                          @change="avatarPicked"
                                        />
                                      </v-col>
                                    </v-layout>
                                    <v-layout v-show="preview">
                                      <v-col cols="12">
                                        <v-layout>
                                          <v-img
                                            class="centerImg"
                                            contain
                                            :ref="'image'"
                                            height="150"
                                            align="center"
                                          >
                                          </v-img>
                                        </v-layout>
                                      </v-col>
                                    </v-layout>
                                  </v-col>
                                </v-layout>

                                <v-layout>
                                  <v-col cols="12" align="center">
                                    <v-btn
                                      class="buttonStyle"
                                      @click="createImageAdvert"
                                    >
                                      create Ad
                                    </v-btn>
                                  </v-col>
                                </v-layout>
                              </v-col>
                            </v-layout>
                          </v-card-text>
                        </v-card>
                      </v-dialog>
                    </v-col>
                  </v-layout>
                </v-col>
              </v-layout>

              <v-layout wrap>
                <v-col cols="12">
                  <h5>VIDEO ADVERTS</h5>
                  <v-layout wrap>
                    <v-col cols="12">
                      <v-simple-table fixed-header height="300px">
                        <template v-slot:default>
                          <thead>
                            <tr>
                              <th class="text-left">
                                AD Content
                              </th>
                              <th class="text-left">
                                STATUS
                              </th>
                              <th class="text-left">
                                ACTION
                              </th>
                            </tr>
                            <tr
                              v-for="videolink in videoAds"
                              :key="videolink.videoAdvertId"
                            >
                              <td>
                                <iframe
                                  class="responsive-iframeSm"
                                  width="150"
                                  height="100"
                                  :src="videolink.link"
                                  frameborder="0"
                                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                                  allowfullscreen
                                ></iframe>
                              </td>
                              <td>
                                Active Ad
                              </td>
                              <td>
                                <v-btn
                                  small
                                  color="#000000"
                                  dark
                                  @click="editVideoAd(videolink)"
                                  >Edit</v-btn
                                >

                                <v-btn
                                  small
                                  color="red"
                                  dark
                                  @click="deleteVideoAd(videolink)"
                                  >delete</v-btn
                                >
                              </td>
                            </tr>
                          </thead>
                        </template>
                      </v-simple-table>
                      <v-dialog v-model="dialogEditVideoAd" width="500">
                        <v-card>
                          <v-card-title class="text-h6 grey lighten-2">
                            EDIT VIDEO ADVERT
                          </v-card-title>

                          <v-card-text>
                            <v-layout wrap class="mt-5">
                              <v-col cols="12">
                                <v-layout>
                                  <v-text-field
                                    dense
                                    type="text"
                                    label="Enter Youtube video link"
                                    v-model="singleVideoAdData.link"
                                    outlined
                                  >
                                  </v-text-field>
                                </v-layout>

                                <v-layout>
                                  <v-col cols="12" align="center">
                                    <v-btn
                                      class="buttonStyle"
                                      @click="updateVideoAdvert"
                                    >
                                      Update Advert
                                    </v-btn>
                                  </v-col>
                                </v-layout>
                              </v-col>
                            </v-layout>
                          </v-card-text>
                        </v-card>
                      </v-dialog>

                      <v-dialog
                        v-model="dialogDeleteVideoAd"
                        width="400"
                        persistent
                      >
                        <v-card>
                          <v-card-title class="text-h5 grey lighten-2">
                            <span>Delete Video Advert</span>
                            <v-spacer></v-spacer>
                            <v-btn
                              icon
                              dark
                              @click="dialogDeleteVideoAd = false"
                            >
                              <v-icon>mdi-close</v-icon>
                            </v-btn>
                          </v-card-title>

                          <v-card-text>
                            <v-layout wrap>
                              <v-col cols="12" align="center">
                                <p>
                                  <iframe
                                    class="responsive-iframeSm"
                                    width="250"
                                    height="200"
                                    :src="singleVideoAdData.link"
                                    frameborder="0"
                                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                                    allowfullscreen
                                  ></iframe>
                                </p>
                                <p>
                                  Are you sure you want to delete this video
                                  Advert
                                </p>
                                <v-layout wrap>
                                  <v-col cols="12">
                                    <v-btn
                                      dense
                                      rounded
                                      color="#FA9600"
                                      dark
                                      @click="
                                        deleteVideoAdvert(
                                          singleVideoAdData.videoAdvertId
                                        )
                                      "
                                      >Yes</v-btn
                                    >
                                    <v-btn
                                      dense
                                      color="#000000"
                                      dark
                                      rounded
                                      @click="dialogDeleteVideoAd = false"
                                      >No</v-btn
                                    >
                                  </v-col>
                                </v-layout>
                              </v-col>
                            </v-layout>
                          </v-card-text>
                        </v-card>
                      </v-dialog>
                    </v-col>
                  </v-layout>
                </v-col>
              </v-layout>

              <v-layout wrap>
                <v-col cols="12">
                  <h5>IMAGE ADVERTS</h5>
                  <v-layout wrap>
                    <v-col cols="12">
                      <v-simple-table fixed-header height="500px">
                        <template v-slot:default>
                          <thead>
                            <tr>
                              <th class="text-left">
                                AD Content
                              </th>
                              <th class="text-left">
                                STATUS
                              </th>
                              <th class="text-left">
                                ACTION
                              </th>
                            </tr>
                            <tr
                              v-for="imagelink in imageAds"
                              :key="imagelink.pictureAdvertId"
                            >
                              <td>
                                <v-img
                                  :src="imagelink.imageUrl"
                                  alt="Advert Image"
                                  height="200px"
                                />
                              </td>
                              <td>
                                Active Ad
                              </td>
                              <td>
                                <v-btn
                                  small
                                  color="#000000"
                                  dark
                                  @click="editImageAd(imagelink)"
                                  >Edit</v-btn
                                >

                                <v-btn
                                  small
                                  color="red"
                                  dark
                                  @click="deleteImageAd(imagelink)"
                                  >delete</v-btn
                                >
                              </td>
                            </tr>
                          </thead>
                        </template>
                      </v-simple-table>
                      <v-dialog v-model="dialogEditImageAd" width="500">
                        <v-card>
                          <v-card-title class="text-h6 grey lighten-2">
                            EDIT IMAGE ADVERT
                          </v-card-title>

                          <v-card-text>
                            <v-layout wrap class="mt-5">
                              <v-col cols="12">
                                <v-layout>
                                  <v-progress-linear
                                    color="#000000"
                                    v-show="loader"
                                    :indeterminate="true"
                                  ></v-progress-linear>
                                </v-layout>

                                <v-layout>
                                  <v-col
                                    cols="12"
                                    align="center"
                                    justify="center"
                                  >
                                    <v-icon
                                      size="100"
                                      @click="onPickAvatarUpdate"
                                    >
                                      mdi-camera
                                    </v-icon>
                                    <input
                                      type="file"
                                      style="display:none;"
                                      ref="fileInput2"
                                      accept="image/*"
                                      @change="avatarPickedUpdate"
                                    />
                                  </v-col>
                                </v-layout>
                                <v-layout v-show="preview2">
                                  <v-col cols="12">
                                    <v-layout>
                                      <v-img
                                        class="centerImg"
                                        contain
                                        :ref="'image'"
                                        height="150"
                                        align="center"
                                      >
                                      </v-img>
                                    </v-layout>
                                  </v-col>
                                </v-layout>

                                <v-layout>
                                  <v-col cols="12" align="center">
                                    <v-btn
                                      class="buttonStyle"
                                      @click="updateImageAdvert"
                                    >
                                      Update Advert
                                    </v-btn>
                                  </v-col>
                                </v-layout>
                              </v-col>
                            </v-layout>
                          </v-card-text>
                        </v-card>
                      </v-dialog>

                      <v-dialog
                        v-model="dialogDeleteImageAd"
                        width="400"
                        persistent
                      >
                        <v-card>
                          <v-card-title class="text-h5 grey lighten-2">
                            <span>Delete Image Advert</span>
                            <v-spacer></v-spacer>
                            <v-btn
                              icon
                              dark
                              @click="dialogDeleteImageAd = false"
                            >
                              <v-icon>mdi-close</v-icon>
                            </v-btn>
                          </v-card-title>

                          <v-card-text>
                            <v-layout wrap>
                              <v-col cols="12" align="center">
                                <p></p>
                                <p>
                                  Are you sure you want to delete this image
                                  Advert
                                </p>
                                <v-layout wrap>
                                  <v-col cols="12">
                                    <v-btn
                                      dense
                                      rounded
                                      color="#FA9600"
                                      dark
                                      @click="
                                        deleteImageAdvert(
                                          singleImageAdData.pictureAdvertId
                                        )
                                      "
                                      >Yes</v-btn
                                    >
                                    <v-btn
                                      dense
                                      color="#000000"
                                      dark
                                      rounded
                                      @click="dialogDeleteImageAd = false"
                                      >No</v-btn
                                    >
                                  </v-col>
                                </v-layout>
                              </v-col>
                            </v-layout>
                          </v-card-text>
                        </v-card>
                      </v-dialog>
                    </v-col>
                  </v-layout>
                </v-col>
              </v-layout>
            </v-col>
          </v-layout>
        </v-col>
      </v-layout>
    </v-col>
  </v-row>
</template>
<script>
import AdminMenu from "../others/AdminMenu";
export default {
  name: "AdminAdverts",
  components: {
    AdminMenu,
  },
  data() {
    return {
      dialogVideoAdvert: false,
      dialogEditVideoAd: false,
      dialogDeleteVideoAd: false,

      dialogImageAdvert: false,
      dialogEditImageAd: false,
      dialogDeleteImageAd: false,

      loader: false,
      videoAds: [],
      imageAds: [],
      singleVideoAdData: {
        videoAdvertId: "",
        link: "",
      },

      singleImageAdData: {
        pictureAdvertId: "",
      },

      videoAdData: {
        video: null,
      },

      imageAdData: {
        image: null,
      },
      token: "",
      preview: false,
      preview2: false,
      image: "",
    };
  },
  created() {
    this.setAuthenticatedUser();
    this.token = localStorage.getItem("token");
    this.getVideoAds();
    this.getImageAds();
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
    createVideoAdvert() {
      this.loader = true;

      const formdata = new FormData();

      formdata.append("video", this.videoAdData.video);

      this.$http
        .post("https://api.caj37.com/v1/add-video-advert", formdata, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          location.reload();
        })
        .catch(() => {
          this.loader = false;
        });
    },

    createImageAdvert() {
      this.loader = true;

      const formdata = new FormData();
      formdata.append("image", this.image);

      this.$http
        .post("https://api.caj37.com/v1/add-picture-advert", formdata, {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          console.log(response);
          location.reload();
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    updateImageAdvert() {
      this.loader = true;

      const formdata = new FormData();
      formdata.append("image", this.image);

      this.$http
        .post(
          "https://api.caj37.com/v1/update-picture-advert/" +
            this.singleImageAdData.pictureAdvertId,
          formdata,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          console.log(response);
          location.reload();
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    getVideoAds() {
      this.$http
        .get("https://api.caj37.com/v1/video-adverts")
        .then((response) => {
          this.videoAds = response.data.data;
        });
    },

    getImageAds() {
      this.$http
        .get("https://api.caj37.com/v1/picture-adverts")
        .then((response) => {
          this.imageAds = response.data.data;
        });
    },

    editVideoAd(videodetail) {
      this.singleVideoAdData = videodetail;
      this.dialogEditVideoAd = true;
    },

    editImageAd(imagedetail) {
      console.log(imagedetail);
      this.singleImageAdData = imagedetail;
      this.dialogEditImageAd = true;
    },

    deleteVideoAd(videodetail) {
      this.singleVideoAdData = videodetail;
      this.dialogDeleteVideoAd = true;
    },

    deleteImageAd(imagedetail) {
      this.singleImageAdData = imagedetail;
      this.dialogDeleteImageAd = true;
    },

    updateVideoAdvert() {
      this.loader = true;
      const data = {
        link: this.singleVideoAdData.link,
      };

      this.$http
        .post(
          "https://api.caj37.com/v1/update-video-advert/" +
            this.singleVideoAdData.videoAdvertId,
          data,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then(() => {
          location.reload();
        })
        .catch((error) => {
          console.log(error.response);
          this.loader = false;
        });
    },

    deleteVideoAdvert() {
      this.loader = true;

      this.$http
        .delete(
          "https://api.caj37.com/v1/video-advert/" +
            this.singleVideoAdData.videoAdvertId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then(() => {
          location.reload();
        })
        .catch((error) => {
          console.log(error.response);
          this.loader = false;
        });
    },

    deleteImageAdvert() {
      this.loader = true;

      this.$http
        .delete(
          "https://api.caj37.com/v1/picture-advert/" +
            this.singleImageAdData.pictureAdvertId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then(() => {
          location.reload();
        })
        .catch((error) => {
          console.log(error.response);
          this.loader = false;
        });
    },

    onPickAvatar() {
      //this.imageLoader = true;
      this.$refs.fileInput.click();
    },

    avatarPicked(e) {
      this.preview = true;
      //this.imageLoader = false;
      const selectedFiles = e.target.files[0];

      this.image = selectedFiles;

      let reader = new FileReader();
      reader.onload = () => {
        this.$refs.image.src = reader.result;
      };

      reader.readAsDataURL(this.image);
    },

    onPickAvatarUpdate() {
      //this.imageLoader = true;
      this.$refs.fileInput2.click();
    },

    avatarPickedUpdate(e) {
      this.preview2 = true;
      //this.imageLoader = false;
      const selectedFiles = e.target.files[0];

      this.image = selectedFiles;

      let reader = new FileReader();
      reader.onload = () => {
        this.$refs.image.src = reader.result;
      };

      reader.readAsDataURL(this.image);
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
