function makeBarcode() {
    var data = document.getElementById("data").value;
    JsBarcode("#barcode", data, {
        format: "CODE128",
        lineColor: "rgba(1, 12, 12, 1)",
        width: 2,
        height: 60,
        displayValue: true
    });
}