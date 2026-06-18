const oracledb = require('oracledb');

async function connectDB() {
    try {
        const connection = await oracledb.getConnection({
            user: 'user',
            password: 'password',
            connectString: 'localhost:1521/XEPDB1'
        });
        

        console.log('Oracle Database Connected');
        const result = await connection.execute(
      `SELECT sys_context('USERENV', 'CON_NAME') AS current_container FROM dual`
    );
    console.log('Connected Container:', result.rows[0][0]);
        return connection;

    } catch (err) {
        console.error(err);
    }
}

module.exports = connectDB;