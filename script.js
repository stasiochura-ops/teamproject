const knownProducts = ["яйця", "молоко", "борошно", "цукор", "сіль", "картопля", "цибуля", "морква", "помідори", "огірки", "курка", "сир", "масло", "рис", "гречка", "макарони", "часник", "яблука"];

const productInput = document.getElementById("product");
const weightInput = document.getElementById("weight");
const datalist = document.getElementById("products");
const list = document.getElementById("list");
const myProducts = [];

for (const name of knownProducts) {
  const option = document.createElement("option");
  option.value = name;
  datalist.appendChild(option);
}

function showList() {
  list.innerHTML = "";
  myProducts.forEach(function (item, index) {
    const li = document.createElement("li");
    li.textContent = item.name + (item.weight ? " — " + item.weight + " г" : "");
    const del = document.createElement("button");
    del.textContent = "✕";
    del.onclick = function () {
      myProducts.splice(index, 1);
      showList();
    };
    li.appendChild(del);
    list.appendChild(li);
  });
}

document.getElementById("addBtn").onclick = function () {
  const name = productInput.value.trim();
  if (name === "") return;
  myProducts.push({ name: name, weight: weightInput.value });
  productInput.value = "";
  weightInput.value = "";
  showList();
};