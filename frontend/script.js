// =========================================
// PHARMACY MANAGEMENT SYSTEM SCRIPT
// =========================================

// =========================================
// API BASE URL
// =========================================

const BASE_URL = 'http://localhost:3000/api';

let editingMedicineId = null;
let medicinesData = [];
let billItems = [];

// =========================================
// FETCH ALL MEDICINES
// =========================================

async function fetchMedicines() {

    try {

        const response = await fetch(`${BASE_URL}/medicines`);

        const medicines = await response.json();

        console.log('Medicines:', medicines);

        displayMedicines(medicines);
        updateMedicineCount(medicines);
        updateLowStockCount(medicines);
        updateExpiryCount(medicines);

    } catch (error) {

        console.error('Error fetching medicines:', error);
    }
}

function updateMedicineCount(medicines) {

    const totalMedicines =
        document.getElementById('totalMedicines');

    if (!totalMedicines) return;

    totalMedicines.textContent = medicines.length;
}

function updateLowStockCount(medicines) {

    const lowStockElement =
        document.getElementById('lowStockCount');

    if (!lowStockElement) return;

    let count = 0;

    medicines.forEach((medicine) => {

        // stock_quantity is index 6
        if (medicine[6] < 20) {
            count++;
        }
    });

    lowStockElement.textContent = count;
}

function updateExpiryCount(medicines) {

    const expiryElement =
        document.getElementById('expiryCount');

    if (!expiryElement) return;

    let count = 0;

    const today = new Date();

    medicines.forEach((medicine) => {

        const expiryDate = medicine[5];

        if (!expiryDate) return;

        const expiry = new Date(expiryDate);

        const diffDays =
            (expiry - today) / (1000 * 60 * 60 * 24);

        // Expiring within next 30 days
        if (diffDays >= 0 && diffDays <= 30) {
            count++;
        }
    });

    expiryElement.textContent = count;
}

// =========================================
// DISPLAY MEDICINES IN TABLE
// =========================================

function displayMedicines(medicines) {

    const tableBody = document.getElementById('medicineTableBody');

    if (!tableBody) return;

    tableBody.innerHTML = '';

    medicines.forEach((medicine) => {

        const row = document.createElement('tr');

        row.className = 'border-b hover:bg-gray-50 transition duration-200';

        row.innerHTML = `
        <td class="p-4">${medicine[0]}</td>
        <td class="p-4 font-semibold">${medicine[1]}</td>
        <td class="p-4">${medicine[2]}</td>
        <td class="p-4">${medicine[3]}</td>
        <td class="p-4">₹${medicine[4]}</td>

        <td class="p-4">${medicine[6]}</td>

        <td class="p-4">
            ${medicine[5] ?
                new Date(medicine[5]).toLocaleDateString('en-IN')
                : 'N/A'}
        </td>

        <td class="p-4">
            <button
                onclick="editMedicine(
                    ${medicine[0]},
                    '${medicine[1]}',
                    '${medicine[2]}',
                    '${medicine[3]}',
                    ${medicine[4]},
                    '${medicine[5] || ''}',
                    ${medicine[6]},
                    ${medicine[7]}
                )"
                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl">
                Edit
            </button>
            <button
                onclick="deleteMedicine(${medicine[0]})"
                class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl">
                Delete
            </button>
        </td>
    `;

        tableBody.appendChild(row);
    });
}

// =========================================
// ADD NEW MEDICINE
// =========================================

async function addMedicine() {

    try {

        const medicine = {
            medicine_id: document.getElementById('medicine_id').value,
            name: document.getElementById('name').value,
            category: document.getElementById('category').value,
            brand: document.getElementById('brand').value,
            price: document.getElementById('price').value,
            stock_quantity: document.getElementById('stock_quantity').value,
            supplier_id: document.getElementById('supplier_id').value,
            expiry_date: document.getElementById('expiry_date').value
        };

        const response = await fetch(`${BASE_URL}/medicines`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(medicine)
        });

        const result = await response.text();

        alert(result);

        clearMedicineForm();

        fetchMedicines();

    } catch (error) {

        console.error('Error adding medicine:', error);
    }
}

// =========================================
// DELETE MEDICINE
// =========================================

async function deleteMedicine(id) {

    try {

        const confirmDelete = confirm(
            'Are you sure you want to delete this medicine?'
        );

        if (!confirmDelete) return;

        await fetch(`${BASE_URL}/medicines/${id}`, {
            method: 'DELETE'
        });

        alert('Medicine Deleted Successfully');

        fetchMedicines();

    } catch (error) {

        console.error('Error deleting medicine:', error);
    }
}

function editMedicine(
    id,
    name,
    category,
    brand,
    price,
    expiry_date,
    stock_quantity,
    supplier_id
) {

    editingMedicineId = id;

    document.getElementById('medicine_id').value = id;
    document.getElementById('name').value = name;
    document.getElementById('category').value = category;
    document.getElementById('brand').value = brand;
    document.getElementById('price').value = price;
    document.getElementById('stock_quantity').value = stock_quantity;
    document.getElementById('supplier_id').value = supplier_id;

    if (expiry_date) {
        document.getElementById('expiry_date').value =
            expiry_date.split('T')[0];
    }

    document.getElementById('saveBtn').innerText =
        'Update Medicine';
}

async function saveMedicine() {

    if (editingMedicineId === null) {

        await addMedicine();

        return;
    }

    const medicine = {
        name: document.getElementById('name').value,
        category: document.getElementById('category').value,
        brand: document.getElementById('brand').value,
        price: document.getElementById('price').value,
        expiry_date: document.getElementById('expiry_date').value,
        stock_quantity: document.getElementById('stock_quantity').value,
        supplier_id: document.getElementById('supplier_id').value
    };

    const response = await fetch(
    `${BASE_URL}/medicines/${editingMedicineId}`,
    {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(medicine)
    }
);

const result = await response.text();

console.log("Status:", response.status);
console.log("Response:", result);

alert(result);

    editingMedicineId = null;

    clearMedicineForm();

    document.getElementById('saveBtn').innerText =
        'Save Medicine';

    fetchMedicines();
}

// =========================================
// CLEAR FORM
// =========================================

function clearMedicineForm() {

    document.getElementById('medicine_id').value = '';
    document.getElementById('name').value = '';
    document.getElementById('category').value = '';
    document.getElementById('brand').value = '';
    document.getElementById('price').value = '';
    document.getElementById('stock_quantity').value = '';
    document.getElementById('supplier_id').value = '';
}

// =========================================
// SEARCH MEDICINE
// =========================================

function searchMedicine() {

    const searchInput = document
        .getElementById('searchInput')
        .value
        .toLowerCase();

    const rows = document.querySelectorAll('#medicineTableBody tr');

    rows.forEach((row) => {

        const medicineName = row.children[1]
            .textContent
            .toLowerCase();

        if (medicineName.includes(searchInput)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

async function loadMedicinesDropdown() {

    const response =
        await fetch(`${BASE_URL}/medicines`);

    medicinesData =
        await response.json();

    const dropdown =
        document.getElementById('medicine_id');

    dropdown.innerHTML =
        '<option value="">Select Medicine</option>';

    medicinesData.forEach((medicine) => {

        dropdown.innerHTML += `
            <option value="${medicine[0]}">
                ${medicine[1]}
            </option>
        `;
    });
}

function addMedicineToBill() {
    
    const medicineId =
    document.getElementById('medicine_id').value;
    
    const quantity =
    parseInt(
        document.getElementById('quantity').value
    );
    console.log("Medicine ID:", medicineId);
    console.log("Quantity:", quantity);
    console.log("Medicines Data:", medicinesData);
    
    if (!medicineId || !quantity) {

        alert('Select medicine and quantity');

        return;
    }

    const medicine =
        medicinesData.find(
            m => m[0] == medicineId
        );

    const price = medicine[4];

    const subtotal =
        price * quantity;

    billItems.push({
        medicine_id: medicineId,
        medicine_name: medicine[1],
        price,
        quantity,
        subtotal
    });

    renderBillTable();

    updateBillSummary();
}

function renderBillTable() {

    const tableBody =
        document.getElementById(
            'billTableBody'
        );

    tableBody.innerHTML = '';

    billItems.forEach((item, index) => {

        tableBody.innerHTML += `
            <tr class="border-b">

                <td class="p-4">
                    ${item.medicine_name}
                </td>

                <td class="p-4">
                    ₹${item.price}
                </td>

                <td class="p-4">
                    ${item.quantity}
                </td>

                <td class="p-4">
                    ₹${item.subtotal}
                </td>

                <td class="p-4">
                    <button
                        onclick="removeBillItem(${index})"
                        class="bg-red-500 text-white px-4 py-2 rounded-lg">

                        Remove

                    </button>
                </td>

            </tr>
        `;
    });
}

function removeBillItem(index) {

    billItems.splice(index, 1);

    renderBillTable();

    updateBillSummary();
}

function updateBillSummary() {

    let subtotal = 0;

    billItems.forEach(item => {

        subtotal += item.subtotal;
    });

    const gst = subtotal * 0.05;

    const total = subtotal + gst;

    console.log("Subtotal:", subtotal);
    console.log("GST:", gst);
    console.log("Total:", total);

    document.getElementById('itemCount').textContent = billItems.length;

    document.getElementById(
        'subtotal'
    ).textContent =
        `₹${subtotal}`;

    document.getElementById(
        'gst'
    ).textContent =
        `₹${gst}`;

    document.getElementById(
        'totalAmount'
    ).textContent =
        `₹${total}`;
}

// =========================================
// GENERATE BILL
// =========================================

async function generateBill(req) {

    const customerId =
    document.getElementById(
        'customer_id'
    ).value;

    const customerName =
    document.getElementById(
        'customer_name'
    ).value;

    const response =
        await fetch(
            `${BASE_URL}/billing/generate`,
            {
                method: 'POST',

                headers: {
                    'Content-Type':
                        'application/json'
                },

                body: JSON.stringify({
                    customer_id: customerId,
                    customer_name: customerName,
                    items: billItems
                })
            }
        );

    const result =
        await response.text();

    alert(result);
    console.log(result);

    billItems = [];

    renderBillTable();

    updateBillSummary();
}

async function loadPurchaseOrders() {

    const response =
        await fetch(
            `${BASE_URL}/purchase-orders`
        );

    const orders =
        await response.json();

    console.log(orders);

    const pending =
    orders.filter(
        order => order[5] === 'PENDING'
    ).length;

    const approved =
        orders.filter(
            order => order[5] === 'APPROVED'
        ).length;

    document.getElementById(
        'pendingOrders'
    ).textContent = pending;

    document.getElementById(
        'approvedOrders'
    ).textContent = approved;

    const table =
        document.getElementById(
            'purchaseOrderTable'
        );

    table.innerHTML = '';

    orders.forEach(order => {

        table.innerHTML += `
        <tr class="border-b hover:bg-gray-50">

            <td class="p-4">${order[0]}</td>

            <td class="p-4 font-semibold">
                ${order[1]}
            </td>

            <td class="p-4">
                ${order[2]}
            </td>

            <td class="p-4">
                ${order[3]}
            </td>

            <td class="p-4">
                ${
                    new Date(order[4])
                    .toLocaleDateString('en-IN')
                }
            </td>

            <td class="p-4">

                <span class="
                    bg-yellow-100
                    text-yellow-700
                    px-3
                    py-1
                    rounded-full">

                    ${order[5]}

                </span>

            </td>

        </tr>
        `;
    });
}

let customersData = [];

async function loadCustomers() {

    const response =
        await fetch(
            `${BASE_URL}/customers`
        );

    customersData =
        await response.json();

    console.log(customersData);

    const dropdown =
        document.getElementById(
            'customer_id'
        );

    if (!dropdown) return;

    dropdown.addEventListener(
        'change',
        function() {

            const customer =
                customersData.find(
                    c => c[0] == this.value
                );

            document.getElementById(
                'customer_name'
            ).value =
                customer
                ? customer[1]
                : '';
        }
    );

    dropdown.innerHTML =
        '<option value="">Walk-In Customer</option>';

    customersData.forEach(customer => {

        dropdown.innerHTML += `
            <option value="${customer[0]}">
                ${customer[1]}
            </option>
        `;
    });
}


// =========================================
// PAGE LOAD EVENTS
// =========================================

window.onload = () => {

    if (document.getElementById('medicineTableBody')) {
        fetchMedicines();
    }

    if (document.getElementById('medicine_id')) {
        loadMedicinesDropdown();
        loadCustomers();
    }
    if (document.getElementById('purchaseOrderTable')) {
        loadPurchaseOrders();
    }

};