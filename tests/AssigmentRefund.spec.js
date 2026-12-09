import { test, expect } from '@playwright/test';

const BASE_URL   = 'https://eventhub.rahulshettyacademy.com';
// Change these to match a registered account in your local sandbox
const GMAIL_USER = { email: 'nandhinimanickamm2@gmail.com', password: 'Larmika@123' };
async function loginAndGoToBooking(page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByLabel('Email').fill(GMAIL_USER.email);
  await page.getByPlaceholder('••••••').fill(GMAIL_USER.password);
  await page.locator('#login-btn').click();
   await expect(page.locator('#nav-events')).toBeVisible();
  
}
test("Refund Eligible",async({page})=>{
    await loginAndGoToBooking(page)
   //Step 2 — Book first event with 1 ticket (default)
    //await page.goto(`${BASE_URL}/events`);
    const event_card=await page.locator("[data-testid='event-card']")
    await event_card.first().waitFor();
     await page.getByTestId('event-card').first().getByTestId('book-now-btn').click();
    await page.getByLabel("Full Name").fill("Nandhini")
    await page.locator("#customer-email").fill("nandhu@gmail.com")
    await page.getByPlaceholder("+91 98765 43210").fill("89854958495")
    await page.locator(".confirm-booking-btn").click();
    //Step 3 — Navigate to booking detail
     await page.getByRole("button",{name:'View My Bookings'}).click()
     await expect(page).toHaveURL(/.*\/bookings/);
     await page.getByRole("button",{name:"View Details"}).first().click()
     await expect(page.getByText('Booking Information')).toBeVisible();
     //Step 4 — Validate booking ref
     const booking_ref= await page.locator(".flex span.text-gray-900.font-mono").textContent()
     const event_title=await page.locator(".text-2xl").textContent()
     await  expect(booking_ref.charAt(0)).toBe(event_title.charAt(0));
     //Step 5 — Check refund eligibility
     await page.getByRole("button",{name:"Check eligibility for refund?"}).click()
    
     
  // Spinner must appear immediately
  await expect(page.locator('#refund-spinner')).toBeVisible();

  // Wait for spinner to disappear after 4s
  await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });
  

})