import {test,expect} from '@playwright/test';


test('test get',async ({request}) =>
{
    const res=await request.get('https://reqres.in/api/users?page=2');

    console.log(await res.json());
    console.log('status',await res.status());

    expect(res.status()).toBe(200);
});



test('POST request - Create user', async ({ request }) => {

    const response = await request.post('https://reqres.in/api/users', {
        data: {
            name: 'morpheus',
            job: 'leader'
        },
        headers: {
            'Content-Type': 'application/json'
        }
    });

    // Check status code
    expect(response.status()).toBe(201);

    // Get response body
    const responseBody = await response.json();

    // Validate response
    expect(responseBody.name).toBe('morpheus');
    expect(responseBody.job).toBe('leader');

    console.log(responseBody);
});




test('PUT request - Update user', async ({ request }) => {

    const response = await request.put('https://reqres.in/api/users/2', {
        data: {
            name: 'morpheus',
            job: 'zion resident'
        },
        headers: {
            'Content-Type': 'application/json'
        }
    });

    // Check status code
    expect(response.status()).toBe(200);

    // Get response body
    const responseBody = await response.json();

    // Validate response
    expect(responseBody.name).toBe('morpheus');
    expect(responseBody.job).toBe('zion resident');

    console.log(responseBody);
});



test('DELETE request - Delete user', async ({ request }) => {

    const response = await request.delete('https://reqres.in/api/users/2');

    // Check status code
    expect(response.status()).toBe(204);

    // Check response body is empty
    const responseBody = await response.text();
    expect(responseBody).toBe('');

    console.log('User deleted successfully');
});
