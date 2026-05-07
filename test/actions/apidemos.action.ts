import { APIDemosPage } from "../pageobjects/apidemos.page";

export class APIDemosActions {
    async waitForAppBtn() {
        await APIDemosPage.appBtn().waitForDisplayed({ timeout: 5000 });
    }

    async clickAppBtn() {
        await APIDemosPage.appBtn().click();
    }

    async verifyAppBtn() {
        return await APIDemosPage.appBtn().isDisplayed();
    }

    async ClickSearchBtn() {
        await APIDemosPage.searchBtn().click();
    }

    async ClickInvokeSearchBtn() {
        await APIDemosPage.InvokeSearchBtn().click();
    }

    async fillQueryField(query: string) {
        await APIDemosPage.prefillQueryField().setValue(query);
    }

    async fillAppDataField(query: string) {
        await APIDemosPage.appDataField().setValue(query);
    }

    async getQueryFieldValue() {
        return await APIDemosPage.prefillQueryField().getText();
    }

    async getAppDataFieldValue() {
        return await APIDemosPage.appDataField().getText();
    }

    async fillUsernameFieldValue(query: string) {
        return await APIDemosPage.textEntryDialogsUsernameField().setValue(query);
    }

    async fillPasswordFieldValue(query: string) {
        return await APIDemosPage.textEntryDialogsPasswordField().setValue(query);
    }

    async getUsernameEntryDialogsFieldValue() {
        return await APIDemosPage.textEntryDialogsUsernameField().getText();
    }

    async getPasswordEntryDialogsFieldValue() {
        return await APIDemosPage.textEntryDialogsPasswordField().getText();
    }

    async ClickAlertDialogBtn() {
        await APIDemosPage.alertDialogsBtn().click();
    }

    async ClickEntryDialogsBtn() {
        await APIDemosPage.textEntryDialogsBtn().click();
    }

    async getPasswordValue() {
        return await APIDemosPage.passwordField().getText();
    }

    async getPasswordLength() {
        const passwordText = await APIDemosPage.passwordField().getText();
        return passwordText.length; 
    }
}