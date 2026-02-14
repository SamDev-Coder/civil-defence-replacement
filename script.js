// ================= FIREBASE SETUP =================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB6yll80nKbJYvOTg_4Lex7qRVXhsAgW4g",
  authDomain: "civil-defence-replacemen-9679f.firebaseapp.com",
  projectId: "civil-defence-replacemen-9679f",
  storageBucket: "civil-defence-replacemen-9679f.firebasestorage.app",
  messagingSenderId: "22015373164",
  appId: "1:22015373164:web:096ce29d16fc9a85890d49"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ================= STATES =================
const states = [
  "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue",
  "Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu",
  "Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi",
  "Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo",
  "Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara","FCT - Abuja"
];

// Populate states dropdown when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    const stateSelect = document.getElementById("state");
    states.forEach(state => {
        const option = document.createElement("option");
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
});

// ================= FORM SUBMISSION =================
const regForm = document.getElementById("regForm");

if (regForm) {
  regForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      fullname: document.getElementById("fullname").value,
      replacementNo: document.getElementById("replacementNo").value,
      nin: document.getElementById("nin").value,
      state: document.getElementById("state").value,
      lga: document.getElementById("lga").value,
      nextOfKin: document.getElementById("nok").value,
      email: document.getElementById("email").value,
      address: document.getElementById("address").value,
      qualification: document.getElementById("qualification").value,
      maritalStatus: document.getElementById("marital").value,
      status: "Pending",
      timestamp: new Date()
    };

    try {
      await addDoc(collection(db, "nscdc_replacements"), data);

      // Show popup
      const popup = document.getElementById("successPopup");
      popup.classList.add("show");
      setTimeout(() => popup.classList.remove("show"), 3000);

      // Show message in <p id="msg">
      document.getElementById("msg").innerText = "Application submitted successfully!";

      regForm.reset();
    } catch (err) {
      console.error("Error submitting application:", err);
      alert("There was an error submitting the application. Please try again.");
    }
  });
}
