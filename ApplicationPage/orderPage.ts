import { Locator,Page } from "@playwright/test";
import path from "node:path";
export class orderPage{
    readonly Page
    readonly ordermessage:Locator
    readonly orderid:Locator
    readonly productName:Locator
    readonly productQty:Locator
    readonly productprice:Locator
    readonly invoideDownlaod:Locator
    readonly HistoreyPage:Locator

    constructor(page:Page)
    {
        this.Page=page
        this.ordermessage=this.Page.locator('h1.hero-primary')
        this.orderid=this.Page.locator('td.em-spacer-1 label').last()
        this.productName=this.Page.locator('div.title').first()
        this.productQty=this.Page.locator('div.sub').first()
        this.productprice=this.Page.locator('div.title').last()
        this.invoideDownlaod=this.Page.getByText('Click To Download Order Details in CSV',{exact:true})
        this.HistoreyPage=this.Page.getByText(' Orders History Page ',{exact:true})
    }
    async orderpage()
    {
        const odermessage=await this.ordermessage.textContent()
        console.log("Prodcu order Message = ",odermessage)
        const orderid=await this.orderid.textContent()
        console.log("With pipe ordrtid show =" ,orderid)
        const order=orderid?.replaceAll("|","").trim()
        console.log("Without pipe ordrtid show =" ,order)
        return order
    }
    async productDetails()
    {
        const proname=await this.productName.textContent()
        console.log("Product name is = ", proname)
        const proQTY=await this.productQty.textContent()
        console.log("Product Quantity is = ", proQTY)
        const proprice=await this.productprice.textContent()
        console.log("Product Price is = ", proprice)
    }
    async invoicedownload()
    {
        const downloadresult= this.Page.waitForEvent('download')
        await this.invoideDownlaod.click()
        const download=await downloadresult
       const downloadDir = path.join(__dirname, "../invoiceDownload");
        console.log(downloadDir)
        const fileName=await download.suggestedFilename()
        console.log(fileName)
        const filepath=path.join(downloadDir,fileName)
        await download.saveAs(filepath)
        await this.HistoreyPage.click()
    }


}