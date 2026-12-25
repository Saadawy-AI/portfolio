# SQL query tuning example (training exercise)

This is a representative SQL Server example to explain the query-tuning approach in an interview. It is **not claimed to be the exact query used in DEPI exercises**, and it does not prove a 30–40% improvement by itself. Only quote a measured percentage when the original query, dataset, execution plan, and before/after timings are available.

## Scenario

Assume a sales fact table named `dbo.FactSales` with:

- `OrderDate` (`date` or `datetime`)
- `NetAmount` (numeric)

The report aggregates monthly sales for a single calendar year.

## Before: non-SARGable date predicate

```sql
SELECT
    YEAR(OrderDate) AS SalesYear,
    MONTH(OrderDate) AS SalesMonth,
    SUM(NetAmount) AS MonthlySales
FROM dbo.FactSales
WHERE YEAR(OrderDate) = 2025
GROUP BY
    YEAR(OrderDate),
    MONTH(OrderDate)
ORDER BY
    SalesYear,
    SalesMonth;
```

Applying `YEAR()` to the filtered column can prevent SQL Server from using a normal index seek on `OrderDate` for the year predicate. The engine may need to evaluate the expression for many rows.

## After: use a SARGable half-open date range

```sql
DECLARE @StartDate date = '20250101';
DECLARE @EndDate   date = '20260101';

SELECT
    YEAR(OrderDate) AS SalesYear,
    MONTH(OrderDate) AS SalesMonth,
    SUM(NetAmount) AS MonthlySales
FROM dbo.FactSales
WHERE OrderDate >= @StartDate
  AND OrderDate <  @EndDate
GROUP BY
    YEAR(OrderDate),
    MONTH(OrderDate)
ORDER BY
    SalesYear,
    SalesMonth;
```

The range predicate leaves the indexed column unwrapped and uses an exclusive upper bound. That safely includes all times on December 31 when `OrderDate` is a `datetime`.

## Index option (only after checking existing indexes)

```sql
CREATE INDEX IX_FactSales_OrderDate
ON dbo.FactSales (OrderDate)
INCLUDE (NetAmount);
```

Do not create this index automatically. Check existing indexes, table size, selectivity, write overhead, and the actual execution plan first.

## How to measure fairly

Run both versions against the same unchanged dataset and the same parameter range. In SQL Server Management Studio:

1. Enable **Include Actual Execution Plan**.
2. Capture `SET STATISTICS IO, TIME ON` output for both queries.
3. Compare logical reads, CPU time, elapsed time, and the plan operators.
4. Repeat the test to reduce cache and one-off noise, and verify both queries return identical results.

```sql
SET STATISTICS IO ON;
SET STATISTICS TIME ON;
-- Run one query version, record results, then run the other.
SET STATISTICS IO OFF;
SET STATISTICS TIME OFF;
```

The CV and portfolio correctly describe the historical 30–40% figure as an improvement observed **in training exercises**. This sample shows a defensible optimization pattern; it should not be presented as the measured source of that percentage.
