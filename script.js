function addRow() {
    let container = document.getElementById("rows");

    let div = document.createElement("div");
    div.className = "row";

    div.innerHTML = `
        <label>Number of Beds</label>
        <input type="number" class="beds" placeholder="Enter beds">

        <label>Select Model</label>
        <select class="type">
            <option value="elegant">Elegant</option>
            <option value="elite">Elite</option>
            <option value="wifi">WiFi</option>
        </select>
    `;

    container.appendChild(div);
}

function calculate() {
    let bedsList = document.getElementsByClassName("beds");
    let typeList = document.getElementsByClassName("type");

    let total = 0;

    for (let i = 0; i < bedsList.length; i++) {
        let beds = bedsList[i].value;
        let type = typeList[i].value;

        let costPerBed = 0;

        if (type === "elegant") costPerBed = 1500;
        if (type === "elite") costPerBed = 3000;
        if (type === "wifi") costPerBed = 5000;

        total += beds * costPerBed;
    }

    document.getElementById("result").innerHTML =
    "💰 Total Estimate<br><strong>₹" + total.toLocaleString() + "</strong>";
}

window.onload = addRow;