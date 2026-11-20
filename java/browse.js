document.getElementById("searchButton").addEventListener("click", e=>{
    let searchParam = document.getElementById("searchBar").value;
    document.getElementById("rcpTitle1").innerHTML = `This is a ${searchParam} recipe`;
    document.getElementById("rcpTitle2").innerHTML = `This is a ${searchParam} recipe`;
    document.getElementById("rcpTitle3").innerHTML = `This is a ${searchParam} recipe`;
    document.getElementById("searchText").innerHTML = `Search results for '${searchParam}'`
    document.getElementById("quickSearch").style.display = "none";
    document.getElementById("filters").style.display = "block"
})

document.getElementById("btn1").addEventListener("click", e=>{
    document.getElementById("rcpTitle1").innerHTML = "This is a pasta recipe";
    document.getElementById("rcpTitle2").innerHTML = "This is a pasta recipe";
    document.getElementById("rcpTitle3").innerHTML = "This is a pasta recipe";
})

document.getElementById("btn2").addEventListener("click", e=>{
    document.getElementById("rcpTitle1").innerHTML = "This is a chicken recipe";
    document.getElementById("rcpTitle2").innerHTML = "This is a chicken recipe";
    document.getElementById("rcpTitle3").innerHTML = "This is a chicken recipe";
})

document.getElementById("btn3").addEventListener("click", e=>{
    document.getElementById("rcpTitle1").innerHTML = "This is a rice recipe";
    document.getElementById("rcpTitle2").innerHTML = "This is a rice recipe";
    document.getElementById("rcpTitle3").innerHTML = "This is a rice recipe";
})

document.getElementById("btn4").addEventListener("click", e=>{
    document.getElementById("rcpTitle1").innerHTML = "This is a vegetarian recipe";
    document.getElementById("rcpTitle2").innerHTML = "This is a vegetarian recipe";
    document.getElementById("rcpTitle3").innerHTML = "This is a vegetarian recipe";
})

document.getElementById("btn5").addEventListener("click", e=>{
    document.getElementById("rcpTitle1").innerHTML = "This is a no-cook lunch recipe";
    document.getElementById("rcpTitle2").innerHTML = "This is a no-cook lunch recipe";
    document.getElementById("rcpTitle3").innerHTML = "This is a no-cook lunch recipe";
})

document.getElementById("dietFilterBtn").addEventListener("click", e=>{
    document.getElementById("dietPrefFilter").classList.toggle("show");
})

function filterFunction() {
  var input, filter, ul, li, a, i;
  input = document.getElementById("dietPrefInput");
  filter = input.value.toUpperCase();
  div = document.getElementById("dietPrefFilter");
  a = div.getElementsByTagName("a");
  for (i = 0; i < a.length; i++) {
    txtValue = a[i].textContent || a[i].innerText;
    if (txtValue.toUpperCase().indexOf(filter) > -1) {
      a[i].style.display = "";
    } else {
      a[i].style.display = "none";
    }
  }
}
