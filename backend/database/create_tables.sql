CREATE TABLE purchase_order (
    po_id NUMBER PRIMARY KEY,
    medicine_id NUMBER,
    supplier_id NUMBER,
    quantity NUMBER,
    order_date DATE DEFAULT SYSDATE,
    status VARCHAR2(20),

    FOREIGN KEY (medicine_id)
        REFERENCES medicine(medicine_id),

    FOREIGN KEY (supplier_id)
        REFERENCES supplier(supplier_id)
);

CREATE TABLE customer (
    customer_id NUMBER PRIMARY KEY,
    customer_name VARCHAR2(100) NOT NULL,
    phone_number VARCHAR2(15),
    email VARCHAR2(100),
    address VARCHAR2(200)
);

CREATE TABLE pharmacist (
    pharmacist_id NUMBER PRIMARY KEY,
    username VARCHAR2(50) UNIQUE,
    password VARCHAR2(100),
    full_name VARCHAR2(100)
);