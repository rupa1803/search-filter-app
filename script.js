function searchItem() {
  let input = document.getElementById("searchInput");
  let filter = input.value.toLowerCase();
  let ul = document.getElementById("itemList");
  let li = ul.getElementsByTagName("li");

  for (let i = 0; i < li.length; i++) {
    let text = li[i].textContent || li[i].innerText;

    if (text.toLowerCase().indexOf(filter) > -1) {
      li[i].style.display = "";
    } else {
      li[i].style.display = "none";
    }
  }
}
