const MENU_PRICES = {
    kopi: 15000,
    teh: 10000,
    roti: 12000
};

const MEMBER_DISCOUNT = 0.10;

function getMenu() {
    return document.getElementById("menu").value;
}

function getQuantity() {
    return parseInt(document.getElementById("quantity").value);
}

function getCustomerType() {
    return document.getElementById("customerType").value;
}

function calculateTotal(menu, quantity) {
    return MENU_PRICES[menu] * quantity;
}

function applyDiscount(total, customerType) {
    return customerType === "member"
        ? total * (1 - MEMBER_DISCOUNT)
        : total;
}

function displayResult(total) {
    document.getElementById("result").innerHTML =
        `Total Bayar: Rp ${total.toLocaleString()}`;
}

function calculateOrder() {
    const menu = getMenu();
    const quantity = getQuantity();
    const customerType = getCustomerType();

    let total = calculateTotal(menu, quantity);
    total = applyDiscount(total, customerType);

    displayResult(total);
}