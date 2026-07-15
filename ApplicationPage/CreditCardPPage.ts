import { expect, Locator,Page } from "@playwright/test";
export class CreditCardPage{
    readonly page
    readonly CreditCardNumber:Locator
    readonly CVVCode:Locator
    readonly NameOnCard:Locator
    readonly EmailVerify:Locator
    readonly Country:Locator
    readonly allcountries:Locator
    readonly placeorderBtn:Locator

    constructor(page:Page)
    {
        this.page=page
        this.CreditCardNumber=this.page.locator('input.text-validated').first()
        this.CVVCode=this.page.locator('input.input').nth(1)
        this.NameOnCard=this.page.locator('input.input').nth(2)
        this.EmailVerify=this.page.locator('div.details__user input').first()
        this.Country=this.page.locator('div.user__address input')
        this.allcountries= this.page.locator("section.ta-results button")
        this.placeorderBtn=this.page.getByText('Place Order ',{exact:true})
    }
    async CreditCardDetails(cardnumber:string,cvv:string,cardname:string,expectedEmail:string)
    {
        await this.CreditCardNumber.clear()
        await this.CreditCardNumber.pressSequentially(cardnumber)
        await this.CVVCode.pressSequentially(cvv)
        await this.NameOnCard.pressSequentially(cardname)
        const verifyEmail=await this.EmailVerify.inputValue()
        console.log(verifyEmail)
        await expect.soft(this.EmailVerify).toHaveValue(expectedEmail);

    }
    async countrySelect(countryname:string,onecity:string)
    {
        await this.Country.pressSequentially(countryname)
        await this.allcountries.last().waitFor()
        const allcountry=await this.allcountries.count()
        for(let i=0; i<allcountry; i++)
        {
           const cities= await this.allcountries.nth(i).innerText()
           if(cities.trim()===onecity)
           {
            await this.allcountries.nth(i).click()
            break
           }
        
        }
        await this.placeorderBtn.click()

    }

}