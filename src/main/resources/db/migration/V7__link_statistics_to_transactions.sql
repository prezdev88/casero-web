-- Legacy rows without a reliable match must keep their original values.
ALTER TABLE statistic ADD COLUMN transaction_id BIGINT;

-- Match complete groups only. Repeated rows are interchangeable only when
-- their sale classification and item count also agree.
WITH movements AS (
    SELECT id, type, date, amount, item_count,
           COUNT(*) OVER bucket AS total,
           ROW_NUMBER() OVER (bucket ORDER BY id) AS position
    FROM transaction
    WINDOW bucket AS (PARTITION BY type, date, amount, item_count)
), statistics AS (
    SELECT id, type, date, amount, items_count,
           COUNT(*) OVER bucket AS total,
           COUNT(*) OVER (PARTITION BY type, date, amount, items_count, sale_type) AS equivalent,
           ROW_NUMBER() OVER (bucket ORDER BY id) AS position
    FROM statistic
    WINDOW bucket AS (PARTITION BY type, date, amount, items_count)
)
UPDATE statistic s
SET transaction_id = m.id
FROM statistics a
JOIN movements m ON m.type = a.type
                AND m.date = a.date
                AND m.amount = a.amount
                AND m.item_count IS NOT DISTINCT FROM a.items_count
                AND m.total = a.total
                AND m.position = a.position
WHERE s.id = a.id AND a.total = a.equivalent;

ALTER TABLE statistic
    ADD CONSTRAINT uq_statistic_transaction UNIQUE (transaction_id),
    ADD CONSTRAINT fk_statistic_transaction FOREIGN KEY (transaction_id)
        REFERENCES transaction (id) ON DELETE CASCADE;
