function calculatePrice() {

    let fragrance = document.getElementById("fragrance").value;
    let size = document.getElementById("size").value;
    let intensity = document.getElementById("intensity").value;
    let packaging = document.getElementById("packaging").value;

    let total = 0;

    // Wait until both required options are selected
    if (fragrance === "" || size === "") {
        document.getElementById("totalPrice").textContent = "$0";
        return 0;
    }

    // Bottle Size Price

    if (size === "30") {
        total = total + 25;
    } else if (size === "50") {
        total = total + 40;
    } else if (size === "100") {
        total = total + 65;
    }

    // Fragrance Price

    if (fragrance === "Oud") {
        total = total + 15;
    } else if (fragrance === "Rose") {
        total = total + 10;
    } else if (fragrance === "Vanilla") {
        total = total + 8;
    } else if (fragrance === "Citrus") {
        total = total + 5;
    }

    // Intensity Price

    if (intensity === "Intense") {
        total = total + 10;
    }

    // Packaging Price

    if (packaging === "Luxury") {
        total = total + 12;
    }

    document.getElementById("totalPrice").textContent = "$" + total;

    return total;

}


// Next Step

function nextStep() {

    let fragrance = document.getElementById("fragrance").value;
    let size = document.getElementById("size").value;
    let error = document.getElementById("fragranceError");

    if (fragrance === "" || size === "") {

        error.textContent = "Please select a fragrance and bottle size.";

        return;

    }

    error.textContent = "";

    document.getElementById("fragranceStep").classList.add("hidden");

    document.getElementById("personalStep").classList.remove("hidden");

    document.getElementById("step1").classList.remove("current-step");

    document.getElementById("step2").classList.add("current-step");

}


// Previous Step

function previousStep() {

    document.getElementById("personalStep").classList.add("hidden");

    document.getElementById("fragranceStep").classList.remove("hidden");

    document.getElementById("step2").classList.remove("current-step");

    document.getElementById("step1").classList.add("current-step");

}


// Perfume Form

let perfumeForm = document.getElementById("perfumeForm");

if (perfumeForm) {

    calculatePrice();

    // Update Price When Options Change

    let options = perfumeForm.querySelectorAll("select");

    options.forEach(function(option) {

        option.addEventListener("change", calculatePrice);

    });


    // Character Counter

    let perfumeName = document.getElementById("perfumeName");

    perfumeName.addEventListener("input", function() {

        let count = perfumeName.value.length;

        document.getElementById("charCount").textContent = count;

    });


    // Submit Form

    perfumeForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let customer = document.getElementById("customerName").value.trim();

        let email = document.getElementById("email");

        let name = document.getElementById("perfumeName").value.trim();

        let fragrance = document.getElementById("fragrance").value;

        let size = document.getElementById("size").value;

        let intensity = document.getElementById("intensity").value;

        let packaging = document.getElementById("packaging").value;

        let error = document.getElementById("personalError");


        // Form Validation

        if (fragrance === "" || size === "") {

            previousStep();

            document.getElementById("fragranceError").textContent =
                "Please select a fragrance and bottle size.";

            return;

        }

        if (customer === "") {

            error.textContent = "Please enter your full name.";

            return;

        }

        if (!email.checkValidity()) {

            error.textContent = "Please enter a valid email address.";

            return;

        }

        if (name === "" || name.length > 25) {

            error.textContent = "Please enter a perfume name up to 25 characters.";

            return;

        }

        error.textContent = "";


        // Calculate Final Price

        let total = calculatePrice();


        // Display Order Information

        document.getElementById("resultPerfume").textContent = name;

        document.getElementById("resultCustomer").textContent = customer;

        document.getElementById("resultFragrance").textContent = fragrance;

        document.getElementById("resultSize").textContent = size + " ml";

        document.getElementById("resultIntensity").textContent = intensity;

        document.getElementById("resultPackaging").textContent = packaging;

        document.getElementById("resultPrice").textContent = "$" + total;


        // Show Order Summary

        perfumeForm.classList.add("hidden");

        document.getElementById("orderSummary").classList.remove("hidden");

        document.getElementById("summaryButtons").classList.remove("hidden");

        document.getElementById("step1").classList.remove("current-step");

        document.getElementById("step2").classList.remove("current-step");

        document.getElementById("step3").classList.add("current-step");

    });

}


// Print Order

function printOrder() {

    window.print();

}


// FAQ Accordion

let questions = document.querySelectorAll(".question");

questions.forEach(function(question) {

    question.addEventListener("click", function() {

        let item = question.parentElement;

        let icon = question.querySelector("span");

        item.classList.toggle("open");

        if (item.classList.contains("open")) {

            icon.textContent = "remove";

            question.setAttribute("aria-expanded", "true");

        } else {

            icon.textContent = "add";

            question.setAttribute("aria-expanded", "false");

        }

    });

});