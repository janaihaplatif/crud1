//local storage
//5-10migمساحة التخزين كبراوزر فهي كبيرة لاكن مقارنه يالداتا بيز فهي صغيرة
//key, value التخزين عباره عن 
//لوكال استورج موجودة في الويندو
//localStorage.setItem(`user1`, `jana`);
//localStorage.setItem(`user2`, `jana`);
//localStorage.setItem(`user3`, `jana`);
//localStorage.setItem(`user4`, `jana`);
//localStorage.setItem(`user5`, `jana`);
//localStorage.setItem(`user6`, `jana`);

//localStorage.removeItem(`user`, `jana`);
//لو عايزة اطبع جانا من استورج فال دوكيومنت يعني من بوم لل دوم
//let user_value = localStorage.getItem("user");
//console.log(user_value);
//لو عندي كذا يوزرو عايز اطبع بالاندكس
//console.log( localStorage.key(0));
//لو عندي كذا يوزرو عايز اطبع بالينس
//console.log( localStorage.length);
//لو عايز امسح اللوكال استوريج
//localStorage.clear();
//لو عايز احول من اراي او جسون لاسترينج array>json>string
//JSON.stringify();

let users=["moham","ahma","tare","mark"];
let user_value = localStorage.getItem("user");
localStorage.setItem("user",JSON.stringify(users));
//string>json>arrayلو عايز احولهم لاراي
console.log(JSON.parse(user_value));

