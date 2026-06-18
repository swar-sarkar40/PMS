--- auto-update the stock
CREATE OR REPLACE TRIGGER trg_update_stock
AFTER INSERT ON bill
FOR EACH ROW
BEGIN

    UPDATE medicine
    SET stock_quantity =
        stock_quantity - :NEW.quantity
    WHERE medicine_id =
        :NEW.medicine_id;

END;
/

--- check for negative stock

CREATE OR REPLACE TRIGGER trg_check_stock
BEFORE INSERT ON bill
FOR EACH ROW

DECLARE
    v_stock NUMBER;

BEGIN

    SELECT stock_quantity
    INTO v_stock
    FROM medicine
    WHERE medicine_id =
          :NEW.medicine_id;

    IF v_stock < :NEW.quantity THEN

        RAISE_APPLICATION_ERROR(
            -20001,
            'Insufficient Stock'
        );

    END IF;

END;
/

--- Auto Purchase Order 

CREATE OR REPLACE TRIGGER trg_auto_purchase_order
AFTER UPDATE OF stock_quantity ON medicine
FOR EACH ROW

BEGIN

    IF :NEW.stock_quantity < 20 THEN

        INSERT INTO purchase_order
        (po_id,medicine_id,supplier_id,quantity,order_date,status )
        VALUES(po_seq.NEXTVAL,:NEW.medicine_id,:NEW.supplier_id,100,SYSDATE,'PENDING');
    END IF;

END;
/