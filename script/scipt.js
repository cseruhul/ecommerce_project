function date_time() {
    const date_time_ = new Date();
    document.querySelector("#timeanddateplace").textContent = date_time_.toLocaleString();
}

date_time();
setInterval(date_time, 1000);



function increaseQty() {
    let qtyInput = document.getElementById("quantity");
    let value = parseInt(qtyInput.value);
    qtyInput.value = value + 1;
}

function decreaseQty() {
    let qtyInput = document.getElementById("quantity");
    let value = parseInt(qtyInput.value);

    if (value > 0) {
        qtyInput.value = value - 1;
    }
}