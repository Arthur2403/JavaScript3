const shoppingList = [
    { name: "Milk", quantity: 2, bought: false },
    { name: "Bread", quantity: 1, bought: true },
    { name: "Apples", quantity: 5, bought: false },
    { name: "Eggs", quantity: 10, bought: true },
];

function showShoppingList(list) {
    const sortedList = [...list].sort((a, b) => Number(a.bought) - Number(b.bought));
    sortedList.forEach((item) => {
        const status = item.bought ? "Bought" : "Not bought";
        console.log(`${item.name} - ${item.quantity} pcs [${status}]`);
    });
}

function addPurchase(list, name, quantity, bought = false) {
    const existingItem = list.find(
        (item) => item.name.toLowerCase() === name.toLowerCase()
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        list.push({ name, quantity, bought });
    }
}

function buyItem(list, name) {
    const item = list.find(
        (entry) => entry.name.toLowerCase() === name.toLowerCase()
    );
    if (item) {
        item.bought = true;
    }
}

console.log("Task 1");
showShoppingList(shoppingList);
addPurchase(shoppingList, "Milk", 1);
addPurchase(shoppingList, "Cheese", 1);
buyItem(shoppingList, "Apples");
showShoppingList(shoppingList);

const receipt = [
    { name: "Coffee", quantity: 2, pricePerUnit: 6.5 },
    { name: "Sandwich", quantity: 1, pricePerUnit: 8.0 },
    { name: "Juice", quantity: 3, pricePerUnit: 3.2 },
];

function printReceipt(items) {
    console.log("Task 2");
    items.forEach((item) => {
        const total = (item.quantity * item.pricePerUnit).toFixed(2);
        console.log(
            `${item.name}: ${item.quantity} x ${item.pricePerUnit.toFixed(2)} = ${total}`
        );
    });
}

function getTotalAmount(items) {
    return items.reduce((sum, item) => sum + item.quantity * item.pricePerUnit, 0);
}

function getMostExpensiveItem(items) {
    if (items.length === 0) {
        return null;
    }
    return items.reduce((maxItem, currentItem) => {
        const currentTotal = currentItem.quantity * currentItem.pricePerUnit;
        const maxTotal = maxItem.quantity * maxItem.pricePerUnit;
        return currentTotal > maxTotal ? currentItem : maxItem;
    });
}

function getAverageItemPrice(items) {
    if (items.length === 0) {
        return 0;
    }
    const totalAmount = getTotalAmount(items);
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    return totalQuantity === 0 ? 0 : totalAmount / totalQuantity;
}

printReceipt(receipt);
console.log("Total amount:", getTotalAmount(receipt).toFixed(2));
console.log("Most expensive item:", getMostExpensiveItem(receipt));
console.log("Average item price:", getAverageItemPrice(receipt).toFixed(2));

const cssStyles = [
    { name: "color", value: "darkblue" },
    { name: "font-size", value: "20px" },
    { name: "text-align", value: "center" },
    { name: "text-decoration", value: "underline" },
];

function writeStyledText(styles, text) {
    const styleString = styles
        .map((style) => `${style.name}: ${style.value};`)
        .join(" ");
    document.write(`<p style="${styleString}">${text}</p>`);
}

console.log("Task 3");
writeStyledText(cssStyles, "Hello, styled world!");

const classrooms = [
    { name: "Room 101", seats: 15, department: "Computer Science" },
    { name: "Room 204", seats: 12, department: "Mathematics" },
    { name: "Room 105", seats: 20, department: "Computer Science" },
    { name: "Room 302", seats: 10, department: "Physics" },
];

function showAllClassrooms(list) {
    list.forEach((room) => {
        console.log(
            `${room.name} | Seats: ${room.seats} | Department: ${room.department}`
        );
    });
}

function showClassroomsByDepartment(list, departmentName) {
    const filtered = list.filter(
        (room) => room.department.toLowerCase() === departmentName.toLowerCase()
    );
    showAllClassrooms(filtered);
}

function showClassroomsForGroup(list, group) {
    const suitable = list.filter(
        (room) =>
            room.seats >= group.students &&
            room.department.toLowerCase() === group.department.toLowerCase()
    );
    showAllClassrooms(suitable);
}

function sortClassroomsBySeats(list) {
    return [...list].sort((a, b) => a.seats - b.seats);
}

function sortClassroomsByName(list) {
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
}

console.log("Task 4");
showAllClassrooms(classrooms);

showClassroomsByDepartment(classrooms, "Computer Science");

const studentGroup = {
    name: "CS-21",
    students: 14,
    department: "Computer Science",
};
showClassroomsForGroup(classrooms, studentGroup);

showAllClassrooms(sortClassroomsBySeats(classrooms));

showAllClassrooms(sortClassroomsByName(classrooms));