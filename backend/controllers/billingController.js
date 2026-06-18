const connectDB = require('../db');

async function createBill(req, res) {

    res.send('Billing API Working');
}

async function generateBill(req, res) {

    let connection;

    try {

        const { customer_id, customer_name, items } = req.body;

        connection = await connectDB();

        let finalCustomerId = customer_id;

if (!customer_id && customer_name) {

    const result =
        await connection.execute(
            `
            SELECT NVL(MAX(customer_id),0)+1
            FROM customer
            `
        );

    finalCustomerId =
        result.rows[0][0];

    await connection.execute(
        `
        INSERT INTO customer
        (
            customer_id,
            customer_name
        )
        VALUES
        (
            :id,
            :name
        )
        `,
        {
            id: finalCustomerId,
            name: customer_name
        }
    );
}

        for (const item of items) {


            await connection.execute(
                `
                    INSERT INTO bill
                    (
                        bill_id,
                        customer_id,
                        customer_name,
                        medicine_id,
                        quantity,
                        total_amount
                    )
                    VALUES
                    (
                        bill_seq.NEXTVAL,
                        :customer_id,
                        :customer_name,
                        :medicine_id,
                        :quantity,
                        :total_amount
                    )
                    `,
                    {
                        customer_id: finalCustomerId,
                        customer_name,
                        medicine_id: item.medicine_id,
                        quantity: item.quantity,
                        total_amount: item.subtotal
                    },
                    {
                        autoCommit: true
                    }
                                );
        }

        await connection.commit();

        res.send('Bill Generated Successfully');

    } catch(err) {

        console.error(err);

        res.status(500)
            .send(err.message);

    } finally {

        if(connection) {
            await connection.close();
        }
    }
}
module.exports = {
    createBill,
    generateBill
};