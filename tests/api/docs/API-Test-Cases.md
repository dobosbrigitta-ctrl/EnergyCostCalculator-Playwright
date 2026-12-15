
# EnergyCostCalculator – API Test Cases

## 1. Overview

This document describes the API test cases created for the EnergyCostCalculator application using Playwright.

The tests cover valid and invalid calculation requests sent to the REST API.

**Application:** EnergyCostCalculator  
**Endpoint:** `POST /api/EnergyCost/calculate`  
**Local URL:** `http://localhost:5044`  
**Test framework:** Playwright  
**Language:** JavaScript


## 2. Test Environment

- **Operating system:** Windows
- **IDE:** Visual Studio Code
- **Runtime:** .NET 10
- **API server:** ASP.NET Core
- **API port:** 5044
- **Test execution:** Playwright Test Runner
- **Command:** `npx playwright test`


## 3. Test Cases

### TC-01 – Valid calculation request

- **Purpose:** Check whether the API accepts a valid calculation request.
- **Input:** Finland, Electricity, 250 kWh, 0.12 EUR/kWh.
- **Expected result:** HTTP 200 OK.

### TC-02 – Calculation result validation

- **Purpose:** Check whether the API returns the correct calculation result.
- **Input:** Finland, Electricity, 250 kWh, 0.12 EUR/kWh.
- **Expected result:**
  - HTTP 200 OK
  - Total cost: 30
  - Currency: EUR
  - Country code: FI

### TC-03 – Zero consumption

- **Purpose:** Check how the API handles zero energy consumption.
- **Input:** 0 kWh.
- **Expected result:** HTTP 400 Bad Request.

### TC-04 – Negative consumption

- **Purpose:** Check whether negative consumption values are rejected.
- **Input:** -10 kWh.
- **Expected result:** HTTP 400 Bad Request.

### TC-05 – Consumption above the maximum limit

- **Purpose:** Check whether the API rejects consumption values exceeding the maximum allowed limit.
- **Input:** 1,000,000,001 kWh.
- **Expected result:** HTTP 400 Bad Request.

### TC-06 – Maximum allowed consumption

- **Purpose:** Check whether the API accepts the maximum allowed consumption value.
- **Input:** 1,000,000,000 kWh.
- **Expected result:** HTTP 200 OK.


## 4. Test Execution Results

The Playwright test suite was executed locally.

**Execution results:**

- Total tests: 21
- Passed: 21
- Failed: 0
- Workers: 4
- Execution time: 16.6 seconds

**Result:** All 21 tests passed successfully.

