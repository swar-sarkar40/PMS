const connectDB =require("../db");

async function getPurchaseOrders(
    req,
    res
) {

    const connection =
        await connectDB();

    const result =
        await connection.execute(
            `
            SELECT
            p.po_id,
            m.name,
            s.supplier_name,
            p.quantity,
            p.order_date,
            p.status
        FROM purchase_order p
        JOIN medicine m
        ON p.medicine_id = m.medicine_id
        JOIN supplier s
        ON p.supplier_id = s.supplier_id
        ORDER BY p.po_id DESC
            `
        );

    res.json(result.rows);
}

module.exports={
    getPurchaseOrders
};