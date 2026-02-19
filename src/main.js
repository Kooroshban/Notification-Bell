import "./style.css";
const bil_bilackEl = document.getElementById("bil_bilack");
const btn_seapeeEl = document.getElementById("btn_seapee");
const listEl = document.getElementById("list");
const list_1El = document.getElementById("list_1");
const list_2El = document.getElementById("list_2");
const list_3El = document.getElementById("list_3");

let cont;

btn_seapeeEl.addEventListener("click", (e) => {
  listEl.classList.toggle("opacity-0");
});
list_1El.addEventListener("click", () => {
  list_1El.classList.remove("kori");
  cont = bil_bilackEl.innerText;
  if (cont != 0) {
    cont--;
    bil_bilackEl.innerText = cont;
    if (cont == 0) {
      bil_bilackEl.innerText = "";
    }
  }
});
list_2El.addEventListener("click", () => {
  list_2El.classList.remove("kori");
  cont = bil_bilackEl.innerText;
  if (cont != 0) {
    cont--;
    bil_bilackEl.innerText = cont;
    if (cont == 0) {
      bil_bilackEl.innerText = "";
    }
  }
});
list_3El.addEventListener("click", () => {
  list_3El.classList.remove("kori");
  cont = bil_bilackEl.innerText;
  if (cont != 0) {
    cont--;
    bil_bilackEl.innerText = cont;
    if (cont == 0) {
      bil_bilackEl.innerText = "";
    }
  }
});
