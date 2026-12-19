import { test, expect, Page } from '@playwright/test'

//helper
 function futureDateValue() {
  const date = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const pad = (n:number) => String(n).padStart(2, '0');

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
async function login(page:Page) {
    await page.getByPlaceholder("you@email.com").fill("nandhinimanickamm2@gmail.com")
    await page.getByLabel("Password").fill("Larmika@123")
    await page.getByRole("button",{name:"Sign In"}).click();
    await expect(page.locator('#nav-events')).toBeVisible();
    
}
test("login event creation", async({page})=>
{
    await page.goto("https://eventhub.rahulshettyacademy.com")
    await login(page)
    let seatsbeforeBooking:number | undefined;
    let titleName:string=`Test Event ${Date.now()}`;
    await page.getByRole("button",{name:"Admin"}).click();
    await page.locator(".absolute a").first().click()
    await page.locator("#event-title-input").fill(titleName)
    await page.locator("textarea[placeholder='Describe the event…']").fill("#admin-event-form textarea")
    await page.getByLabel("City").fill("Bangalore")

    await page.getByLabel("Venue").fill("kammasandra")
    await page.getByLabel("Event Date & Time").fill(futureDateValue())
   
    await page.getByLabel(" Price ($)").fill("200")
    await page.getByLabel("Total Seats").fill("50")
    /*
    const dropdown=await page.locator('category');
    await expect(dropdown).toBeVisible();
    await dropdown.selectOption("Sports");
    */
    await page.locator("#add-event-btn").click();
    await expect(page.getByText('Event created!', { exact: true })).toBeVisible();


   

//navigation to event card verification
await page.locator("#nav-events").click();
const event_card=await page.locator("[data-testid='event-card']")
await event_card.first().waitFor();
const count =await event_card.count()
console.log(count)


for(let i=0;i<count;i++)
      {
        if(await event_card.nth(i).locator("h3").textContent() === titleName)
        {
            //console.log(event_card.nth(i).locator("h3").textContent())
            //await expect(event_card.nth(i).locator("h3").textContent()).toBeVisible({ timeout:5000})
            const seatsBooking = await event_card.nth(i).locator("span").last().innerText();
            console.log(seatsBooking)
            //const countText = await seatsBooking.innerText();
            seatsbeforeBooking = Number.parseInt(seatsBooking, 10);
            console.log("seatsbeforeBooking: " + seatsbeforeBooking);
            await expect(seatsbeforeBooking).toBeGreaterThan(0);
            await event_card.nth(i).locator("[data-testid ='book-now-btn']").click();
            break;
        }
      }
      const ticket=page.locator("#ticket-count")
      await expect(ticket).toContainText("1")
      await page.getByLabel("Full Name").fill("Nandhini")
      await page.locator("#customer-email").fill("nandhu@gmail.com")
      await page.getByPlaceholder("+91 98765 43210").fill("89854958495")
      await page.locator(".confirm-booking-btn").click();

      //verify booking confirmation

      const booking_ref=page.locator(".booking-ref").first()
      await expect(booking_ref).toBeVisible();
      const text=await booking_ref.innerText()
      const cleanText = await text.trim();
      console.log(cleanText);

      // view my bookings
      await page.getByRole("button",{name:'View My Bookings'}).click()
      await expect(page).toHaveURL(/.*\/bookings/);
      let booking_card:any;
      booking_card=page.locator("#booking-card")
      await booking_card.first().waitFor();
      //const matchingcards= booking_card.filter({has:page.locator('.booking_ref' ,{hasText:cleanText})})
      //await expect(matchingcards).toBeVisible();
      //await expect(matchingcards).toContainText(titleName);
       //console.log(`Booking card found in My Bookings for ref: ${bookingRef}`);
      
      for(let i=0;i<await booking_card.count();i++)
      {
        if(booking_card.nth(i).locator("span").first() === cleanText )
        {

            await expect(booking_card.nth(i).locator("h3")).toBeVisible()
            await expect(booking_card.nth(i).locator("h3")).toContainText(titleName)
            break;

        }
      }
        

      //verify seat reduction
      //navigation to event card verification
        await page.locator("#nav-events").click();
        await event_card.first().waitFor();
        await expect(event_card.first()).toBeVisible()
        const seatsBooking2=await event_card.filter({hasText:titleName}).locator("span").last().innerText()
        await page.pause
        const seatsafterBooking = Number.parseInt(seatsBooking2, 10);
        console.log(seatsafterBooking)
        await expect(seatsafterBooking).toBeGreaterThan(0);
        if (seatsbeforeBooking === undefined) {
  throw new Error(`Event not found: ${titleName}`);
}
  // Booked 1 ticket — count must drop by exactly 1
  await expect(seatsafterBooking).toBe(seatsbeforeBooking - 1);






/*


expect(bookingRef.charAt(0)).toBe(eventTitle.trim().charAt(0).toUpperCase());
*/
});