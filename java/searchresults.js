document.getElementById("searchButton").addEventListener("click", e=>{
    let searchParam = document.getElementById("searchBar").value;
    document.getElementById("rcpTitle1").innerHTML = `This is a ${searchParam} recipe`;
    document.getElementById("rcpTitle2").innerHTML = `This is a ${searchParam} recipe`;
    document.getElementById("rcpTitle3").innerHTML = `This is a ${searchParam} recipe`;
    document.getElementById("searchTitle").innerHTML = `Search results for ${searchParam}`;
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