
import{test as basetest} from'@playwright/test'
  interface Testdatafororders
    {
        username:string
        password:string
        productName:string

        
    }


export const customTest=basetest.extend<{testdatafororders:Testdatafororders}>(
{
  
    testdatafororders:{
        username: "nandhinimanickamm2@gmail.com",
        password: "Larmika@123",
        productName: "ZARA COAT 3"
    }


})