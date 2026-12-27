-- Production adult registration total: ₹50 marathon fee + ₹2 processing fee = ₹52.
UPDATE race_categories
SET fee_paise = 5200
WHERE category_id IN (1, 2)
  AND category_name IN ('Men', 'Women');
