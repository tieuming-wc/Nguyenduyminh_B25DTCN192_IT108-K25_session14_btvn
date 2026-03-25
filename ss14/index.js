// cách để lấy ra 1 phần tử trong DOM
const heading1Element = document.getElementById("heading-1");

// lấy ra dánh ách các phần tử theo tên thẻ
const paragraphElement = document.getElementsByTagName("p");
console.log("paragraphElement: ", paragraphElement);

// lấy ra danh sách các phần tử theo class
const heading2Element = document.getElementsByClassName("heading-2");
console.log("heading2Element", heading2Element);

//lấy ra phần tử theo selector
const heading3Element = document.querySelector("#heading-3");
console.log("heading-3:", heading3Element);

//lấy ra tất cả các phần theo selector\
const allHeading3Element = document.querySelectorAll("heading-3");
console.log("allHeading3Element", allHeading3Element);

// lấy ra các input type radio có name = gender
const allCheckboxGender = document.querySelectorAll("input[name='gender]");
// console.log("allCheckboxGender", allCheckboxGender);
allCheckboxGender.forEach((gender) => {
  console.log("gender: ", gender);
});
