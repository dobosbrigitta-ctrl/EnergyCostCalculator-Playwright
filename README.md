# EnergyCostCalculator – Automated Testing

## Project Overview

This project contains automated tests for the EnergyCostCalculator REST API using Playwright.

I created the tests to check how the API handles calculation requests, validates input data and returns calculation results. I also added basic browser tests to practise UI automation and cross-browser testing.

## Technologies Used

- Playwright Test 1.66
- TypeScript
- Node.js
- ASP.NET Core / .NET 10
- REST API
- JSON
- HTML Test Report

## What I Tested

### API Testing

I created 15 API test cases for the `/api/EnergyCost/calculate` endpoint.

The tests cover:

- Valid calculation requests
- Correct calculation results
- HTTP response status codes
- Zero and negative consumption values
- Minimum and maximum allowed consumption
- Invalid country codes
- Missing required fields
- Invalid energy types
- Unsupported tariffs
- Different country-specific tariffs

The tests include both valid and invalid requests. I also check selected values in the JSON responses to verify that the calculations are correct.

### UI Testing

I created two basic browser tests using the official Playwright website.

The tests check:

- Whether the page title contains the expected text
- Whether the Get started link works
- Whether the Installation heading is displayed

### Cross-Browser Testing

The UI tests are configured to run in three browser engines:

- Chromium
- Firefox
- WebKit

**Known Limitation**

- The test for a missing energy type is not passing yet.
- This validation issue is still unresolved and will be addressed in a future update.

