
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
// Test 3: Verify that the API rejects zero consumption
test('API returns 400 for zero consumption', async ({ request }) => {

    // Send a POST request with zero consumption
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Electricity',
            consumptionKwh: 0
        }
    });

    // Verify that the API returns HTTP 400 Bad Request
    expect(response.status()).toBe(400);
});
// Test 4: Verify that the API rejects negative consumption
test('API returns 400 for negative consumption', async ({ request }) => {

    // Send a POST request with negative consumption
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Electricity',
            consumptionKwh: -10
        }
    });

    // Verify that the API returns HTTP 400 Bad Request
    expect(response.status()).toBe(400);
});
// Test 5: Verify that the API rejects consumption above the maximum allowed value
test('API returns 400 for consumption above maximum limit', async ({ request }) => {

    // Send a POST request with consumption above the maximum limit
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Electricity',
            consumptionKwh: 1000000001
        }
    });

    // Verify that the API returns HTTP 400 Bad Request
    expect(response.status()).toBe(400);
});
// Test 6: Verify that the API accepts the maximum allowed consumption
test('API returns 200 for maximum allowed consumption', async ({ request }) => {

    // Send a POST request with the maximum allowed consumption
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Electricity',
            consumptionKwh: 1000000000
        }
    });

    // Verify that the API returns HTTP 200 OK
    expect(response.status()).toBe(200);
});
// Test 7: Verify that the API rejects lowercase country codes
test('API returns 400 for lowercase country code', async ({ request }) => {

    // Send a POST request with a lowercase country code
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'fi',
            energyType: 'Electricity',
            consumptionKwh: 250
        }
    });

    // Verify that the API returns HTTP 400 Bad Request
    expect(response.status()).toBe(400);
});
// Test 8: Verify that the API rejects country codes with more than two characters
test('API returns 400 for three-character country code', async ({ request }) => {

    // Send a POST request with a three-character country code
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FIN',
            energyType: 'Electricity',
            consumptionKwh: 250
        }
    });

    // Verify that the API returns HTTP 400 Bad Request
    expect(response.status()).toBe(400);
});
// Test 9: Verify that the API rejects a request without a country code
test('API returns 400 for missing country code', async ({ request }) => {

    // Send a POST request without a country code
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            energyType: 'Electricity',
            consumptionKwh: 250
        }
    });

    // Verify that the API returns HTTP 400 Bad Request
    expect(response.status()).toBe(400);
});
// Test 10: Verify that the API rejects a request without an energy type
test('API returns 400 for missing energy type', async ({ request }) => {

    // Send a POST request without an energy type
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            consumptionKwh: 250
        }
    });

    // Verify that the API returns HTTP 400 Bad Request
    expect(response.status()).toBe(400);
});
// Test 11: Verify that the API rejects an invalid energy type
test('API returns 400 for invalid energy type', async ({ request }) => {

    // Send a POST request with an invalid energy type
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Solar',
            consumptionKwh: 250
        }
    });

    // Verify that the API returns HTTP 400 Bad Request
    expect(response.status()).toBe(400);
});
// Test 12: Verify that the API uses the correct tariff for Norway
test('API returns correct calculation result for Norway', async ({ request }) => {

    // Send a POST request for electricity consumption in Norway
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'NO',
            energyType: 'Electricity',
            consumptionKwh: 250
        }
    });

    // Verify that the API returns HTTP 200 OK
    expect(response.status()).toBe(200);

    // Convert the JSON response into a JavaScript object
    const responseBody = await response.json();

    // Verify the selected Norwegian tariff and calculation result
    expect(responseBody.countryCode).toBe('NO');
    expect(responseBody.pricePerKwh).toBe(0.15);
    expect(responseBody.totalCost).toBe(37.5);
    expect(responseBody.currency).toBe('NOK');
});
// Test 13: Verify that the API returns 404 when no tariff is configured
test('API returns 404 for unsupported tariff', async ({ request }) => {

    // Send a POST request for gas consumption in Finland
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Gas',
            consumptionKwh: 250
        }
    });

    // Verify that the API returns HTTP 404 Not Found
    expect(response.status()).toBe(404);
});
// Test 14: Verify that the API accepts the minimum allowed consumption
test('API returns 200 for minimum allowed consumption', async ({ request }) => {

    // Send a POST request with the minimum allowed consumption
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Electricity',
            consumptionKwh: 0.000001
        }
    });

    // Verify that the API returns HTTP 200 OK
    expect(response.status()).toBe(200);

    // Convert the JSON response into a JavaScript object
    const responseBody = await response.json();

    // Verify that the minimum consumption is returned correctly
    expect(responseBody.consumptionKwh).toBe(0.000001);
});
// Test 15: Verify that the API rejects a request without consumption
test('API returns 400 for missing consumption', async ({ request }) => {

    // Send a POST request without consumption
    const response = await request.post('http://localhost:5044/api/EnergyCost/calculate', {
        data: {
            countryCode: 'FI',
            energyType: 'Electricity'
        }
    });

    // Verify that the API returns HTTP 400 Bad Request
    expect(response.status()).toBe(400);
});