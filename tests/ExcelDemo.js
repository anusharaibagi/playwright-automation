const { test,expect } = require('@playwright/test');
const ExcelJS = require('exceljs')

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


const searchText = 'Mango';
const updateValue = 50;
writeExcelDemo(searchText,updateValue,{rowChange:0,colChange:2},"C:\\Users\\anush\\OneDrive\\Desktop\\ExcelJSUtil\\download.xlsx");