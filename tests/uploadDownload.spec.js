const { test,expect } = require('@playwright/test');
const ExcelJS = require('exceljs');
const fs = require('fs');
const path = require('path');

async function writeExcelDemo(searchText,writeText,change,filePath) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath)
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExelDemo(worksheet,searchText)

    const cell = worksheet.getCell(output.row+change.rowChange,output.col+change.colChange);
    cell.value = writeText
    await workbook.xlsx.writeFile(filePath)
    
}

async function readExelDemo(worksheet,searchText){
    let output = {row:-1,col:-1};
    worksheet.eachRow( (row,rowNumber) =>
    {
        row.eachCell( (cell, colNumber) =>{
            if(cell.value === searchText)
            {
                output.row = rowNumber;
                output.col = colNumber;
            }  
        })
    })
    return output;
}


test('Upload download and test', async({page})=>{
    const searchText = 'Mango';
    const updateValue = '50';
    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button',{name: 'Download'}).click()
    ]);
    // Get the temporary path where Playwright saved the download
    const downloadPath = await download.path();
    console.log('Downloaded path (temp)', downloadPath);

    // Check if file exists
    if (fs.existsSync(downloadPath)) {
        console.log('✓ File downloaded successfully');
        console.log('File size:', fs.statSync(downloadPath).size, 'bytes');
    } else {
        throw new Error('Download failed: file not found at ' + downloadPath);
    }

    //Define a folder where downloads should be stored
    const downloadsDir = path.join(__dirname,'..','save-downloads');
    
    // check if folder exists
    if(!fs.existsSync(downloadsDir)) fs.mkdirSync(downloadsDir, {recursive: true}) // recursive creates parent folders too if needed

    const filename = download.suggestedFilename() || 'download.xlsx';

    // download.suggestedFilename() → gets the original file name from the browser
    // Example: report_2024.xlsx

    // If Playwright cannot find a name, then it uses fallback "download.xlsx"

    // Create the full path where the file will be saved
    const savePath = path.join(downloadsDir,filename);

    // save the download to your chosen path
    await download.saveAs(savePath);
    if (!fs.existsSync(savePath)) throw new Error('Download not saved: ' + savePath);

    await writeExcelDemo(searchText,updateValue,{rowChange:0,colChange:2},savePath);
    
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles(savePath);
    const textLocator = page.getByText(searchText);
    const desiredRow = page.getByRole('row').filter({has:textLocator});
    // const expectedPrice = desiredRow.locator('#cell-4-undefined').textContent()
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);
})