//truy cập nội dung của 1 phần tử
const heading1Element = document.querySelector("#heading-1");
const heading2Element = document.querySelector("#heading-2");
const heading3Element = document.querySelector("#heading-3");
const heading4Element = document.querySelector("#heading-4");
const contentElement = document.querySelector("#content");
const boxElement = document.querySelector("#box");
const bodyElement = document.body;
console.log("inmerHTML:", heading1Element.innerHTML); // trả về nguyên đai nguyên kiện
console.log("inmerText:", heading1Element.innerText); // trả về đúng cái mik muốn(mất đi)
console.log("textContent:", heading1Element.textContent); // trả về có cả to

//thay đổi nội dung của 1 phần tử
heading2Element.textContent = "Tiêu đề 2 đã thay đổi";
heading3Element.innerText = "Tiêu đề 3 đã thay đổi";
heading4Element.innerHTML = "<u>thẻ gạch chân</u>";

//thay đổi style của 1 phần tử(ko đc)
// contentElement.Style.color = "red";
contentElement.Style.fontSize = "40px";
contentElement.Style.fontMeight = "700";

// thêm classs vào phần tử html
boxElement.classList.add("box");

// xóa class khỏi phần tử html
boxElement.classList.remove("box-1");

// Tạo phần tử bằng js
const divElement = document.createElement("div");
divElement.textContent = "thẻ div đc tạo";

//tạo thuộc tính(artribute) cho thẻ
divElement.setAttribute("id", "div-1");
divElement.setAttribute("class", "div-1");
divElement.setAttribute("data-set", "quy");

// lấy ra thuộc tính của thẻ
console.log("id", divElement.getAttribute("id"));
console.log("data-set", divElement.getAttribute("data-set"));

// gán phần tử vào giao diện
bodyElement.append(divElement);
