let amt = document.getElementById("amount");
let selectcurrency = document.getElementById("currency");
let btn = document.getElementById("convert");
let displaycurrency = document.getElementById("display");

btn.addEventListener("click", () => {
    let amount = amt.value;
    let currency = selectcurrency.value;

    if (amount == "" || currency == "" ){
        alert("input amount or currency");
    }else{
        let rate = 0;
        let result = 0;
        switch (currency) {
            case "USD":
                rate = 1400;
                result = amount / rate
                
                break;

            case "EURO":
                rate = 1250;
                result = amount / rate
                
                break;

            case "GBP":
                rate = 1700;
                result = amount / rate
                
                break;
        
        }
        display.innerHTML = `<h2>1 ${currency} to NGN ${rate} </h2>
        <h2>&#8358;${amount} = ${result.toFixed(2)} ${currency}</h2>`
    }
    

})