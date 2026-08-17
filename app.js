// задание 1
const containsOnlyDigits = (str) => {
  const regExp = /^[0-9]+$/;
  return regExp.test(str);
};

console.log(containsOnlyDigits("12345"));
console.log(containsOnlyDigits("12a45"));


// задание 2 
let task2Interval = null;

const startTask2 = () => {
  if (task2Interval) return;
  task2Interval = setInterval(() => {
    console.log("прошла секунда");
  }, 1000);
};

const stopTask2 = () => {
  clearInterval(task2Interval);
  task2Interval = null;
};

//  startTask2(); //запускает после загрузки страницы и это не удобно 


// задание 3
const count = () => {
  let i = 1;
  const interval = setInterval(() => {
    console.log(i);
    i++;
    if (i > 10) {
      clearInterval(interval);
    }
  }, 1000);
};

count(); 


// задание 4
const box = document.createElement("div");

box.style.width = "150px";
box.style.height = "150px";

document.body.appendChild(box);

box.addEventListener("click", () => {
  if (box.classList.contains("active")) {
    box.classList.remove("active");
    box.style.backgroundColor = "";
  } else {
    box.classList.add("active");
    box.style.backgroundColor = "#ff6b6b";
  }
});


// задание 5
const xhr = new XMLHttpRequest();

xhr.open("GET", "https://jsonplaceholder.typicode.com/todos/1");

xhr.onload = () => {
  if (xhr.status === 200) {
    const data = JSON.parse(xhr.responseText);
    console.log(data);
  } else {
    console.log("Ошибка:", xhr.status);
  }
};

xhr.send();