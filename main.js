const button = document.querySelector(".button")
const sidebar = document.querySelector("aside")

function toggleClass(){
    const isAnimated = button.classList.contains("animate")

    if(isAnimated) {
        button.classList.remove("animate")
    } else {
        button.classList.add("animate")
    }
}

button.addEventListener("click",()=>{
    toggleClass()
    toggleSideBar()
})


function toggleSideBar(){
    const isShow = sidebar.classList.contains("show-bar")
    
    if(isShow) {
        sidebar.classList.remove("show-bar")
    } else {
        sidebar.classList.add("show-bar")
    }
}

