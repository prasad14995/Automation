import { test, expect } from '@playwright/test'
import { loginPage } from '../ApplicationPage/loginPage'
import { ExcelUtils } from '../Utility/ExcelTestData'
import path from "path";
import { productAddToCart } from '../ApplicationPage/product add to cart and checkout';
import { CreditCardPage } from '../ApplicationPage/CreditCardPPage';
import { orderPage } from '../ApplicationPage/orderPage';

const filePath = path.join(__dirname, "../Test Data/excel.xlsx")
const fileName = "Login"

let Products :any

try {
    Products = ExcelUtils.getExcelData(filePath, fileName)
}
catch (Error) {
    console.log(Error)
}

let login: loginPage
let addtocart: productAddToCart
let credit:CreditCardPage
let order:orderPage

test.beforeEach(async ({ page }) => {
    login = new loginPage(page)
    addtocart =new productAddToCart(page)
    credit=new CreditCardPage(page)
    order=new orderPage(page)

 })
for(let product of Products.slice(0, 1)) 
{
    test(`Application Login ${product.productName}`,async()=>
    {
        await login.launchURl(product.url)
        await login.applicationLogin(product.username,product.password)
        await addtocart.productSelect(product.productName)
        await credit.CreditCardDetails(product.CardNumber,product.cvv,product.Nameofcard,product.Email)
        await credit.countrySelect(product.Coun,product.usercountry)
        await order.orderpage()
        await order.productDetails()
        await order.invoicedownload()

    })
}

// for(let product of Products.slice(0, 1)) // wrong approach
// {
//     test(`Application Logines ${product.productName}`,async()=>
//     {
//         await login.launchURl(product.url)
//         await login.applicationLogin(product.username,product.password)
//         await addtocart.productSelect(product.productName)
//         await credit.CreditCardDetails(product.CardNumber,product.cvv,product.Nameofcard,product.Email)
//         await credit.countrySelect(product.Coun,product.usercountry)
//         await order.orderpage()
//         await order.productDetails()
//         await order.invoicedownload()
//     })
// }

//     //  test(`Application Logines 3 ${product.productName}`,async()=>
//     // {
//     //     await login.launchURl(product.url)
//     //     await login.applicationLogin(product.username,product.password)
//     //     await addtocart.productSelect(product.productName)
//     //     await credit.CreditCardDetails(product.CardNumber,product.cvv,product.Nameofcard,product.Email)
//     //     await credit.countrySelect(product.Coun,product.usercountry)
//     //     await order.orderpage()
//     //     await order.productDetails()
//     //     await order.invoicedownload()

//     // })
// //}


// /*
 
// first name 2 to 26  *18 applicable 10700 

// 1 kiva 29
// name is invlaid
// please enter nomore than 30 char 
// please enter atleast 2 char 

// 