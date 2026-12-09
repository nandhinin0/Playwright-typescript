const { test, expect, request } = require('@playwright/test');
const { json } = require('node:stream/consumers');
const BASE_URL = "https://eventhub.rahulshettyacademy.com"
// Change these to match a registered account in your local sandbox
const GMAIL_USER = { email: 'nandhinimanickamm2@gmail.com', password: 'Larmika@123' };
async function loginAndGoToBooking(page) {
    await page.goto(`${BASE_URL}/login`);
    await page.getByLabel('Email').fill(GMAIL_USER.email);
    await page.getByPlaceholder('••••••').fill(GMAIL_USER.password);
    await page.locator('#login-btn').click();
    await expect(page.locator('#nav-events')).toBeVisible();

}
const SIX_EVENTS_RESPONSE = {
    data: [
        { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
        { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
        { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
        { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
        { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
        { id: 6, title: 'AI & ML Expo', category: 'Conference', eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
    ],
    pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
};
const FOUR_EVENTS_RESPONSE = {
    data: [
        { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
        { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
        { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
        { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
    ],
    pagination: { page: 1, totalPages: 1, total: 4, limit: 12 },
};
test(" Banner IS visible when 6 events are returned", async ({ page }) => {


    await page.route("**/api/events**",
        async route => {
            const response = await page.request.fetch(route.request())
            let body = JSON.stringify(SIX_EVENTS_RESPONSE) //convert js object into json
            await route.fulfill(// send response to browser 
                {
                    response,
                    body,
                    contentType: "application/json",
                    status: 200
                }
            )

        });
    await loginAndGoToBooking(page)
    await page.goto(`${BASE_URL}/events`);
    const event_card = await page.locator("[data-testid='event-card']")
    await event_card.first().waitFor();
    await expect(event_card.first()).toBeVisible()
    const count = await event_card.count()
    console.log(count)
  
    await expect(count).toEqual(6);
    //Step 4 — Verify banner is visible
      // Banner must be visible
  const banner = page.getByText(/sandbox holds up to/i);
  await page.pause()
  await expect(banner).toBeVisible();
  await expect(banner).toContainText('9 bookings');


});

test("Banner not visible",async({page})=>
{
    await page.route("**/api/events**",
        async route => {
            const response = await page.request.fetch(route.request())
            let body = JSON.stringify(FOUR_EVENTS_RESPONSE) //convert js object into json
            await route.fulfill(// send response to browser 
                {
                    response,
                    body,
                    contentType: "application/json",
                    status: 200
                }
            )

        });
    await loginAndGoToBooking(page)
    await page.goto(`${BASE_URL}/events`);
    const event_card = await page.locator("[data-testid='event-card']")
    await event_card.first().waitFor();
    await expect(event_card.first()).toBeVisible()
    const count = await event_card.count()
    console.log(count)
  
    await expect(count).toEqual(4);
    await page.pause()
    //Step 4 — Verify banner is not visible
    // Banner must NOT be present
  const banner = page.getByText(/sandbox holds up to/i);
  await expect(banner).not.toBeVisible();

})