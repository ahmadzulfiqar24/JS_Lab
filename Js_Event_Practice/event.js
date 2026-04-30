// Js With Function use Event

let btn = document.getElementById("Btn_1");
btn.onclick = () => {
    console.log("Brn was clicked");
    let a = 3;
    if (a < 4) {
        btn.style.background = "green";
        btn.style.color = "White";
    }
}
