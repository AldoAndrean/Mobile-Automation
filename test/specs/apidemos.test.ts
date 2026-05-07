import { APIDemosActions } from "../actions/apidemos.action";
import { APIDemosPage } from "../pageobjects/apidemos.page";

const apiDemosAction = new APIDemosActions();

describe("ApiDemos", async () => {
    // it("Hello APIDemos", async () => {
    //     await apiDemosAction.waitForAppBtn();
    //     await apiDemosAction.clickAppBtn();
    //     await apiDemosAction.ClickSearchBtn();
    //     await apiDemosAction.ClickInvokeSearchBtn();
    //     await apiDemosAction.fillQueryField("Hello");
    //     await apiDemosAction.fillAppDataField("Hello");

    //     expect(await apiDemosAction.getQueryFieldValue()).toEqual("Hello");
    //     expect(await apiDemosAction.getAppDataFieldValue()).toEqual("Hello");
    // });

    it("Verify Username and Password ", async () => {
        await apiDemosAction.waitForAppBtn();
        await apiDemosAction.clickAppBtn();
        await apiDemosAction.ClickAlertDialogBtn();
        await apiDemosAction.ClickEntryDialogsBtn();
        await apiDemosAction.fillUsernameFieldValue("Awalnyacobain");
        await apiDemosAction.fillPasswordFieldValue("Ehmalahketagihan");

        expect(await apiDemosAction.getUsernameEntryDialogsFieldValue()).toEqual("Awalnyacobain");
        const actualLength = await apiDemosAction.getPasswordLength();
        expect(actualLength).toBe("Ehmalahketagihan".length);
    });
});