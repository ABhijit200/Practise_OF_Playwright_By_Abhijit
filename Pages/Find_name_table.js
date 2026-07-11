import { test, expect } from '@playwright/test';

export class findtablename{
    constructor (page){
        this.page = page;
        this.TableRow = page.locator("//table[@class='table table-padded']//thead/tr/th");
        this.TableColumn = page.locator("//table[@class='table table-padded']//tbody//td");
    }

    async FindtheTotalRow(){
        const tablerow = await this.TableRow.count();
        console.log("Total rows are:"  + tablerow);
        return tablerow;

    }

    async FindtheTotalColumn(){
        const tablecolum = await this.TableColumn.count();
        console.log("Total Column is" +  tablecolum);
        return tablecolum;

    }
}