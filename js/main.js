let product_name = document.getElementById("product_name");
let product_category = document.getElementById("product_category");
let cost_inputs = document.querySelectorAll("#cost_inputs input");
let product_image = document.getElementById("product_image");
let all_inputs = document.querySelectorAll("input");
let tax_value = document.getElementById("tax_value");
let profit_value = document.getElementById("profit_value");
let product_count = document.getElementById("product_count");
let add_product_btn = document.getElementById("add_product_btn");
let reset_inputs_btn = document.getElementById("reset_inputs_btn");
let box_all_products = document.getElementById("all_products");
let no_product = document.getElementById("no_product");
let tbody = document.getElementById("tbody");
let overlay = document.querySelector(".overlay");
let remove_all_btn = document.getElementById("remove_all_btn");
let Span_count = document.querySelector("#remove_all_btn  span");
//دا فلاج لما ندوس على ابديت يعمل ابديت ودا الفرق بين ابديت و كرييت ودا يمثل كمساعد
let mode = "create";
let global_id;//دا فلاج علشان يشوف الاندكس
// Reset All Inputs

let Reset_all_inputs = () => {
    if (mode == "update") {
        mode = "create";
        add_product_btn.innerHTML = "Add Your Product";
        add_product_btn.classList.replace("btn-sea", "btn-classic");

        reset_inputs_btn.innerHTML = "Reset Inputs";
        reset_inputs_btn.classList.replace("btn-cand", "btn-sea");

        product_count.classList.remove("none");
    }
    all_inputs.forEach((item) => {
        item.value = "";
    });
};

reset_inputs_btn.addEventListener("click", Reset_all_inputs);
console.log(cost_inputs);
// calc your product cost 
let Product_cost = () => {
    let cost = cost_inputs[0].value;
    let tax = cost_inputs[1].value;
    let my_profit = cost_inputs[2].value;
    let discount = cost_inputs[3].value;

    let tax_cost = +cost * (+tax / 100);
    tax_value.innerHTML = ` ${Math.ceil(+tax_cost)} $ `;

    product_after_tax_profit = +tax_cost + +cost + +my_profit;
    profit_value.innerHTML = ` ${Math.ceil(+product_after_tax_profit)} $ `;
    let discount_cost = product_after_tax_profit * (discount / 100);
    cost_inputs[4].value = Math.ceil(product_after_tax_profit - discount_cost);
    cost_inputs[5].value = Math.ceil(
        product_after_tax_profit - discount_cost - (+tax_cost + +cost)
    );

    if (cost_inputs[5].value <= 0) {
        // خسارة → أحمر + إزالة السالب
        cost_inputs[5].value = Math.abs(Math.ceil(product_after_tax_profit - discount_cost - (+tax_cost + +cost)));
        cost_inputs[5].style.color = "red";
    } else {
        // ربح → أخضر
        cost_inputs[5].value = Math.ceil(product_after_tax_profit - discount_cost - (+tax_cost + +cost));
        cost_inputs[5].style.color = "green";
    }

};
cost_inputs.forEach((item) => {
    item.addEventListener("keyup", Product_cost);
});
// Math.ceilبتشيل الارقام العشرية
//parseFloatبتحط الرقم كا استرينج و يرجعلك نمبر 
//parseIntبتحط الرقم كا استرينج و يرجعلك نمبر 
//parseFloat and parseInt(+)( بديل بارس ممكن احط علامه)


// (create object)بدل ما احط البيانات في روو احطها في  ارراي و يخزنهل في لوكال استوريج فهعمل فنكشن تلملي البيانات دي كلها اسمها
// Create Object
let Create_new_product_object = () => {
    if (!validation_form()) return;
    let new_product = {
        name: product_name.value,
        category: product_category.value,
        cost: cost_inputs[0].value,
        tax: cost_inputs[1].value,
        my_profit: cost_inputs[2].value,
        discount: cost_inputs[3].value,
        net_cost: cost_inputs[4].value,
        net_profit: cost_inputs[5].value,
        net_profit_color: cost_inputs[5].style.color, // <<< اللون محفوظ هنا
        image: product_image.value,
        count: product_count.value,
    };
    //هنا بقوله لو المود تساوي كريت اعمل بوش
    if (mode == "create") {
        //لو الكونت تساوي صفر الى اي اععد يتحط فضيف البرودكت بعدد مرات الكونت
        if (new_product.count <= 0) {
            all_products.push(new_product);
        } else {
            for (let i = 1; i <= new_product.count; i++) {
                //كدا بقوله ضفلي الاوبجكت في الارراي بتااع اول برودكتس
                all_products.push(new_product);
            }
        }
    } else {
        all_products[global_id] = new_product;//;دا علشان يعملها ابديت بدل ميعمل بوش
        mode = "create";
        add_product_btn.innerHTML = "Add Your Product";
        add_product_btn.classList.replace("btn-sea", "btn-classic");
        reset_inputs_btn.classList.replace("btn-cand", "btn-sea");
        reset_inputs_btn.innerHTML = "Reset Inputs";
        product_count.classList.remove("none");




    }

    console.log(all_products);
    //هنا يخزن الاراي في لوكال اول بروديكتس كا استرينج
    localStorage.setItem("local_all_products", JSON.stringify(all_products));

    Check_empty_products();
    Show_data();
    Reset_all_inputs();
    update_count();
};
add_product_btn.addEventListener("click", Create_new_product_object);

//بعد كدا هقوله ضفلي النيو برودكت في الاراي بتاعتي

// Product Array All products Object
let all_products;
//لو الاراي فيها بيانات ضفها في اللوكال استوريج ولو اتمسحت خدها من اللوكال استوريج و رجعها للاراي
if (localStorage.local_all_products != null) {
    all_products = JSON.parse(localStorage.getItem("local_all_products"));
} else {
    all_products = [];
}

// Check Empty Products
let Check_empty_products = () => {
    if (tbody.childElementCount == 0 && localStorage.local_all_products == null) {
        no_product.classList.remove("none");
        tbody.parentElement.classList.add("none");
        remove_all_btn.classList.add("none");
    } else {
        no_product.classList.add("none");
        remove_all_btn.classList.remove("none");
        tbody.parentElement.classList.remove("none");
    }
};
Check_empty_products();

// Update Count
//بيعد المنتجات 


let update_count = () => {
    Span_count.innerHTML = all_products.length;
};
update_count();
// Show One Item
let Show_data = () => {
    Check_empty_products();
    let Table_row = "";
    for (let i = 0; i < all_products.length; i++) {
        Table_row += `
        <tr>
         <td>${i + 1}</td>
          <td>${all_products[i].name}</td>
    <td>${all_products[i].category}</td>
    <td><i onclick="show_modal_data(${i})" class="text-sea fa-solid fa-eye"></i></td>
    <td>
    <i onclick="update_product(${i})" class="text-classic fa-solid fa-pen-to-square"></i>
    </td>
    <td><i onclick="delete_one_item(${i})" class="text-cand fa-solid fa-trash-can"></i></td>
     </tr>
      `;
    }
    tbody.innerHTML = Table_row;
    update_count();
};
Show_data();

// Show One Item
let show_modal_data = (index) => {
    console.log(index);
    overlay.classList.remove("none");

    let profitValue = all_products[index].net_profit;
   let profitColor = all_products[index].net_profit_color; // <<< اللون من اللوكال

    overlay.innerHTML = `
       <div class="modal" tabindex="-1">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" style="background-color:#333; border:2px solid gold;">
              <div class="modal-header" style="border-bottom:2px solid gold; background-color:#333;">
                <h5 class="modal-title" style="color:gold; ">Product Details</h5>
                <button
                  type="button"
                  class="btn-close"
                  style="filter: invert(65%) sepia(100%) saturate(500%) hue-rotate(20deg) brightness(95%) contrast(100%);"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  style="
                    color: gold;
                    font-size: 3rem;
                    font-weight: bold;
                    opacity: 1;
                  "
                  onclick="close_modal_data()"
                ></button>
              </div>
              
              <div class="modal-body" style="background-color:#333; ">
                <img width='120' src='${all_products[index].image}'>  
                <hr style="border:1px solid gold;">
                <h5 style="color:white;"> Name : ${all_products[index].name}</h5>
                <hr style="border:1px solid gold;">
                <h5 style="color:white;"> Category : ${all_products[index].category}</h5>
                <hr style="border:1px solid gold;">
                <h5 style="color:white;"> Cost : ${all_products[index].cost}</h5>
                <hr style="border:1px solid gold;">
                <h5 style="color:white;"> Tax : ${all_products[index].tax}</h5>
                <hr style="border:1px solid gold;">
                <h5 style="color:white;"> My Profit : ${all_products[index].my_profit}</h5>
                <hr style="border:1px solid gold;">
                <h5 style="color:white;" > Discount : ${all_products[index].discount}</h5>
                <hr style="border:1px solid gold;">
                <h5 style="color:white;"> Net Cost : ${all_products[index].net_cost}</h5>
                <h5 style="color:${profitColor};"> Net Profit : ${profitValue}</h5>
              </div>
              
              <div class="modal-footer" style="border-top:2px solid gold; background-color:#333;">
                <button
                  type="button"
                  onclick="close_modal_data()"
                  class="btn"
                  style="background-color: gold; color: black; font-weight:bold;"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
   `;
};


// Delete One Item
let delete_one_item = (index) => {
    all_products.splice(index, 1);

    localStorage.local_all_products = JSON.stringify(all_products);

    if (JSON.parse(localStorage.local_all_products).length == 0) {
        localStorage.removeItem("local_all_products");
    }

    Show_data();
    Check_empty_products();
};
let close_modal_data = () => {
    overlay.classList.add("none");
    overlay.innerHTML = "";
};



// Update Product
let update_product = (index) => {
    global_id = index;//دا فلاج علشان يشوف الاندكس
    mode = "update";//دا فلاج لما ندوس على ابديت يعمل ابديت ودا الفرق بين ابديت و كرييت ودا يمثل كمساعد
    product_name.value = all_products[index].name;
    product_category.value = all_products[index].category;
    cost_inputs[0].value = all_products[index].cost;
    cost_inputs[1].value = all_products[index].tax;
    cost_inputs[2].value = all_products[index].my_profit;
    cost_inputs[3].value = all_products[index].discount;
    cost_inputs[4].value = all_products[index].net_cost;
    cost_inputs[5].value = all_products[index].net_profit;
    product_image.value = all_products[index].image;
 cost_inputs[5].style.color = all_products[index].net_profit_color;    // رجع اللون المحفوظ
    add_product_btn.innerHTML = "Update Your Product";
    add_product_btn.classList.replace("btn-classic", "btn-sea");
    reset_inputs_btn.classList.replace("btn-sea", "btn-cand");

    reset_inputs_btn.innerHTML = "Cancel Update";
    product_count.classList.add("none");


};
//spliceدي بتقولها عايز تمسح من اندكس من رقم كام و العناصر اللي عايز تمسحها كدا اتمسح من الارااي
let Remove_all = () => {
    if (confirm("Are Your Sure !")) {
        all_products.splice(0);
        //كدا اتمسح من لوكال استوريج
        localStorage.removeItem("local_all_products");
        Show_data();
        Check_empty_products();
    }
};
remove_all_btn.addEventListener("click", Remove_all);


// Validation Inputs Functions

let Validation_inputs = (input) => {
    let value = input.value.trim();
    // دا بيجيب النكست ايليمنتnextElementSibling
    let error_element = input.nextElementSibling;
    let isValid = true;
    let error_message = "";
    //لو فولس هنكتب المسج 
    switch (input.id) {
        case "product_name":
            if (value === "" || value.length < 3) {
                isValid = false;
                error_message = `${input.placeholder} Must Be 3 Char`;
            }
            break;
        case "product_category":
            if (value === "") {
                isValid = false;
                error_message = `${input.placeholder} Is Required`;
            }
            break;
        case "product_cost":
            if (+value <= 0 || isNaN(+value)) {
                isValid = false;
                error_message = `${input.placeholder} Must Postivive Number`;
            }
            break;
        case "product_tax":
            if (+value < 0 || +value > 100 || isNaN(+value)) {
                isValid = false;
                error_message = `${input.placeholder} Must betwwin 0 : 100`;
            }
            break;
        case "my_profit":
            if (+value < 0 || isNaN(+value)) {
                isValid = false;
                error_message = `${input.placeholder} Must Postivive `;
            }
            break;
        case 'product_image':
            try {
                new URL(value);
            } catch (_) {
                isValid = false;
                error_message = `${input.placeholder} Must Be URL`;
            }
    }

    if (error_element && error_element.classList.contains("error_meesage")) {
        if (!isValid) {
            input.classList.add("is-invalid");
            error_element.classList.remove("d-none");
            error_element.innerHTML = error_message;
        } else {
            input.classList.remove("is-invalid");
            error_element.classList.add("d-none");
            error_element.innerHTML = "";
        }
    }

    return isValid;
};

all_inputs.forEach((item) => {
    item.addEventListener("input", () => Validation_inputs(item));
});

let validation_form = () => {
    let isFormValid = true;
    all_inputs.forEach((item) => {
        //لو رجعت بفولس
        if (!Validation_inputs(item)) {
            // isFormValid = false;خلي
            isFormValid = false;
        }
    });
    return isFormValid;

};
