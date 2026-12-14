
import { test, expect } from '@playwright/test';

// Test 1: Verify that the API returns HTTP 200 for a valid request
test('API returns 200 for valid calculation request', async ({ request }) => {

    // Send a POST request to the API endpoint
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Electricity',
            consumptionKwh: 250,
            pricePerKwh: 0.12
        }
    });

    // Verify that the response status is 200 OK
    expect(response.status()).toBe(200);
});


// Test 2: Verify that the API returns the correct calculation result
test('API returns correct calculation result', async ({ request }) => {

    // Send a POST request to the API endpoint
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Electricity',
            consumptionKwh: 250,
            pricePerKwh: 0.12
        }
    });

    // Verify that the response status is 200 OK
    expect(response.status()).toBe(200);

    // Convert the JSON response into a JavaScript object
    const responseBody = await response.json();

    // Verify the calculation result and returned data
    expect(responseBody.totalCost).toBe(30);
    expect(responseBody.currency).toBe('EUR');
    expect(responseBody.countryCode).toBe('FI');
});
