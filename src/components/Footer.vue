<template>
  <div
    id="mHelp"
    class="modal fade mt-5"
    data-backdrop="static"
    data-keyboard="false"
    tabindex="-1"
    aria-labelledby="mHelpLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header py-2">
          <h5
            id="mHelp"
            class="modal-title text-nk"
            style="font-size: 16px;"
          >
            <i class="material-icons opacity-50 me-2">help</i>Help
          </h5>
          <i
            class="material-icons text-muted cur-pointer my-auto"
            data-bs-dismiss="modal"
          >close</i>
        </div>
        <div class="modal-body p-2">
          <ul
            id="myTab"
            class="nav nav-tabs w-100"
            role="tablist"
          >
            <li
              class="nav-item w-50"
              role="presentation"
            >
              <button
                id="home-tab"
                class="nav-link text-start w-100 active"
                data-bs-toggle="tab"
                data-bs-target="#home"
                type="button"
                role="tab"
                aria-controls="home"
                aria-selected="true"
              >
                <div class="justify-content-between d-flex">
                  <div class="d-flex">
                    <i class="material-icons opacity-50 me-2 my-auto">insert_drive_file</i>
                    <div>
                      <div
                        class="mb-n1"
                        style="font-size: 10px;"
                      >
                        Download
                      </div>
                      <div
                        class="font-weight-light"
                        style="font-size: 14px;"
                      >
                        User Guide
                      </div>
                    </div>
                  </div>
                  <div class="my-auto">
                    <i class="material-icons opacity-50 mx-2">get_app</i>
                  </div>
                </div>
              </button>
            </li>
            <li
              class="nav-item w-50"
              role="presentation"
            >
              <button
                id="profile-tab"
                class="nav-link text-start w-100"
                data-bs-toggle="tab"
                data-bs-target="#profile"
                type="button"
                role="tab"
                aria-controls="profile"
                aria-selected="false"
              >
                <div class="justify-content-between d-flex">
                  <div class="d-flex">
                    <i class="material-icons opacity-50 me-2 my-auto">contact_support</i>
                    <div>
                      <div
                        class="mb-n1"
                        style="font-size: 10px;"
                      >
                        Need Assistance ?
                      </div>
                      <div
                        class="font-weight-light"
                        style="font-size: 14px;"
                      >
                        Report a Problem
                      </div>
                    </div>
                  </div>
                  <div class="my-auto">
                    <i class="material-icons icon-collapse mx-2" />
                  </div>
                </div>
              </button>
            </li>
          </ul>
          <div
            id="myTabContent"
            class="tab-content"
          >
            <div
              id="home"
              class="tab-pane fade show active"
              role="tabpanel"
              aria-labelledby="home-tab"
            >
              ...
            </div>
            <div
              id="profile"
              class="tab-pane fade"
              role="tabpanel"
              aria-labelledby="profile-tab"
            >
              <div class="px-3 py-2">
                <div class="form-group mb-2">
                  <label
                    class="form-label small"
                    for=""
                  >Category</label>
                  <select
                    id=""
                    class="form-control form-control-sm"
                  >
                    <option>Please Select</option>
                    <option>Data Display</option>
                    <option>Graph</option>
                    <option>Data Input</option>
                    <option>Notification</option>
                    <option>Account</option>
                  </select>
                </div>
                <div class="form-group mb-2">
                  <label
                    class="form-label small"
                    for=""
                  >Describe your problem here</label>
                  <textarea class="form-control form-control-sm" />
                </div>
                <div class="">
                  <label
                    for="formFileSm"
                    class="form-label small"
                  >Attachment</label>
                  <input
                    id="formFileSm"
                    class="form-control form-control-sm"
                    type="file"
                  >
                </div>
              </div>
              <hr class="mb-2">
              <div class="text-end px-3">
                <button
                  class="btn btn-sm btn-primary"
                  data-bs-dismiss="modal"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
    
</script>