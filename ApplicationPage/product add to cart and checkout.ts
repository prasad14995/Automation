import{Locator,Page} from '@playwright/test'

export class productAddToCart{
    readonly page
    readonly product_select:Locator
    readonly addToCartMessage:Locator
    readonly cartBtn:Locator
    readonly checkoutBtn:Locator

    constructor(page:Page)
    {
        this.page=page
        this.product_select=this.page.locator('div.card-body')
        this.addToCartMessage=this.page.getByText(' Product Added To Cart ',{exact:true})
        this.cartBtn=this.page.locator('button.btn-custom').nth(2)
        this.checkoutBtn=this.page.getByText('Checkout',{exact:true})
    }
    async productSelect(productName:string)
    {
        await this.product_select.last().waitFor()
        const allproduct=await this.product_select.count()
        for(let i=0; i<allproduct;i++)
        {
            const products=await this.product_select.nth(i).locator("h5").textContent()
            if(products===productName)
            {
                await this.product_select.nth(i).locator("button").last().click()
                break
            }
        }
        const addtocartmessage=await this.addToCartMessage.textContent()
        console.log(addtocartmessage)
        await this.cartBtn.click()
        await this.checkoutBtn.click()
    }
}