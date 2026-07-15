import xlsx from 'xlsx'

export class ExcelUtils {
    static getExcelData(FilePath: string, FileName: string) {
        try {
            const workbook = xlsx.readFile(FilePath)
            //console.log(workbook)
            const sheet = workbook.Sheets[FileName]
            //console.log(sheet)
            const jsondata = xlsx.utils.sheet_to_json(sheet)
            return jsondata
        }
        catch (Error) {
            console.log(Error)
        }

    }
}
//ExcelUtils.getExcelData("C:/Users/prasa/OneDrive/文档/Visual Studio 2005/Automation/Test Data/excel.xlsx", "Login")