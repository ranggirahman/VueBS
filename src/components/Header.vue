<template>
  <div class="navbar-expand-md fixed-top navbar-light bg-white justify-content-between shadow-sm py-0">
    <div class="container justify-content-between d-flex user-disabled my-auto">
      <div class="d-flex my-auto">
        <div>
          <span class="material-icons text-muted opacity-50 me-2" style="font-size: 28px">menu</span>
        </div>
        <a href="/" class="bg-transparent text-white my-auto"><img style="max-height: 28px;" src="../assets/img/logo-wide.png"></a>
      </div>

      <div class="my-auto">
        <div class="input-group border rounded" style="width: 300px;">
          <span class="input-group-text bg-white border-0 material-icons text-muted opacity-50">search</span>
          <input type="text" class="form-control border-0" placeholder="Search">
        </div>
      </div>
            
      <div class="btn-group gap-1">
        <button class="btn btn-white btn-header rounded d-flex my-auto p-2">
          <span class="material-icons text-muted opacity-50" style="font-size: 28px">widgets</span>
        </button>
        <button class="btn btn-white btn-header rounded d-flex my-auto p-2">
          <span class="material-icons text-muted opacity-50" style="font-size: 28px">notifications</span>
        </button>
        <div class="dropdown">
          <button id="accountDropdown" class="btn btn-white btn-header rounded dropdown-toogle d-flex my-auto p-2" data-bs-toggle="dropdown" aria-expanded="false">
            <img class="rounded-circle border" style="object-fit: cover;height: 28px;width: 28px;" src="../assets/img/profile.jpg">
          </button>
          <ul class="dropdown-menu dropdown-menu-right border-0 py-0" aria-labelledby="accountDropdown">
            <div class="card shadow-sm" style="width: 220px; border-radius: 4px 0px 4px 4px !important;">
              <div class="card-header bg-white border-0 text-muted d-flex justify-content-between px-3 pt-2 pb-0">
                <div class="cur-pointer mx-2 my-auto py-1">
                  <div class="fw-bold text-truncate" style="font-size: 14px;">Ranggi Rahman</div>
                  <div class="small" style="font-size: 11px;">Manage Account<span class="material-icons" style="font-size: 11px;">chevron_right</span></div>
                </div>
              </div>
              <div class="card-body bg-transparent d-grid gap-2 p-2">
                <div class="card">
                  <div class="card-body p-2">
                    <a href="/settings" class="d-flex text-nk">
                      <div class="my-auto me-2"><span class="material-icons" style="opacity: 0.6; font-size: 22px;">settings</span></div>
                      <div class="my-auto">
                        <div style="font-size: 14px;">Settings</div>
                      </div>
                    </a>
                  </div>
                </div>
                <div class="card">
                  <div class="card-body p-2">
                    <a href="/developer" class="d-flex text-nk">
                      <div class="my-auto me-2"><i class="material-icons" style="opacity: 0.6; font-size: 22px;">code</i></div>
                      <div class="my-auto">
                        <div style="font-size: 14px;">Developer Tools</div>
                      </div>
                    </a>
                  </div>
                </div>
                <div class="card">
                  <div class="card-body text-nk p-2">
                    <div class="cur-pointer d-flex" data-bs-toggle="modal" data-bs-target="#mHelp">
                      <div class="my-auto me-2">
                        <i class="material-icons" style="opacity: 0.6;">help</i>
                      </div>
                      <div class="my-auto">
                        <div style="font-size: 14px;">Help</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="card-footer bg-light px-2">
                <div class="card border-0">
                  <div class="card-body bg-light text-nk px-2 py-1">
                    <div class="cur-pointer d-flex" data-bs-toggle="modal" data-bs-target="#mSignOut">
                      <div class="my-auto me-2">
                        <i class="material-icons" style="opacity: 0.6; font-size: 22px;">exit_to_app</i>
                      </div>
                      <div class="my-auto">
                        <div style="font-size: 14px;">Sign Out</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
    .btn-header:focus {
        background: #F7F7F7;
        box-shadow: none;
        border: solid 1px #DFDFDF;
        border-radius: 4px 4px 0px 0px !important;
    }
</style>

