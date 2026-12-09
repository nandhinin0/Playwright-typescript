const {test, expect}= require('@playwright/test')
test(("Dropdown radio button "), async ({page}) =>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const userName = page.locator('#username');
     const passWord= page.locator('[name ="password"]');
      console.log(await page.title());
       await userName.type("rahulshettyacademy ")
      await page.locator('[name ="password"]').type("Learning@830$3mK2")
      await page.locator('#signInBtn').click();
      // static dropdown
      const dropdown=page.locator('select.form-control');
      await dropdown.selectOption("consult");
      //await page.pause()
      await page.locator('.radiotextsty').last().click();
      await page.locator('#okayBtn').click();
      await expect(page.locator('.radiotextsty').last()).toBeChecked();
      console.log(await page.locator('.radiotextsty').last().isChecked()); // return true or false
      
      //await page.pause();
      // checkbox
      await page.locator('#terms').click();
      // verify using assertion
      await expect(page.locator('#terms')).toBeChecked();
      expect (await  page.locator('#terms').isChecked()).toBeTruthy; // return true or false
     
        

});


