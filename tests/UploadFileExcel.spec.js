const { test,expect } = require('@playwright/test');
const ExcelJs = require('exceljs');



async function writeexceldemo(Searchtext, replacetext, change, filepath) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filepath)
    const worksheet = await workbook.getWorksheet('Sheet1')
    const output = await readExcelFile(Searchtext, worksheet)
    // console.log(output.row, output.column)
    //replace the value
    const cell = await worksheet.getCell(output.row, output.column + change.colchange)
    cell.value = replacetext
    // rewrite the excel file
    await workbook.xlsx.writeFile(filepath)
}
async function readExcelFile(Searchtext, worksheet) {
    let output = { row: -1, column: -1 }

    await worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            //console.log( cell.value)
            if (cell.value === Searchtext) {
                console.log(Searchtext)
                output.row = rowNumber
                output.column = colNumber
                console.log(rowNumber, colNumber)
            }
        })


    })
    return output;
}

test("Upload file Excel", async ({ page }) => {
    const textSearch = 'Mango';
    const updateValue = '350';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/")
    const downloadpromise = page.waitForEvent('download')
    await page.getByRole('button', { name: 'Download' }).click();
    await downloadpromise;
    await writeexceldemo(textSearch, updateValue, { rowchange: 0, colchange: 2 }, "C:/Users/dell/Downloads/download.xlsx");
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles("C:/Users/dell/Downloads/download.xlsx")
    const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);
})


