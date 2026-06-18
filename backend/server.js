const express = require('express');
const cors = require('cors');
const path = require('path');

const medicineRoutes = require('./routes/medicines');
const customerRoutes = require('./routes/customers');
const billingRoutes = require('./routes/billing');
const purchaseRoutes = require('./routes/purchase');


const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(
    path.join(__dirname, '../frontend')
));

app.use('/api/medicines', medicineRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/purchase-orders', purchaseRoutes);

app.get('/', (req, res) => {
     res.sendFile(
        path.join(__dirname,
        '../frontend/index.html')
    );
});

app.get('/medicines', (req, res) => {

    res.sendFile(
        path.join(__dirname,
        '../frontend/medicines.html')
    );
});

app.get('/billing', (req, res) => {
    res.sendFile(
        path.join(__dirname,
        '../frontend/billing.html')
    );
});

app.get('/purchase', (req, res) => {
    res.sendFile(
        path.join(__dirname,
        '../frontend/purchase-orders.html')
    );
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});