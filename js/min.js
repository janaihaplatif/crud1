// main.js - corrected version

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

let mode = "create";
let global_id;

// --- helper: safe set of button style classes ---
const BTN_CLASSES = ['btn-classic','btn-sea','btn-cand','btn-info','btn-warning','btn-danger'];
function setBtnClass(el, cls) {
  if (!el) return;
  // remove any known button classes then add desired one
  el.classList.remove(...BTN_CLASSES);
  el.classList.add(cls);
}

// calc your product cost 
let Product_cost = () => {
    let cost = Number(cost_inputs[0].value) || 0;
    let tax = Number(cost_inputs[1].value) || 0;
    let my_profit = Number(cost_inputs[2].value) || 0;
    let discount = Number(cost_inputs[3].value) || 0;

    let tax_cost = cost * (tax / 100);
    tax_value.innerHTML = ` ${Math.ceil(tax_cost)} $ `;

    let product_after_tax_profit = tax_cost + cost + my_profit; // declared with let
    profit_value.innerHTML = ` ${Math.ceil(product_after_tax_profit)} $ `;
    let discount_cost = product_after_tax_profit * (discount / 100);
    cost_inputs[4].value = Math.ceil(product_after_tax_profit - discount_cost);
    cost_inputs[5].value = Math.ceil(
        product_after_tax_profit - discount_cost - (tax_cost + cost)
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

// Create Object
let Create_new_product_object = () => {
    if (!validation_form()) return;
    let new_product = {
        name: product_name.value.trim(),
        category: product_category.value.trim(),
        cost: cost_inputs[0].value,
        tax: cost_inputs[1].value,
        my_profit: cost_inputs[2].value,
        discount: cost_inputs[3].value,
        net_cost: cost_inputs[4].value,
        net_profit: cost_inputs[5].value,
        image: product_image.value.trim(),
        count: product_count.value,
    };

    if (mode === "create") {
        // make sure count is number
        let count = parseInt(new_product.count) || 0;
        if (count <= 0) {
            all_products.push({...new_product});
        } else {
            for (let i = 0; i < count; i++) {
                all_products.push({...new_product});
            }
        }
    } else {
        // update existing product
        all_products[global_id] = new_product;
        // reset mode and buttons to create-state
        mode = "create";
        add_product_btn.innerHTML = "Add Your Product";
        setBtnClass(add_product_btn, "btn-classic");

        reset_inputs_btn.innerHTML = "Reset Inputs";
        setBtnClass(reset_inputs_btn, "btn-sea");

        product_count.classList.remove("none");
    }

    // save
    localStorage.setItem("local_all_products", JSON.stringify(all_products));

    Check_empty_products();
    Show_data();
    Reset_all_inputs();
    update_count();
};
add_product_btn.addEventListener("click", Create_new_product_object);

// Product Array
let all_products;
if (localStorage.local_all_products != null) {
    try {
      all_products = JSON.parse(localStorage.getItem("local_all_products")) || [];
    } catch (e) {
      all_products = [];
    }
} else {
    all_products = [];
}

// Check Empty Products
let Check_empty_products = () => {
    if (all_products.length === 0) {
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
let update_count = () => {
    Span_count.innerHTML = all_products.length;
};
update_count();

// Reset All Inputs
let Reset_all_inputs = () => {
    if (mode === "update") {
        // cancel update -> go back to create mode
        mode = "create";
        add_product_btn.innerHTML = "Add Your Product";
        setBtnClass(add_product_btn, "btn-classic");

        reset_inputs_btn.innerHTML = "Reset Inputs";
        setBtnClass(reset_inputs_btn, "btn-sea");

        product_count.classList.remove("none");
    }
    all_inputs.forEach((item) => {
        item.value = "";
    });
};
reset_inputs_btn.addEventListener("click", Reset_all_inputs);

// Show data
let Show_data = () => {
    Check_empty_products();
    let Table_row = "";
    for (let i = 0; i < all_products.length; i++) {
        Table_row += `
        <tr>
         <td>${i + 1}</td>
          <td>${all_products[i].name}</td>
    <td>${all_products[i].category}</td>
    <td><i onclick="show_modal_data(${i})" class="text-info fa-solid fa-eye"></i></td>
    <td>
    <i onclick="update_product(${i})" class="text-warning fa-solid fa-pen-to-square"></i>
    </td>
    <td><i onclick="delete_one_item(${i})" class="text-danger fa-solid fa-trash-can"></i></td>
     </tr>
      `;
    }
    tbody.innerHTML = Table_row;
    update_count();
};
Show_data();

///show modal
let show_modal_data = (index) => {
    console.log(index);
    overlay.classList.remove("none");

    // ناخد اللون اللي ظاهر في الإنبت نفسه
    let profitValue = all_products[index].net_profit;
    let profitColor = cost_inputs[5].style.color; 

    overlay.innerHTML = `
       <div class="modal" tabindex="-1">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">Product Details</h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onclick="close_modal_data()"
                ></button>
              </div>
              
              <div class="modal-body">
                <img width='120' src='${all_products[index].image}'>  
                <hr>
                <h5> Name : ${all_products[index].name}</h5>
                <hr>
                <h5> Category : ${all_products[index].category}</h5>
                <hr>
                <h5> Cost : ${all_products[index].cost}</h5>
                <hr>
                <h5> Tax : ${all_products[index].tax}</h5>
                <hr>
                <h5> My Profit : ${all_products[index].my_profit}</h5>
                <hr>
                <h5> Discount : ${all_products[index].discount}</h5>
                <hr>
                <h5> Net Cost : ${all_products[index].net_cost}</h5>
                <h5 style="color:${profitColor};"> Net Profit : ${profitValue}</h5>
              </div>
              
              <div class="modal-footer">
                <button
                  type="button"
                  onclick="close_modal_data()"
                  class="btn btn-secondary"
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


let close_modal_data = () => {
    overlay.classList.add("none");
    overlay.innerHTML = "";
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

// Update Product
let update_product = (index) => {
    global_id = index;
    mode = "update";
    product_name.value = all_products[index].name;
    product_category.value = all_products[index].category;
    cost_inputs[0].value = all_products[index].cost;
    cost_inputs[1].value = all_products[index].tax;
    cost_inputs[2].value = all_products[index].my_profit;
    cost_inputs[3].value = all_products[index].discount;
    cost_inputs[4].value = all_products[index].net_cost;
    cost_inputs[5].value = all_products[index].net_profit;
    product_image.value = all_products[index].image;

    add_product_btn.innerHTML = "Update Your Product";
    setBtnClass(add_product_btn, "btn-sea");

    reset_inputs_btn.innerHTML = "Cancel Update";
    setBtnClass(reset_inputs_btn, "btn-cand");

    product_count.classList.add("none");
};

// Remove all
let Remove_all = () => {
    if (confirm("Are Your Sure !")) {
        all_products.splice(0);
        localStorage.removeItem("local_all_products");
        Show_data();
        Check_empty_products();
    }
};
remove_all_btn.addEventListener("click", Remove_all);

// Validation Inputs Functions
let Validation_inputs = (input) => {
    let value = input.value.trim();
    let error_element = input.nextElementSibling;
    let isValid = true;
    let error_message = "";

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
            // make image optional: only validate if user entered something
            if (value !== "") {
                try {
                    new URL(value);
                } catch (_) {
                    isValid = false;
                    error_message = `${input.placeholder} Must Be URL`;
                }
            }
            break;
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
        if (!Validation_inputs(item)) {
            isFormValid = false;
        }
    });
    return isFormValid;
};
