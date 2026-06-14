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
                <h5>System Categories</h5>
              </v-layout>

              <v-row>
                <v-progress-linear
                  color="#000000"
                  v-show="loader"
                  :indeterminate="true"
                ></v-progress-linear>
              </v-row>

              <v-layout wrap>
                <v-col cols="12" md="9">
                  <v-text-field
                    label="Search"
                    append-icon="mdi-magnify"
                    color="#000000"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="3">
                  <v-dialog v-model="dialogAddCat" width="500">
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn small v-bind="attrs" v-on="on">Add Category</v-btn>
                    </template>

                    <v-card>
                      <v-card-title class="text-h5 grey lighten-2">
                        Add New Category
                      </v-card-title>

                      <v-card-text>
                        <v-layout wrap>
                          <v-col cols="12">
                            <v-layout>
                              <v-text-field
                                dense
                                type="text"
                                label="Category Name"
                                v-model="categoryData.name"
                                outlined
                              >
                              </v-text-field>
                            </v-layout>

                            <v-layout>
                              <v-col cols="12">
                                <v-layout>
                                  <v-col
                                    cols="12"
                                    align="center"
                                    justify="center"
                                  >
                                    <p>Upload Category Icon</p>
                                    <v-icon size="60" @click="onPickAvatar">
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
                                <v-layout>
                                  <v-col cols="12" v-show="preview">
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
                                  @click="createCategory"
                                >
                                  create Category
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

              <v-layout wrap>
                <v-col cols="12">
                  <v-simple-table fixed-header height="500px">
                    <template v-slot:default>
                      <thead>
                        <tr>
                          <th class="text-left">
                            CATEGORY ICON
                          </th>
                          <th class="text-left">
                            CATEGORY NAME
                          </th>
                          <th class="text-left">
                            SUB-CATEGORY
                          </th>
                          <th class="text-left">
                            ACTION
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="(category, index) in categoryLists"
                          :key="index"
                        >
                          <td>
                            <v-img
                              alt="categoeyIcon"
                              :src="category.imageUrl"
                              width="60"
                              height="60"
                            >
                            </v-img>
                          </td>
                          <td>
                            {{ category.name }}
                          </td>
                          <td>
                            <v-btn small @click="viewSubCat(category)"
                              >view</v-btn
                            >
                          </td>
                          <td>
                            <v-btn small @click="openEditDialog(category)"
                              >edit</v-btn
                            >
                            <v-btn
                              small
                              @click="
                                deleteCategory(category.productCategoryId)
                              "
                              color="red"
                              dark
                              >delete</v-btn
                            >
                          </td>
                        </tr>
                        <v-dialog
                          v-model="dialogCatSublist"
                          fullscreen
                          hide-overlay
                          transition="dialog-bottom-transition"
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <v-btn @click="toggleSubStatus"
                                >Add Sub Category</v-btn
                              >
                              <v-spacer></v-spacer>
                              <v-btn icon dark @click="closeSubCatDialog">
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-row>
                                <v-progress-linear
                                  color="#000000"
                                  v-show="loader"
                                  :indeterminate="true"
                                ></v-progress-linear>
                              </v-row>
                              <v-layout wrap v-if="newSubCategory == false">
                                <v-col cols="12">
                                  <v-simple-table fixed-header height="500px">
                                    <template v-slot:default>
                                      <thead>
                                        <tr>
                                          <th class="text-left">
                                            Sub Category Name
                                          </th>
                                          <th class="text-left">
                                            Action
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        <tr
                                          v-for="(subcategory,
                                          index) in categorySubLists"
                                          :key="index"
                                        >
                                          <td>
                                            {{ subcategory.name }}
                                          </td>
                                          <td>
                                            <v-layout wrap>
                                              <v-col cols="12" md="3">
                                                <v-btn
                                                  small
                                                  @click="
                                                    openEditSubCatDialog(
                                                      subcategory
                                                    )
                                                  "
                                                  >edit</v-btn
                                                >
                                              </v-col>
                                              <v-col cols="12" md="3">
                                                <v-btn
                                                  small
                                                  @click="
                                                    openFormFieldDialog(
                                                      subcategory
                                                    )
                                                  "
                                                  >Add Form Fields</v-btn
                                                >
                                              </v-col>
                                              <v-col cols="12" md="3">
                                                <v-btn
                                                  small
                                                  color="red"
                                                  dark
                                                  @click="
                                                    deleteSubCategory(
                                                      subcategory
                                                    )
                                                  "
                                                  >Delete</v-btn
                                                >
                                              </v-col>
                                            </v-layout>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </template>
                                  </v-simple-table>
                                </v-col>
                              </v-layout>

                              <v-layout wrap v-if="newSubCategory" class="mt-5">
                                <v-col cols="12" md="6" offset-md="3">
                                  <v-layout>
                                    <v-text-field
                                      dense
                                      type="text"
                                      label="Sub Category Name"
                                      v-model="subCategoryData.name"
                                      outlined
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="createSubCategory"
                                      >
                                        create Sub Category
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog v-model="dialogFormField" width="500">
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <v-btn @click="toggleFormFieldStatus"
                                >Add Form Fields</v-btn
                              >
                              <v-spacer></v-spacer>
                              <v-btn icon dark @click="dialogFormField = false">
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap v-if="availableFormField == false">
                                <v-col cols="12">
                                  <v-simple-table fixed-header height="500px">
                                    <template v-slot:default>
                                      <thead>
                                        <tr>
                                          <th class="text-left">
                                            Field Name
                                          </th>
                                          <th class="text-left">
                                            Field Type/Value
                                          </th>
                                          <th class="text-left">
                                            Action
                                          </th>
                                        </tr>
                                        <tr
                                          v-for="field in categoryFormFields"
                                          :key="field.formItemId"
                                        >
                                          <td>{{ field.name }}</td>
                                          <td>
                                            {{ field.type }}
                                            <br />
                                            <p v-if="field.value != []">
                                              <span></span>
                                            </p>
                                          </td>
                                          <td>
                                            <v-btn
                                              small
                                              color="black"
                                              dark
                                              @click="editFormItemDailog(field)"
                                              >edit</v-btn
                                            >

                                            <v-btn
                                              fab
                                              small
                                              color="red"
                                              class="ml-2"
                                              @click="
                                                deleteFormItemDailog(field)
                                              "
                                              ><v-icon
                                                >mdi-delete-empty-outline</v-icon
                                              ></v-btn
                                            >
                                          </td>
                                        </tr>
                                      </thead>
                                      <tbody></tbody>
                                    </template>
                                  </v-simple-table>
                                </v-col>
                              </v-layout>

                              <v-layout wrap v-if="availableFormField">
                                <v-col cols="12">
                                  <v-layout>
                                    <v-text-field
                                      dense
                                      type="text"
                                      label="Field Name"
                                      outlined
                                      v-model="categoryFormFieldData.name"
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-select
                                      :items="[
                                        'text',
                                        'number',
                                        'email',
                                        'date',
                                        'select',
                                      ]"
                                      dense
                                      label="Field Type"
                                      outlined
                                      v-model="categoryFormFieldData.type"
                                      @change="checkFieldType"
                                    ></v-select>
                                  </v-layout>

                                  <v-layout wrap v-if="showSelectOptions">
                                    <v-col cols="12">
                                      <p>
                                        Add values to be displayed on the option
                                        list.
                                      </p>
                                      <v-layout wrap>
                                        <v-col cols="8">
                                          <v-text-field
                                            outlined
                                            v-model="selectvalue"
                                            dense
                                          ></v-text-field>
                                        </v-col>
                                        <v-col cols="4">
                                          <v-btn
                                            fab
                                            color="#000000"
                                            dark
                                            small
                                            @click="pushSelectOption"
                                            ><v-icon
                                              >mdi-plus-circle</v-icon
                                            ></v-btn
                                          >
                                        </v-col>
                                      </v-layout>
                                    </v-col>
                                  </v-layout>

                                  <v-layout v-if="values.length >= 1">
                                    <!-- <v-select
                                      :items="values"
                                      dense
                                      :label="categoryFormFieldData.name"
                                      outlined
                                    ></v-select> -->
                                    <v-simple-table>
                                      <template v-slot:default>
                                        <tbody>
                                          <tr
                                            v-for="item in values"
                                            :key="item"
                                          >
                                            <td>{{ item }}</td>
                                            <td>
                                              <v-btn
                                                icon
                                                dark
                                                v-if="
                                                  categoryFormFieldData.type ==
                                                    'select'
                                                "
                                                color="red"
                                                @click="
                                                  removeValueFormItem(item)
                                                "
                                              >
                                                <v-icon>mdi-close</v-icon>
                                              </v-btn>
                                            </td>
                                          </tr>
                                        </tbody>
                                      </template>
                                    </v-simple-table>
                                  </v-layout>

                                  <v-layout class="mt-2">
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        small
                                        color="#000000"
                                        dark
                                        class="mr-4"
                                        @click="closeFormField"
                                        >back</v-btn
                                      >

                                      <v-btn
                                        class="buttonStyle"
                                        @click="createFormField"
                                      >
                                        Add form field
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog
                          v-model="dialogEditCategory"
                          width="500"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Edit Category</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="dialogEditCategory = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12">
                                  <v-layout>
                                    <v-text-field
                                      dense
                                      type="text"
                                      label="Category Name"
                                      v-model="updateCategoryData.name"
                                      outlined
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12">
                                      <v-layout>
                                        <v-col
                                          cols="12"
                                          align="center"
                                          justify="center"
                                        >
                                          <p>Upload New Category Icon</p>
                                          <v-icon size="60" @click="onPickAvatar2">
                                            mdi-camera
                                          </v-icon>
                                          <input
                                            type="file"
                                            style="display:none;"
                                            ref="fileInput2"
                                            accept="image/*"
                                            @change="avatarPicked2"
                                          />
                                        </v-col>
                                      </v-layout>
                                      <v-layout>
                                        <v-col cols="12" v-show="preview">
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
                                        @click="editCategory"
                                      >
                                        Edit Category
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <v-dialog
                          v-model="dialogEditSubCategory"
                          width="500"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Edit Sub Category</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="dialogEditSubCategory = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12">
                                  <v-layout>
                                    <v-text-field
                                      dense
                                      type="text"
                                      label="Sub Category Name"
                                      v-model="updateSubCategoryData.name"
                                      outlined
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="editSubCategory"
                                      >
                                        Edit Category
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <!--- Delete Form Field Dialog ---->
                        <v-dialog
                          v-model="dialogFormItemDelete"
                          width="400"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Delete Form Item</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="dialogFormItemDelete = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  <p>
                                    Are you sure you want to delete the form
                                    item {{ formItem.name }}
                                  </p>
                                  <v-layout wrap>
                                    <v-col cols="6">
                                      <v-btn
                                        dense
                                        rounded
                                        color="#FA9600"
                                        dark
                                        @click="
                                          deleteFormItem(formItem.formItemId)
                                        "
                                        >Yes</v-btn
                                      >
                                      <v-btn
                                        dense
                                        color="#000000"
                                        dark
                                        rounded
                                        @click="dialogFormItemDelete = false"
                                        >No</v-btn
                                      >
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <!--- Edit Form Field Dialog ---->
                        <v-dialog
                          v-model="dialogFormItemEdit"
                          width="400"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Edit Form Item</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="dialogFormItemEdit = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  <v-layout>
                                    <v-text-field
                                      dense
                                      type="text"
                                      label="Field Name"
                                      outlined
                                      v-model="formItem.name"
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-select
                                      :items="[
                                        'text',
                                        'number',
                                        'email',
                                        'date',
                                        'select',
                                      ]"
                                      dense
                                      label="Field Type"
                                      outlined
                                      v-model="formItem.type"
                                      @change="checkFieldType"
                                    ></v-select>
                                  </v-layout>

                                  <v-layout
                                    wrap
                                    v-if="formItem.type == 'select'"
                                  >
                                    <v-col cols="12">
                                      <p>
                                        Add values to be displayed on the option
                                        list.
                                      </p>
                                      <v-layout wrap>
                                        <v-col cols="8">
                                          <v-text-field
                                            outlined
                                            v-model="selectvalue"
                                            dense
                                          ></v-text-field>
                                        </v-col>
                                        <v-col cols="4">
                                          <v-btn
                                            fab
                                            color="#000000"
                                            dark
                                            small
                                            @click="pushSelectOption"
                                            ><v-icon
                                              >mdi-plus-circle</v-icon
                                            ></v-btn
                                          >
                                        </v-col>
                                      </v-layout>
                                    </v-col>
                                  </v-layout>

                                  <v-layout
                                    v-if="formItem.FormValues.length >= 1"
                                  >
                                    <v-simple-table>
                                      <template v-slot:default>
                                        <tbody>
                                          <tr
                                            v-for="item in values"
                                            :key="item"
                                          >
                                            <td>{{ item }}</td>
                                            <td>
                                              <v-layout wrap>
                                                <v-col cols="12">
                                                  <v-layout wrap>
                                                    <v-btn
                                                      dark
                                                      color="black"
                                                      small
                                                      @click="
                                                        openDialogInnerSubCat(
                                                          item
                                                        )
                                                      "
                                                    >
                                                      Add Form Item
                                                    </v-btn>
                                                  </v-layout>
                                                </v-col>
                                              </v-layout>
                                            </td>
                                            <td>
                                              <v-btn
                                                icon
                                                dark
                                                color="red"
                                                @click="
                                                  removeValueFormItem(item)
                                                "
                                              >
                                                <v-icon>mdi-close</v-icon>
                                              </v-btn>
                                            </td>
                                          </tr>
                                        </tbody>
                                      </template>
                                    </v-simple-table>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="updateFormField"
                                      >
                                        Update form field
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <!--- Edit Form Field Dialog ---->
                        <v-dialog
                          v-model="dialogInnerFormItemEdit"
                          width="400"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Edit Inner Form Item</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="dialogInnerFormItemEdit = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  
                                  <v-layout wrap>
                                    <v-text-field
                                      type="text"
                                      label="Field Name"
                                      outlined
                                      v-model="innerFormItemEdit.name"
                                      dense
                                    ></v-text-field>
                                  </v-layout>

                                  <v-layout wrap>
                                    <v-select
                                      :items="[
                                        'text',
                                        'number',
                                        'email',
                                        'date',
                                        'select',
                                      ]"
                                      dense
                                      label="Field Type"
                                      outlined
                                      v-model="innerFormItemEdit.type"
                                      @change="checkFieldTypeInner"
                                    ></v-select>
                                  </v-layout>

                                  <v-layout
                                    wrap
                                    v-if="innerFormItemEdit.type == 'select'"
                                  >
                                    <v-col cols="12">
                                      <p>
                                        Add values to be displayed on the option
                                        list.
                                      </p>
                                      <v-layout wrap>
                                        <v-col cols="8">
                                          <v-text-field
                                            outlined
                                            v-model="selectvalue2"
                                            dense
                                          ></v-text-field>
                                        </v-col>
                                        <v-col cols="4">
                                          <v-btn
                                            fab
                                            color="#000000"
                                            dark
                                            small
                                            @click="pushSelectOption3"
                                            ><v-icon
                                              >mdi-plus-circle</v-icon
                                            ></v-btn
                                          >
                                        </v-col>
                                      </v-layout>
                                    </v-col>
                                  </v-layout>

                                  <v-layout
                                    v-if="
                                      innerFormItemEdit.SubFormValues.length >=
                                        1
                                    "
                                  >
                                    <v-simple-table>
                                      <template v-slot:default>
                                        <tbody>
                                          <tr
                                            v-for="item in valuesInner"
                                            :key="item"
                                          >
                                            <td>{{ item }}</td>
                                            <td>
                                              <v-btn
                                                icon
                                                dark
                                                color="red"
                                                @click="
                                                  removeInnerValueFormItem(item)
                                                "
                                              >
                                                <v-icon>mdi-close</v-icon>
                                              </v-btn>
                                            </td>
                                          </tr>
                                        </tbody>
                                      </template>
                                    </v-simple-table>
                                  </v-layout>

                                  <v-layout wrap>
                                    <v-col cols="12">
                                      <v-progress-linear
                                        color="#000000"
                                        v-show="loaderEdit"
                                        :indeterminate="true"
                                      ></v-progress-linear>
                                    </v-col>
                                  </v-layout>


                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="updateSubFormItem"
                                      >
                                        Update
                                      </v-btn>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <!--- Inner Form Categories Dialog ---->
                        <v-dialog
                          v-model="dialogInnerSubCategory"
                          width="600"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>{{ innerFormItem.value }}</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="dialogInnerSubCategory = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12" align="center">
                                  <v-layout>
                                    <v-text-field
                                      dense
                                      type="text"
                                      label="Field Name"
                                      outlined
                                      v-model="innerSubCategoryData.name"
                                    >
                                    </v-text-field>
                                  </v-layout>

                                  <v-layout>
                                    <v-select
                                      :items="[
                                        'text',
                                        'number',
                                        'email',
                                        'date',
                                        'select',
                                      ]"
                                      dense
                                      label="Field Type"
                                      outlined
                                      v-model="innerSubCategoryData.type"
                                      @change="checkFieldTypeInner"
                                    ></v-select>
                                  </v-layout>

                                  <v-layout
                                    wrap
                                    v-if="innerSubCategoryData.type == 'select'"
                                  >
                                    <v-col cols="12">
                                      <p>
                                        Add values to be displayed on the option
                                        list.
                                      </p>
                                      <v-layout wrap>
                                        <v-col cols="8">
                                          <v-text-field
                                            outlined
                                            v-model="selectvalue2"
                                            dense
                                          ></v-text-field>
                                        </v-col>
                                        <v-col cols="4">
                                          <v-btn
                                            fab
                                            color="#000000"
                                            dark
                                            small
                                            @click="pushSelectOption2"
                                            ><v-icon
                                              >mdi-plus-circle</v-icon
                                            ></v-btn
                                          >
                                        </v-col>
                                      </v-layout>
                                    </v-col>
                                  </v-layout>

                                  <v-layout
                                    v-if="
                                      innerSubCategoryData.values.length >= 1
                                    "
                                  >
                                    <v-simple-table>
                                      <template v-slot:default>
                                        <tbody>
                                          <tr
                                            v-for="item in innerSubCategoryData.values"
                                            :key="item"
                                          >
                                            <td>{{ item }}</td>
                                            <td>
                                              <v-btn
                                                icon
                                                dark
                                                color="red"
                                                @click="
                                                  removeValueFormItem(item)
                                                "
                                              >
                                                <v-icon>mdi-close</v-icon>
                                              </v-btn>
                                            </td>
                                          </tr>
                                        </tbody>
                                      </template>
                                    </v-simple-table>
                                  </v-layout>

                                  <v-layout>
                                    <v-col cols="12" align="center">
                                      <v-btn
                                        class="buttonStyle"
                                        @click="updateInnerFormField"
                                      >
                                        Add {{ innerSubCategoryData.name }} to
                                        {{ innerFormItem.value }}
                                      </v-btn>
                                    </v-col>
                                  </v-layout>

                                  <v-layout wrap>
                                    <v-col cols="12">
                                      <v-simple-table>
                                        <template v-slot:default>
                                          <thead>
                                            <tr>
                                              <th class="text-left">
                                                Title
                                              </th>
                                              <th class="text-left">
                                                Items
                                              </th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            <tr
                                              v-for="item in subFormItems"
                                              :key="item.subFormItemId"
                                            >
                                              <td>
                                                {{ item.name }}
                                              </td>
                                              <td>
                                                <span
                                                  v-for="infodata in item.SubFormValues"
                                                  :key="infodata.subFormValueId"
                                                >
                                                  {{ infodata.value }},</span
                                                >
                                              </td>
                                              <td>
                                                <v-btn
                                                  color="#000000"
                                                  dark
                                                  small
                                                  @click="
                                                    editInnerFormItemDailog(
                                                      item
                                                    )
                                                  "
                                                  >edit</v-btn
                                                >
                                              </td>
                                              <td>
                                                <v-btn color="red" dark small @click="
                                                    deleteInnerFormItemDailog(
                                                      item
                                                    )
                                                  "
                                                  >delete</v-btn
                                                >
                                              </td>
                                            </tr>
                                          </tbody>
                                        </template>
                                      </v-simple-table>
                                    </v-col>
                                  </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>

                        <!--- Inner Form Item Delete Dialog ---->
                        <v-dialog
                          v-model="dialogInnerFormItemDelete"
                          width="600"
                          persistent
                        >
                          <v-card>
                            <v-card-title class="text-h5 grey lighten-2">
                              <span>Delete form Item</span>
                              <v-spacer></v-spacer>
                              <v-btn
                                icon
                                dark
                                @click="dialogInnerFormItemDelete = false"
                              >
                                <v-icon>mdi-close</v-icon>
                              </v-btn>
                            </v-card-title>

                            <v-card-text>
                              <v-layout wrap>
                                <v-col cols="12" align="center">

                                  <v-row>
                                    <v-progress-linear
                                      color="#000000"
                                      v-show="loaderDelete"
                                      :indeterminate="true"
                                    ></v-progress-linear>
                                  </v-row>

                                    <v-layout wrap>
                                      <v-col cols="12" align="center">
                                        <p>
                                          Are you sure you want to delete inner form item
                                        </p>
                                        <v-layout wrap>
                                          <v-col cols="12">
                                            <v-btn
                                              dense
                                              rounded
                                              color="red"
                                              dark
                                              @click="deleteInnerFormItem"
                                              >Yes</v-btn
                                            >
                                            <v-btn
                                              dense
                                              color="#000000"
                                              dark
                                              rounded
                                              @click="dialogInnerFormItemDelete = false"
                                              >No</v-btn
                                            >
                                          </v-col>
                                        </v-layout>
                                      </v-col>
                                    </v-layout>
                                </v-col>
                              </v-layout>
                            </v-card-text>
                          </v-card>
                        </v-dialog>
                      </tbody>
                    </template>
                  </v-simple-table>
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
  name: "AdminCategories",
  components: {
    AdminMenu,
  },
  data() {
    return {
      dialogCatSublist: false,
      dialogFormField: false,
      dialogAddCat: false,
      dialogEditCategory: false,
      dialogInnerFormItemEdit: false,
      dialogInnerFormItemDelete: false,
      dialogEditSubCategory: false,
      dialogFormItemDelete: false,
      dialogInnerSubCategory: false,
      dialogFormItemEdit: false,
      newSubCategory: false,
      availableFormField: false,
      loader: false,
      loaderEdit: false,
      loaderDelete: false,
      showSelectOptions: false,
      showSelectOptions2: false,
      categoryLists: [],
      categorySubLists: [],
      categoryFormFields: [],
      productSubCategoryId: "",
      categoryData: {
        name: "",
      },
      updateCategoryData: {
        productCategoryId: "",
        name: "",
      },
      updateSubCategoryData: {
        productSubCategoryId: "",
        name: "",
      },
      subCategoryData: {
        productCategoryId: "",
        name: "",
      },
      categoryFormFieldData: {
        productSubCategoryId: "",
        name: "",
        type: "",
        values: [],
      },
      userId: "",
      token: "",
      formItem: {
        FormValues: [],
        name: "",
        type: "",
        formItemId: "",
      },
      innerFormItem: {
        FormValues: [],
        name: "",
        type: "",
        formItemId: "",
        value: "",
      },
      innerFormItemEdit: {
        FormValues: {},
        SubFormValues: [],
        name: "",
        type: "",
        subFormItemId: "",
      },
      selectvalue: "",
      selectvalue2: "",
      values: [],
      valuesInner: [],
      preview: false,
      image: null,
      innerSubCategoryData: {
        formValueId: "",
        name: "",
        type: "",
        values: [],
      },
      subFormItems: [],
      subFormValues: [],
    };
  },
  created() {
    this.setAuthenticatedUser();
    this.userId = localStorage.getItem("userId");
    this.token = localStorage.getItem("token");
    this.getCategories();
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
    getCategories() {
      this.$http
        .get("https://api.caj37.com/v1/product-categories", {
          headers: {
            auth: this.token,
          },
        })
        .then((response) => {
          this.categoryLists = response.data.data;
        });
    },

    checkFieldType(evt) {
      this.showSelectOptions = false;
      this.values = [];
      if (evt == "select") {
        this.showSelectOptions = true;
      }
    },

    checkFieldTypeInner(evt) {
      this.showSelectOptions2 = false;
      this.valuesInner = [];
      if (evt == "select") {
        this.showSelectOptions2 = true;
      }
    },

    pushSelectOption() {
      this.values.push(this.selectvalue);
      this.categoryFormFieldData.values = this.values;
      this.selectvalue = "";
    },

    pushSelectOption2() {
      this.valuesInner.push(this.selectvalue2);
      this.innerSubCategoryData.values = this.valuesInner;
      this.selectvalue2 = "";
    },

    pushSelectOption3() {
      this.valuesInner.push(this.selectvalue2);
      this.selectvalue2 = "";
    },

    viewSubCat(category) {
      this.dialogCatSublist = true;
      this.categorySubLists = category.ProductSubCategories;
      this.subCategoryData.productCategoryId = category.productCategoryId;
    },

    openFormFieldDialog(subcategory) {
      this.showSelectOptions = false;
      this.categoryFormFieldData.values = [];
      this.values = [];
      this.dialogFormField = true;
      this.categoryFormFieldData.productSubCategoryId =
        subcategory.productSubCategoryId;
      this.categoryFormFields = subcategory.FormItems;
      this.productSubCategoryId = subcategory.productSubCategoryId;
    },

    openDialogInnerSubCat(item) {
      this.formItem.FormValues.forEach((element) => {
        if (element.value == item) {
          this.innerFormItem = element;
          this.innerSubCategoryData.formValueId = element.formValueId;
          this.subFormItems = element.SubFormItems;
          this.subFormItems.forEach((element2) => {
            this.subFormValues = element2.SubFormValues;
          });
        }
      });

      this.dialogInnerSubCategory = true;
    },

    closeFormField() {
      this.availableFormField = false;
      this.dialogFormField = true;
    },

    openEditDialog(category) {
      this.dialogEditCategory = true;
      this.updateCategoryData = category;
    },

    openEditSubCatDialog(subcategory) {
      this.dialogEditSubCategory = true;
      this.updateSubCategoryData = subcategory;
    },

    toggleSubStatus() {
      this.newSubCategory = !this.newSubCategory;
    },

    toggleFormFieldStatus() {
      this.availableFormField = true;
    },

    deleteCategory(productCategoryId) {
      this.loader = true;
      this.$http
        .delete(
          "https://api.caj37.com/v1/product-category/" + productCategoryId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then(() => {
          this.loader = false;
          this.getCategories();
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    

    onPickAvatar() {
      this.$refs.fileInput.click();
    },

    avatarPicked(e) {
      this.preview = true;
      const selectedFiles = e.target.files[0];

      this.image = selectedFiles;

      let reader = new FileReader();
      reader.onload = () => {
        this.$refs.image.src = reader.result;
      };

      reader.readAsDataURL(this.image);
    },


    onPickAvatar2() {
      this.$refs.fileInput2.click();
    },

    avatarPicked2(e) {
      this.preview = true;
      const selectedFiles = e.target.files[0];

      this.image = selectedFiles;

      let reader = new FileReader();
      reader.onload = () => {
        this.$refs.image.src = reader.result;
      };

      reader.readAsDataURL(this.image);
    },


    createCategory() {
      this.loader = true;
      this.errorMessage = "";

      const formdata = new FormData();

      formdata.append("image", this.image);
      formdata.append("name", this.categoryData.name);

      this.$http
        .post("https://api.caj37.com/v1/product-category", formdata, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          location.reload();
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    createSubCategory() {
      this.loader = true;
      this.errorMessage = "";
      this.$http
        .post(
          "https://api.caj37.com/v1/product-sub-category",
          this.subCategoryData,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          //location.reload();
          this.loader = false;
          this.categorySubLists.push(response.data.data);
          this.newSubCategory = false;
        })
        .catch(() => {
          this.loader = false;
        });
    },

    createFormField() {
      this.loader = true;
      this.errorMessage = "";
      this.$http
        .post(
          "https://api.caj37.com/v1/form-item",
          this.categoryFormFieldData,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          const productSubCategoryId =
            response.data.data.ProductSubCategory.productSubCategoryId;

          this.$http
            .get(
              "https://api.caj37.com/v1/product-sub-category/" +
                productSubCategoryId,
              {
                headers: {
                  auth: this.token,
                },
              }
            )
            .then((response) => {
              this.loader = false;
              this.categoryFormFields = response.data.data.FormItems;
              this.availableFormField = false;
              this.categoryFormFieldData = {
                productSubCategoryId: productSubCategoryId,
                name: "",
                type: "",
                values: [],
              };
            });
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    editCategory() {
      this.loader = true;

      const formdata = new FormData();
     
      formdata.append("image", this.image);
      formdata.append("name", this.updateCategoryData.name);


      this.$http
        .post(
          "https://api.caj37.com/v1/update/product-category/" +
            this.updateCategoryData.productCategoryId,
          formdata,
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
          console.log(error.response)
          this.loader = false;
        });
    },

    editSubCategory() {
      this.loader = true;
      const data = {
        name: this.updateSubCategoryData.name,
      };

      this.$http
        .post(
          "https://api.caj37.com/v1/update/product-sub-category/" +
            this.updateSubCategoryData.productSubCategoryId,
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
        .catch(() => {
          this.loader = false;
        });
    },

    deleteFormItemDailog(formItem) {
      this.dialogFormItemDelete = true;
      this.formItem = formItem;
    },

    deleteSubCategory(subcategory) {
      this.loader = true;
      this.$http
        .delete(
          "https://api.caj37.com/v1/product-sub-category/" +
            subcategory.productSubCategoryId,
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
          this.loader = false;
          console.log(error.response);
        });
    },

    editFormItemDailog(formItem) {
      this.values = [];
      formItem.FormValues.forEach((element) => {
        this.values.push(element.value);
      });
      this.dialogFormItemEdit = true;
      this.formItem = formItem;
    },

    editInnerFormItemDailog(infodata) {
      this.innerFormItemEdit = infodata;
      this.dialogInnerFormItemEdit = true;
      infodata.SubFormValues.forEach((element) => {
        this.valuesInner.push(element.value);
      });
      // this.dialogFormItemEdit = true;
      // this.formItem = formItem;
    },

    deleteInnerFormItemDailog(infodata) {
      this.innerFormItemEdit = infodata;
      this.dialogInnerFormItemDelete = true;
    },

    deleteInnerFormItem() {
      this.loaderDelete = true;
      this.$http
        .delete(
          "https://api.caj37.com/v1/sub-form-item/" +
            this.innerFormItemEdit.subFormItemId,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then(() => {
          location.reload();
        })
        .catch(() => {
          this.loaderDelete = false;
        });
    },

    removeValueFormItem(item) {
      const index = this.values.indexOf(item);
      if (index > -1) {
        this.values.splice(index, 1); // 2nd parameter means remove one item only
      }
    },

    removeInnerValueFormItem(item) {
      const index = this.valuesInner.indexOf(item);
      if (index > -1) {
        this.valuesInner.splice(index, 1); // 2nd parameter means remove one item only
      }
    },

    updateFormField() {
      this.loader = true;
      this.errorMessage = "";

      const data = {
        name: this.formItem.name,
        type: this.formItem.type,
        values: this.values,
      };

      this.$http
        .post(
          "https://api.caj37.com/v1/update/form-item/" +
            this.formItem.formItemId,
          data,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          this.loader = false;
          const productSubCategoryId =
            response.data.data.ProductSubCategory.productSubCategoryId;

          this.$http
            .get(
              "https://api.caj37.com/v1/product-sub-category/" +
                productSubCategoryId,
              {
                headers: {
                  auth: this.token,
                },
              }
            )
            .then((response) => {
              this.categoryFormFields = response.data.data.FormItems;
              this.availableFormField = false;
              this.dialogFormItemEdit = false;

              this.categoryFormFieldData = {
                productSubCategoryId: productSubCategoryId,
                name: "",
                type: "",
                values: [],
              };
            });
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    updateInnerFormField() {
      this.loader = true;
      this.errorMessage = "";

      this.$http
        .post(
          "https://api.caj37.com/v1/sub-form-item",
          this.innerSubCategoryData,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          this.loader = false;
          this.dialogInnerSubCategory = false;
          this.subFormItems = response.data.data;
          this.innerSubCategoryData.values = [];
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    updateSubFormItem() {
      this.loaderEdit = true;
      this.errorMessage = "";

      const data = {
        name: this.innerFormItemEdit.name,
        type: this.innerFormItemEdit.type,
        values: this.valuesInner,
      };

      this.$http
        .post(
          "https://api.caj37.com/v1/update/sub-form-item/" +
            this.innerFormItemEdit.subFormItemId,
          data,
          {
            headers: {
              auth: this.token,
            },
          }
        )
        .then((response) => {
          console.log(response);
          location.reload()
          /** 
          this.loader = false;
          this.innerFormItemEdit = response.data.data;
          this.dialogInnerFormItemEdit = false;
          this.valuesInner = [];
          response.data.data.SubFormValues.forEach((element) => {
            this.valuesInner.push(element.value);
          });
          
          */
          
        })
        .catch((error) => {
          this.loader = false;
          console.log(error.response);
        });
    },

    deleteFormItem(formItemId) {
      this.loader = true;

      this.$http
        .delete("https://api.caj37.com/v1/form-item/" + formItemId, {
          headers: {
            auth: this.token,
          },
        })
        .then(() => {
          this.$http
            .get(
              "https://api.caj37.com/v1/product-sub-category/" +
                this.productSubCategoryId,
              {
                headers: {
                  auth: this.token,
                },
              }
            )
            .then((response) => {
              this.categoryFormFields = response.data.data.FormItems;
              this.loader = false;
              this.dialogFormItemDelete = false;
            });
        })
        .catch(() => {
          this.loader = false;
        });
    },

    closeSubCatDialog() {
      this.dialogCatSublist = false;
      this.newSubCategory = false;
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

.buttonStyle {
  width: auto;
  height: auto;
  background: linear-gradient(192.88deg, #111212 43.53%, #fa9600 90.69%);
  border-radius: 10px;
  color: #ffffff !important;
  font-size: 14px;
}
</style>
