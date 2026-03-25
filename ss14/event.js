const handleClick = () => {
  console.log("clicked");
};

const btnElement = document.querySelector("#btn");
const inputElement = document.querySelector("#input");

//cách 2
btnElement.onclick = () => {
  console.log("clicked me");
};

//cách 3
btnElement.addEventListener("click", () => {
  console.log("clicked me 1");
});

//event là tham số ko bắt buộc của hàm trong sự kiện
//trả về thông tin sự kiện
inputElement.addEventListener("input", (event) => {
  console.log("changing......", event.target.value);
});
