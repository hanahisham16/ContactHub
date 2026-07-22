//  ``
var openBtn = document.getElementById("openModal");
var closeBtn = document.getElementById("closeModal");
var modal = document.getElementById("contactModal");
var photoBtn = document.getElementById("photoBtn");
var photoInput = document.getElementById("photoInput");
var previewImage = document.getElementById("previewImage");
var userIcon = document.getElementById("userIcon");
var nameInput = document.getElementById("nameInput");
var phoneInput = document.getElementById("phoneInput");
var emailInput = document.getElementById("emailInput");
var addressInput = document.getElementById("addressInput");
var groupInput = document.getElementById("groupInput");
var notesInput = document.getElementById("notesInput");
var fav = document.getElementById("fav");
var emg = document.getElementById("emg");
var contactsContainer = document.getElementById("contactsContainer");
var empty = document.getElementById("empty");
var favoriteContainer = document.getElementById("favoriteContainer");
var emergencyContainer = document.getElementById("emergencyContainer");
var favEmpty = document.getElementById("favEmpty");
var emgEmpty = document.getElementById("emgEmpty");
var totalCount = document.getElementById("totalCount");
var favoriteCount = document.getElementById("favoriteCount");
var emergencyCount = document.getElementById("emergencyCount");
var upBtn = document.getElementById("upBtn");
var addBtn = document.getElementById("addBtn");
var searchInput = document.getElementById("searchInput");
var numValidation = document.getElementById("numValidation");
var namValidation = document.getElementById("namValidation");

openBtn.addEventListener("click", function () {
  modal.style.display = "flex";
});
closeBtn.addEventListener("click", function () {
  modal.style.display = "none";
});
photoBtn.addEventListener("click", function () {
  photoInput.click();
});
photoInput.addEventListener("change", function () {
  var file = this.files[0];
  if (file) {
    previewImage.src = URL.createObjectURL(file);
    previewImage.style.display = "block";
    userIcon.style.display = "none";
  }
});

if (localStorage.getItem("contacts") == null) {
  contacts = [];
} else {
  contacts = JSON.parse(localStorage.getItem("contacts"));
  displayContacts();
  displaySideCards();
  updateCounters();
}
updateCounters();
function addContact() {
  var existingContact = isPhoneExist();
  if (!nameValidation()) {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      width: "450px",
    });

    return;
  }
  if (!phoneValidation()) {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
      width: "450px",
    });

    return;
  }
  if (isPhoneExist()) {
    Swal.fire({
      icon: "warning",
      title: "Duplicate Phone Number",
      text: `A contact with this phone number already exists:${existingContact.name}`,
      width: "450px",
    });

    return;
  }

  var reader = new FileReader();

  reader.onload = function () {
    var contact = {
      name: nameInput.value,
      phone: phoneInput.value,
      email: emailInput.value,
      address: addressInput.value,
      group: groupInput.value,
      notes: notesInput.value,
      favorite: fav.checked,
      emergency: emg.checked,
      image: reader.result,
    };
    contacts.push(contact);
    Swal.fire({
      icon: "success",
      title: "Contact Added!",
      text: "contact has been added successfully.",
      timer: 1800,
      showConfirmButton: false,
    });
    saveToLocalStorage();
    displayContacts();
    displaySideCards();
    updateCounters();
    clearInput();
  };
  if (photoInput.files[0]) {
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    reader.onload();
  }
}
function displayContacts(list = contacts) {
  if (list.length === 0) {
    empty.classList.remove("d-none");
    contactsContainer.innerHTML = "";
    return;
  } else {
    empty.classList.add("d-none");

    var box = "";

    for (var i = 0; i < list.length; i++) {
      var groupClass = "";

      switch (list[i].group) {
        case "Family":
          groupClass = "family";
          break;

        case "Friends":
          groupClass = "friends";
          break;

        case "Work":
          groupClass = "work";
          break;

        case "School":
          groupClass = "school";
          break;
      }
      box += `<div class="col-lg-6 d-flex">
               <div class="contact-card overflow-hidden">
                 <div class="card-body">
                    <div class="top-section d-flex gap-3">
                      <div class="d-flex flex-column">
                        <div class="d-flex gap-3">
                          <div
                            class="avatar-box text-white d-flex align-items-center justify-content-center position-relative"
                          >
                            ${
                              list[i].image
                                ? `<img src="${list[i].image}" class="contact-img">`
                                : list[i].name
                                    .split(" ")
                                    .slice(0, 2)
                                    .map((word) => word[0].toUpperCase())
                                    .join("")
                            }
                              
                            ${
                              list[i].favorite
                                ? `<span class="favorite-badge badge d-flex align-items-center justify-content-center text-white position-absolute rounded-circle">
                                <i class="fa-solid fa-star"></i>
                              </span>`
                                : ""
                            }
                           ${
                             list[i].emergency
                               ? `<span class="emergency-badge badge d-flex align-items-center justify-content-center text-white position-absolute rounded-circle">
                              <i class="fa-solid fa-heart-pulse"></i>
                            </span>`
                               : ""
                           }
                          </div>
                          <div class="info">
                            <h3>${list[i].name}</h3>
                            <div
                              class="info-row d-flex align-items-center gap-2"
                            >
                              <span
                                class="icon-box d-flex justify-content-center align-items-center phone"
                              >
                                <i class="fa-solid fa-phone"></i>
                              </span>
                              ${list[i].phone}
                            </div>
                          </div>
                        </div>
                        <div
                          class=" d-flex mt-2 row-gap-2 justify-content-start align-items-start flex-column"
                        >
                          ${
                            list[i].email
                              ? `<div class="box-text d-flex align-items-center gap-2">
                                    <span class="bottom icon-box d-flex justify-content-center align-items-center email">
                                         <i class="fa-solid fa-envelope"></i>
                                    </span>
                                    ${list[i].email} 
                                </div>`
                              : ""
                          }

                          ${
                            list[i].address
                              ? `<div class="box-text d-flex align-items-center gap-2">
                                   <span class="bottom icon-box d-flex justify-content-center align-items-center location">
                                      <i class="fa-solid fa-location-dot"></i>
                                    </span>
                                    ${list[i].address}
                                </div>`
                              : ""
                          }
                          <div class="d-flex gap-2">
                            ${
                              list[i].group && list[i].group !== "Other"
                                ? `<span class="group-tag  ${groupClass}">
                                    ${list[i].group}
                                  </span>`
                                : ""
                            }
                            ${
                              list[i].emergency
                                ? `<span  class="group-tag emergency text-danger">
                                     <i class="fa-solid fa-heart-pulse"></i>
                                        Emergency
                                    </span>`
                                : ""
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="card-footer mt-auto d-flex justify-content-between">
                    <div class="left-buttons d-flex">
                      <button onclick="callContact('${list[i].phone}')"><i class="fa-solid fa-phone"></i></button>
                       ${
                         list[i].email
                           ? `<button onclick="window.location.href='mailto:${list[i].email}'">
                        <i class="fa-solid fa-envelope"></i>
                      </button>`
                           : ""
                       }
                    </div>

                    <div class="right-buttons d-flex">
                      <button onclick="toggleFavorite(${i})" class="star-btn ${list[i].favorite ? "active-star" : ""}">
                        <i class="${list[i].favorite ? "fa-solid fa-star" : "fa-regular fa-star"}"></i>
                      </button>
                      <button onclick="toggleEmergency(${i})" class="heart-btn
                        ${list[i].emergency ? "active-heart " : ""}"><i 
                        class="${list[i].emergency ? "fa-solid fa-heart-pulse text-danger " : "fa-regular fa-heart"}"></i>
                      </button>
                      <button onclick="setFormForUpdate(${i})" class="edit-btn">
                        <i class="fa-solid fa-pen"></i>
                      </button>
                      <button onclick="deleteContact(${i})" class="delete-btn">
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </div>
                 </div>
               </div>
            </div> `;
    }
    contactsContainer.innerHTML = box;
  }
}
function callContact(phone) {
  window.location.href = `tel:${phone}`;
}
function displaySideCards() {
  var favBox = "";
  var emgBox = "";
  for (var i = 0; i < contacts.length; i++) {
    var initials = contacts[i].name
      .split(" ")
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
    if (contacts[i].favorite) {
      favBox += `<div class="col-12 col-sm-6 col-lg-12">
      <div class="fav-box mb-2 d-flex align-items-center justify-content-between">
        <div class="fav-right d-flex align-items-center gap-2">
          <div class="fav-icon d-flex align-items-center justify-content-center text-white">
            ${contacts[i].image ? `<img src="${contacts[i].image}" class="fav-img">` : initials}
          </div>
          <div class="fav-tex">
            <h3>${contacts[i].name}</h3>
            <p>${contacts[i].phone}</p>
          </div>
        </div>
        <div onclick="callContact('${contacts[i].phone}')" class="fav-i d-flex align-items-center justify-content-center">
          <i class="fa-solid fa-phone"></i>
        </div>
      </div>
    </div>`;
    }
    if (contacts[i].emergency) {
      emgBox += `<div class="col-12 col-sm-6 col-lg-12">
      <div class="fav-box emg-box mb-2 d-flex align-items-center justify-content-between">
        <div class="fav-right d-flex align-items-center gap-2">
          <div class="fav-icon d-flex align-items-center justify-content-center text-white">
            ${contacts[i].image ? `<img src="${contacts[i].image}" class="fav-img">` : initials}
          </div>
          <div class="fav-tex">
            <h3>${contacts[i].name}</h3>
            <p>${contacts[i].phone}</p>
          </div>
        </div>
        <div onclick="callContact('${contacts[i].phone}')" class="fav-i emg-i d-flex align-items-center justify-content-center">
          <i class="fa-solid fa-phone"></i>
        </div>
      </div>
    </div>`;
    }
  }

  favoriteContainer.innerHTML = favBox;
  emergencyContainer.innerHTML = emgBox;

  if (favBox === "") {
    favEmpty.classList.remove("d-none");
  } else {
    favEmpty.classList.add("d-none");
  }

  if (emgBox === "") {
    emgEmpty.classList.remove("d-none");
  } else {
    emgEmpty.classList.add("d-none");
  }
}
function updateCounters() {
  totalCount.innerHTML = contacts.length;

  var favCounter = 0;
  var emgCounter = 0;

  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].favorite) {
      favCounter++;
    }

    if (contacts[i].emergency) {
      emgCounter++;
    }
  }

  favoriteCount.innerHTML = favCounter;
  emergencyCount.innerHTML = emgCounter;
}
function toggleFavorite(index) {
  contacts[index].favorite = !contacts[index].favorite;
  saveToLocalStorage();
  displayContacts();
  displaySideCards();
  updateCounters();
}
function toggleEmergency(index) {
  contacts[index].emergency = !contacts[index].emergency;
  saveToLocalStorage();
  displayContacts();
  displaySideCards();
  updateCounters();
}
function clearInput() {
  nameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  fav.checked = false;
  emg.checked = false;
  photoInput.value = "";
  previewImage.style.display = "none";
  userIcon.style.display = "block";
  modal.style.display = "none";
  addBtn.classList.remove("d-none");
  upBtn.classList.add("d-none");
  nameInput.classList.remove("is-invalid");
  phoneInput.classList.remove("is-invalid");
}
function saveToLocalStorage() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}
function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: `Are you sure you want to delete ${contacts[index].name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc3545",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.isConfirmed) {
      contacts.splice(index, 1);

      saveToLocalStorage();
      displayContacts();
      displaySideCards();
      updateCounters();

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Contact has been deleted.",
        timer: 1800,
        showConfirmButton: false,
      });
    }
  });
}
function setFormForUpdate(index) {
  nameInput.value = contacts[index].name;
  phoneInput.value = contacts[index].phone;
  emailInput.value = contacts[index].email;
  addressInput.value = contacts[index].address;
  groupInput.value = contacts[index].group;
  notesInput.value = contacts[index].notes;
  fav.checked = contacts[index].favorite;
  emg.checked = contacts[index].emergency;
  if (contacts[index].image) {
    previewImage.src = contacts[index].image;
    previewImage.style.display = "block";
    userIcon.style.display = "none";
  } else {
    previewImage.style.display = "none";
    userIcon.style.display = "block";
  }
  addBtn.classList.add("d-none");
  upBtn.classList.remove("d-none");
  upBtn.setAttribute("dataIndex", index);
  modal.style.display = "flex";
}
function updateContact() {
  var updateIndex = Number(upBtn.getAttribute("dataIndex"));
  if (!nameValidation()) {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      width: "450px",
    });
    return;
  }
  if (!phoneValidation()) {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
      width: "450px",
    });
    return;
  }
  var existingContact = isPhoneExist(updateIndex);
  if (existingContact) {
    Swal.fire({
      icon: "warning",
      title: "Duplicate Phone Number",
      text: `A contact with this phone number already exists: ${existingContact.name}`,
      width: "450px",
    });
    return;
  }
  contacts[updateIndex].name = nameInput.value;
  contacts[updateIndex].phone = phoneInput.value;
  contacts[updateIndex].email = emailInput.value;
  contacts[updateIndex].address = addressInput.value;
  contacts[updateIndex].group = groupInput.value;
  contacts[updateIndex].notes = notesInput.value;
  contacts[updateIndex].favorite = fav.checked;
  contacts[updateIndex].emergency = emg.checked;

  if (photoInput.files[0]) {
    var reader = new FileReader();
    reader.onload = function () {
      contacts[updateIndex].image = reader.result;
      saveToLocalStorage();
      displayContacts();
      displaySideCards();
      updateCounters();
    };
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    saveToLocalStorage();
    displayContacts();
    displaySideCards();
    updateCounters();
  }

  clearInput();
  Swal.fire({
    icon: "success",
    title: "Updated!",
    text: "Contact updated successfully.",
    timer: 1500,
    showConfirmButton: false,
  });
}
function searchContact() {
  var searchTerm = searchInput.value.toLowerCase();
  var searchList = [];
  for (var i = 0; i < contacts.length; i++) {
    if (
      contacts[i].name.toLowerCase().includes(searchTerm) ||
      contacts[i].phone.includes(searchTerm) ||
      contacts[i].email.toLowerCase().includes(searchTerm)
    ) {
      searchList.push(contacts[i]);
    }
  }
  displayContacts(searchList);
}
function nameValidation() {
  var regex = /^[A-Za-z ]{3,30}$/;

  if (regex.test(nameInput.value)) {
    namValidation.classList.add("d-none");
    nameInput.classList.remove("is-invalid");
    return true;
  } else {
    namValidation.classList.remove("d-none");
    nameInput.classList.add("is-invalid");
    return false;
  }
}
function phoneValidation() {
  var regex = /^01[0125][0-9]{8}$/;

  if (regex.test(phoneInput.value)) {
    numValidation.classList.add("d-none");
    phoneInput.classList.remove("is-invalid");
    return true;
  } else {
    numValidation.classList.remove("d-none");
    phoneInput.classList.add("is-invalid");
    return false;
  }
}
function isPhoneExist(ignoreIndex = -1) {
  for (var i = 0; i < contacts.length; i++) {
    if (i !== ignoreIndex && contacts[i].phone === phoneInput.value.trim()) {
      return contacts[i];
    }
  }
  return null;
}
