const connectDB = require('../db');

async function getCustomers(req, res) {

    let connection;

    try {

        connection = await connectDB();

        const result = await connection.execute(
            `SELECT * FROM customer`
        );

        res.json(result.rows);

    } catch (err) {

        console.error(err);

        res.status(500).send('Error fetching customers');

    } finally {

        if (connection) {
            await connection.close();
        }
    }
}

module.exports = {
    getCustomers
};