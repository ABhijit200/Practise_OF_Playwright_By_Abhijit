const {test, expect} = require('@playwright/test')

export class testpage{
    constructor(page){
        this.page=page;
        this.HomePage = "//a[text()='Home']";
        this.BlogPage = "//a[text()='Blog']";
        this.BooksPage = "//a[text()='Books']";
        this.onlinetrainingpage = "//a[text()='Online Training']";
        this.PatreonPage = "//a[text()='Patreon']";
        this.TalksPage = "//a[text()='Talks']";
        this.ToolsPage = "//a[text()='Tools']";
        this.PodcastPage = "(//a[text()='Patreon'])[1]";
        this.TalksPage = "(//a[text()='Talks'])";
        this.ToolsPage = "(//a[text()='Tools'])";
        this.PodcastPage = "(//a[text()='Podcast'])[1]";
        this.VideosPage = "(//a[text()='Videos'])[1]";
        this.ContactPage = "(//a[text()='Contact'])[1]";




    }

    async clickoneachmenu(){
        await this.page.click(this.HomePage);
        await this.page.click(this.BlogPage);
        await this.page.click(this.BooksPage);
        await this.page.click(this.ContactPage);
        await this.page.click(this.PatreonPage);
        await this.page.click(this.onlinetrainingpage);
        await this.page.click(this.TalksPage);
        await this.page.click(this.PodcastPage);


        }
}