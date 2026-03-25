function toggleSidebar(){
    let sidebar = document.getElementById("sidebar");
    let overlay = document.getElementById("overlay");

    sidebar.classList.toggle("active");

    if(sidebar.classList.contains("active")){
        overlay.style.display = "block";
    } else {
        overlay.style.display = "none";
    }
}

function closeSidebar(){
    document.getElementById("sidebar").classList.remove("active");
    document.getElementById("overlay").style.display = "none";
}

// CLOSE SIDEBAR WHEN CLICKING OUTSIDE
document.addEventListener("click", function (event) {
    let sidebar = document.getElementById("sidebar");
    let menuIcon = document.querySelector(".menu-icon");

    if (
        sidebar &&
        !sidebar.contains(event.target) &&
        !menuIcon.contains(event.target)
    ) {
        sidebar.classList.remove("active");
    }
});

// GOLD RATE + CHART
document.addEventListener("DOMContentLoaded", () => {
    let rate = document.getElementById("goldRate");

    if (rate) {
        rate.innerText = 6200;
    }

    let ctx = document.getElementById("chart");

    if (ctx) {
        new Chart(ctx, {
            type: "bar",
            data: {
                labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
                datasets: [
                    {
                        label: "Sales",
                        data: [10000, 20000, 15000, 30000, 25000],
                    },
                ],
            },
        });
    }
});

function addCustomer(){
    let table = document.getElementById("customerTable");
    let row = table.insertRow();

    row.insertCell(0).innerText = name.value;
    row.insertCell(1).innerText = item.value;
    row.insertCell(2).innerText = weight.value;
    row.insertCell(3).innerText = price.value;
}

function searchCustomer(){
    let input = document.querySelector("input").value.toLowerCase();
    let rows = document.getElementById("customerTable").rows;

    for(let i=1;i<rows.length;i++){
        let text = rows[i].innerText.toLowerCase();
        rows[i].style.display = text.includes(input) ? "" : "none";
    }
}


function addItem(){
    let name = document.getElementById("itemName").value;
    let category = document.getElementById("category").value;
    let weight = document.getElementById("weight").value;
    let price = document.getElementById("price").value;

    let list = document.getElementById("itemList");

    let li = document.createElement("li");
    li.innerText = `${name} | ${category} | ${weight}g | ₹${price}`;

    list.appendChild(li);
}

function toggleSidebar(){
    let sidebar = document.getElementById("sidebar");
    let overlay = document.getElementById("overlay");

    sidebar.classList.toggle("active");

    overlay.style.display = sidebar.classList.contains("active") ? "block" : "none";
}

function closeSidebar(){
    document.getElementById("sidebar").classList.remove("active");
    document.getElementById("overlay").style.display = "none";
}