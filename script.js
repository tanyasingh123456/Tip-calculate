    let button = document.getElementById("btn");
    let reset = document.getElementById("reset");
    let shown = document.getElementById("show");

    button.addEventListener("click", (e) => {
        e.preventDefault();

        let amount = Number(document.getElementById("useramount").value);
        let tips = Number(document.getElementById("usertips").value);
        let peoples = Number(document.getElementById("userpeople").value);

        if (amount <= 0 || peoples <= 0) {
            alert("Please enter amount and people");
            return; 
        }

        let perPersonTip = (amount * tips / 100) / peoples;
        let perPersonAmount = (amount / peoples) + perPersonTip;

        shown.textContent = `Tip per person: ₹${perPersonTip.toFixed(2)} | Total per person: ₹${perPersonAmount.toFixed(2)}`;
    });

    reset.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("useramount").value = "";
        document.getElementById("userpeople").value = "";
        document.getElementById("usertips").value = "Select-Tips";
        shown.textContent = "";
    });
