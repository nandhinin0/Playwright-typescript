const {test}=require("@playwright/test")
export const customtest=test.extend({
    testdatafororders:{
        username: "nandhinimanickamm2@gmail.com",
        password: "Larmika@123",
        productName: "ZARA COAT 3"
    }


})