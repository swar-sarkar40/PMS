const connectDB = require('../db');

async function getMedicines(req, res) {

    let connection;

    try {

        connection = await connectDB();

        const result = await connection.execute(
            `Select * from medicine order by medicine_id`
        );

        res.json(result.rows);

    } catch (err) {

        console.error(err);

        res.status(500).send('Error fetching medicines');

    } finally {

        if (connection) {
            await connection.close();
        }
    }
}

async function deleteMedicine(req, res) {

    let connection;

    try {

        const id = req.params.id;

        connection = await connectDB();

        await connection.execute(
            `DELETE FROM medicine
             WHERE medicine_id = :id`,
            [id],
            { autoCommit: true }
        );

        res.send('Medicine Deleted Successfully');

    } catch (err) {

        console.error(err);

        res.status(500).send('Error deleting medicine');

    } finally {

        if (connection) {
            await connection.close();
        }
    }
}

async function addMedicine(req, res) {

    let connection;

    try {

        const {
            medicine_id,
            name,
            category,
            brand,
            price,
            stock_quantity,
            supplier_id,
            expiry_date
        } = req.body;

        connection = await connectDB();

        await connection.execute(
            `INSERT INTO medicine
            (medicine_id, name, category, brand,
             price, expiry_date, stock_quantity, supplier_id)
             VALUES
            (:medicine_id, :name, :category,
             :brand, :price, :expiry_date ,:stock_quantity,
             :supplier_id)`,

            {
                medicine_id,
                name,
                category,
                brand,
                price,
                expiry_date: new Date(expiry_date),
                stock_quantity,
                supplier_id
            },

            { autoCommit: true }
        );

        res.send('Medicine Added Successfully');

    } catch (err) {

        console.error(err);

        res.status(500).send('Error adding medicine');

    } finally {

        if (connection) {
            await connection.close();
        }
    }
}

async function updateMedicine(req, res) {

    let connection;

    try {

        const id = req.params.id;

        const {
            name,
            category,
            brand,
            price,
            expiry_date,
            stock_quantity,
            supplier_id
        } = req.body;

        connection = await connectDB();

        await connection.execute(
            `UPDATE medicine
             SET
                name = :name,
                category = :category,
                brand = :brand,
                price = :price,
                expiry_date = :expiry_date,
                stock_quantity = :stock_quantity,
                supplier_id = :supplier_id
             WHERE medicine_id = :id`,
            {
                id,
                name,
                category,
                brand,
                price,
                expiry_date: new Date(expiry_date),
                stock_quantity,
                supplier_id
            },
            { autoCommit: true }
        );

        res.send('Medicine Updated Successfully');

    } catch (err) {

        console.error(err);
        res.status(500).send('Update Failed');

    } finally {

        if (connection) {
            await connection.close();
        }
    }
}

module.exports = {
    getMedicines,
    addMedicine,
    deleteMedicine,
    updateMedicine
};