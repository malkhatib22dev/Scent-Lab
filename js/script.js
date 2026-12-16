function calculatePrice() {

    let fragrance = document.getElementById("fragrance").value;
    let size = document.getElementById("size").value;          // جلب حجم العطر الذي اختاره المستخدم وتخزينه داخل متغير اسمه size.
    let intensity = document.getElementById("intensity").value;      // جلب درجة تركيز العطر التي اختارها المستخدم وتخزينها داخل متغير اسم
    let packaging = document.getElementById("packaging").value;    // جلب نوع تغليف العطر الذي اختاره المستخدم وتخزينه داخل متغير اسمه packaging. 

    let total = 0;    // تعريف متغير اسمه total لتخزين السعر الإجمالي للعطر، وإعطاؤه قيمة ابتدائية تساوي صفرًا.

    // Wait until both required options are selected
    if (fragrance === "" || size === "") {
        document.getElementById("totalPrice").textContent = "$0";
        return 0;
        // التأكد من أن المستخدم اختار نوع العطر وحجمه قبل البدء بحساب السعر

    }


    // Bottle Size Price
    // تحديد سعر العطر بناءً على الحجم الذي اختاره المستخدم، وإضافته إلى السعر الإجمالي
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
    // لتحقق من درجة تركيز العطر، وإضافة 10 دولارات إلى السعر الإجمالي إذا اختار المستخدم التركيز القوي.
    if (intensity === "Intense") {
        total = total + 10;
    }

    // Packaging Price

    if (packaging === "Luxury") {
        total = total + 12;
    }

    // عرض السعر النهائي للعطر
    document.getElementById("totalPrice").textContent = "$" + total;

    return total;

}


// Next Step

function nextStep() {

    let fragrance = document.getElementById("fragrance").value;   //جلب نوع العطر الذي اختاره المستخدم وتخزينه داخل متغير اسمه fragrance

    let size = document.getElementById("size").value;  //جلب حجم العطر الذي اختاره المستخدم وتخزينه داخل متغير اسمه size.


    let error = document.getElementById("fragranceError");    //المسؤول عن عرض رسالة الخطأ


    // التحقق من اختيار نوع العطر وحجم الزجاجة، ومنع المستخدم من الانتقال إلى الخطوة التالية إذا لم تكتمل الاختيارات المطلوبة، مع عرض رسالة خطأ.
    if (fragrance === "" || size === "") {

        error.textContent = "Please select a fragrance and bottle size.";

        return;

    }

    error.textContent = "";     //مسح رسالة الخطأ السابقة بعد التأكد من أن المستخدم اختار نوع العطر وحجم الزجاجة بشكل صحيح


    document.getElementById("fragranceStep").classList.add("hidden");  //إخفاء قسم اختيار العطر بعد التأكد من اكتمال اختيارات المستخدم، استعدادًا للانتقال إلى الخطوة التالية


    document.getElementById("personalStep").classList.remove("hidden");  //إظهار قسم البيانات الشخصية للمستخدم بعد الانتهاء من اختيار العطر


    document.getElementById("step1").classList.remove("current-step");    //إزالة التنسيق الذي يميز الخطوة الأولى بأنها الخطوة الحالية، لأن المستخدم انتقل إلى الخطوة الثانية



    document.getElementById("step2").classList.add("current-step");   //تمييز الخطوة الثانية بأنها الخطوة الحالية التي وصل إليها المستخدم في عملية إنشاء العطر

}


// Previous Step

function previousStep() {

    document.getElementById("personalStep").classList.add("hidden");  //إخفاء قسم البيانات الشخصية عند ضغط المستخدم على زر الرجوع Back، استعدادًا للعودة إلى قسم اختيار العطر


    document.getElementById("fragranceStep").classList.remove("hidden");   //إظهار قسم اختيار العطر مرة أخرى عند ضغط المستخدم على زر الرجوع Back



    document.getElementById("step2").classList.remove("current-step");     //إزالة التمييز البصري عن مؤشر الخطوة الثانية عند رجوع المستخدم إلى الخطوة الأولى



    document.getElementById("step1").classList.add("current-step");     // إعادة تمييز الخطوة الأولى بأنها الخطوة الحالية عند رجوع المستخدم من قسم البيانات الشخصية إلى قسم اختيار العطر

}


// Perfume Form

let perfumeForm = document.getElementById("perfumeForm");

// التحقق من وجود نموذج إنشاء العطر في صفحة HTML قبل تنفيذ الأوامر البرمجية الخاصة به.
if (perfumeForm) {

    calculatePrice();    //استدعاء دالة حساب سعر العطر وتنفيذ جميع الأوامر البرمجية الموجودة داخلها

    // Update Price When Options Change

    let options = perfumeForm.querySelectorAll("select");   //الوصول إلى جميع القوائم المنسدلة الموجودة داخل نموذج إنشاء العطر، وتخزينها داخل متغير

    // مراقبة جميع القوائم المنسدلة الموجودة في نموذج إنشاء العطر، وإعادة حساب السعر تلقائيًا عند تغيير أي اختيار من اختيارات المستخدم
    options.forEach(function (option) {

        option.addEventListener("change", calculatePrice);

    });


    // Character Counter

    let perfumeName = document.getElementById("perfumeName");   //الوصول إلى عنصر إدخال اسم العطر في صفحة



    // حساب عدد الأحرف التي يكتبها المستخدم في حقل اسم العطر، وعرض العدد وتحديثه تلقائيًا عند الكتابة أو الحذف
    perfumeName.addEventListener("input", function () {

        let count = perfumeName.value.length;

        document.getElementById("charCount").textContent = count;

    });


    // Submit Form

    perfumeForm.addEventListener("submit", function (event) {

        event.preventDefault();  //منع السلوك الافتراضي للمتصفح عند إرسال النموذج، حتى نستطيع معالجة البيانات


        let customer = document.getElementById("customerName").value.trim();   //جلب اسم العميل الذي أدخله في النموذج، وإزالة المسافات الزائدة من بداية الاسم ونهايته، ثم تخزينه


        let email = document.getElementById("email");     // لوصول إلى حقل البريد الإلكتروني الموجود في نموذج إنشاء العطر، وتخزين مرجع إليه داخل متغير 



        let name = document.getElementById("perfumeName").value.trim();   //جلب اسم العطر الذي كتبه المستخدم، وإزالة المسافات الزائدة من بداية الاسم ونهايته


        let fragrance = document.getElementById("fragrance").value;    //جلب نوع العطر الذي اختاره المستخدم من القائمة المنسدلة


        let size = document.getElementById("size").value;   // جلب حجم زجاجة العطر الذي اختاره المستخدم من القائمة المنسدلة


        let intensity = document.getElementById("intensity").value;   //جلب درجة تركيز العطر التي اختارها المستخدم من القائمة المنسدلة 



        let packaging = document.getElementById("packaging").value;   // جلب نوع تغليف العطر الذي اختاره المستخدم من القائمة المنسدلة


        let error = document.getElementById("personalError");    //الوصول إلى العنصر المسؤول عن عرض رسائل الأخطاء المتعلقة بالبيانات الشخصية


        // Form Validation

        // التحقق من اختيار نوع العطر وحجم الزجاجة قبل إتمام الطلب، وفي حال عدم اختيار أحدهما، يتم إرجاع المستخدم إلى المرحلة الأولى وعرض رسالة خطأ وإيقاف تنفيذ الدالة
        if (fragrance === "" || size === "") {

            previousStep();

            document.getElementById("fragranceError").textContent =
                "Please select a fragrance and bottle size.";

            return;

        }

        // التحقق من إدخال اسم العميل، وفي حال كان الاسم فارغًا، يتم عرض رسالة خطأ وإيقاف تنفيذ الدالة لمنع استكمال الطلب
        if (customer === "") {

            error.textContent = "Please enter your full name.";

            return;

        }

        // التحقق من صحة البريد الإلكتروني الذي أدخله المستخدم، وفي حال كان غير صالح، يتم عرض رسالة خطأ وإيقاف تنفيذ الدالة
        if (!email.checkValidity()) {

            error.textContent = "Please enter a valid email address.";

            return;

        }

        // التحقق من أن المستخدم أدخل اسمًا للعطر، وأن طول الاسم لا يتجاوز 25 حرفًا، وفي حال مخالفة أحد الشرطين يتم عرض رسالة خطأ وإيقاف تنفيذ الدالة
        if (name === "" || name.length > 25) {

            error.textContent = "Please enter a perfume name up to 25 characters.";

            return;

        }

        error.textContent = "";    //مسح رسالة الخطأ السابقة بعد التأكد من صحة جميع البيانات التي أدخلها المستخدم



        // Calculate Final Price

        let total = calculatePrice();     //استدعاء دالة حساب سعر العطر، وتخزين السعر الإجمالي الذي تُرجعه الدالة داخل متغير اسمه total


        // Display Order Information

        document.getElementById("resultPerfume").textContent = name;    //عرض اسم العطر الذي أدخله المستخدم داخل قسم ملخص الطلب النهائي


        document.getElementById("resultCustomer").textContent = customer;   // عرض اسم العميل الذي أدخله المستخدم داخل قسم ملخص الطلب النهائي


        document.getElementById("resultFragrance").textContent = fragrance;    //عرض نوع العطر الذي اختاره المستخدم داخل قسم ملخص الطلب النهائي


        document.getElementById("resultSize").textContent = size + " ml";    //عرض حجم زجاجة العطر الذي اختاره المستخدم داخل ملخص الطلب النهائي، مع إضافة وحدة القياس ml


        document.getElementById("resultIntensity").textContent = intensity;  // عرض درجة تركيز العطر التي اختارها المستخدم داخل قسم ملخص الطلب النهائي


        document.getElementById("resultPackaging").textContent = packaging;    //عرض نوع تغليف العطر الذي اختاره المستخدم داخل قسم ملخص الطلب النهائي


        document.getElementById("resultPrice").textContent = "$" + total;  // عرض السعر الإجمالي للعطر داخل ملخص الطلب النهائي، مع إضافة رمز الدولار قبل السعر


        // Show Order Summary

        perfumeForm.classList.add("hidden");  // إخفاء نموذج إنشاء العطر بعد التأكد من صحة البيانات وتجهيز ملخص الطلب النهائي


        document.getElementById("orderSummary").classList.remove("hidden");  // إظهار قسم ملخص الطلب النهائي بعد التأكد من صحة البيانات وإتمام إنشاء العطر


        document.getElementById("summaryButtons").classList.remove("hidden");   //إظهار مجموعة الأزرار الخاصة بملخص الطلب النهائي بعد إتمام عملية إنشاء العطر بنجاح


        document.getElementById("step1").classList.remove("current-step"); //إزالة التمييز البصري عن مؤشر المرحلة الأولى بعد الانتهاء من إنشاء العطر



        document.getElementById("step2").classList.remove("current-step");   //إزالة التمييز البصري عن مؤشر المرحلة الثانية، وهي مرحلة إدخال البيانات الشخصية، بعد الانتهاء من إنشاء العطر



        document.getElementById("step3").classList.add("current-step");  //تمييز مؤشر المرحلة الثالثة، وهي مرحلة عرض ملخص الطلب النهائي، لتوضيح أنها المرحلة الحالية التي وصل إليها المستخدم

    });

}




// Print Order
// إنشاء دالة مسؤولة عن فتح نافذة الطباعة الخاصة بالمتصفح، حتى يستطيع المستخدم طباعة ملخص طلب العطر أو حفظه بصيغة PDF
function printOrder() {

    window.print();

}


// FAQ Accordion

let questions = document.querySelectorAll(".question");   // الوصول إلى جميع عناصر الأسئلة الموجودة في صفحة الأسئلة الشائعة (FAQ)، والتي تحمل الكلاس question، وتخزينها داخل متغير اسمه questions


// المرور على جميع الأسئلة الموجودة داخل المتغير questions، والتعامل مع كل سؤال بشكل منفصل
questions.forEach(function (question) {


    // إضافة حدث النقر لكل سؤال، بحيث يتم تنفيذ الكود الموجود داخل الدالة عندما يضغط المستخدم على السؤال
    question.addEventListener("click", function () {

        let item = question.parentElement;   //الوصول إلى العنصر الأب المباشر للسؤال الذي ضغط عليه المستخدم


        let icon = question.querySelector("span");  // الوصول إلى عنصر span الموجود داخل السؤال الحالي، والذي يحتوي على الأيقونة، وتخزينه داخل متغير اسمه icon



        item.classList.toggle("open");   // إضافة كلاس open إلى العنصر الأب للسؤال إذا لم يكن موجودًا، وإزالته إذا كان موجودًا، بهدف إظهار الإجابة أو إخفائها عند الضغط على السؤال



        // التحقق من حالة السؤال، وتغيير الأيقونة بين علامة الزائد (+) وعلامة الناقص (−)، وتحديث حالة السؤال لتسهيل استخدام الموقع لذوي الاحتياجات الخاصة، خصوصًا مستخدمي قارئات الشاشة

        if (item.classList.contains("open")) {

            icon.textContent = "remove";

            question.setAttribute("aria-expanded", "true");

        } else {

            icon.textContent = "add";

            question.setAttribute("aria-expanded", "false");

        }

    });

});