/*
const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({
        headless: true
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    console.log("Starting APSRTC Automation: P-C");

    try {
        // 1. Open APSRTC website
        await page.goto('https://www.apsrtconline.in/oprs-web/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.waitForTimeout(3000);

        // 2. Handle popup if displayed
        console.log("Checking for APSRTC popup...");

        const popup = page.locator('#newSitePopup');

        if (await popup.isVisible().catch(() => false)) {
            console.log("APSRTC popup detected");

            const closeButton = popup.locator(
                'button[aria-label="Close"], .close, .ui-dialog-titlebar-close'
            ).first();

            if (await closeButton.isVisible().catch(() => false)) {
                await closeButton.click();
            } else {
                await page.keyboard.press('Escape');
            }

            await popup.waitFor({
                state: 'hidden',
                timeout: 10000
            }).catch(() => {});
        }

        console.log("Popup handling completed");

        // 3. Enter cities
        await page.fill('#fromPlaceName', 'PALAMANERU');
        await page.waitForTimeout(1000);
        await page.keyboard.press('Enter');

        await page.fill('#toPlaceName', 'CHENNAI');
        await page.waitForTimeout(1000);
        await page.keyboard.press('Enter');

        // 4. Date selection: 20 January 2027
        await page.click('#txtJourneyDate');

        while (true) {
            const month = await page.locator(
                '.ui-datepicker-month'
            ).first().innerText();

            const year = await page.locator(
                '.ui-datepicker-year'
            ).first().innerText();

            if (month.includes('January') && year.includes('2027')) {
                break;
            }

            await page.click('.ui-datepicker-next');
            await page.waitForTimeout(300);
        }

        await page.locator(
            '.ui-datepicker-group-first >> a.ui-state-default:has-text("21")'
        ).click();

        console.log("Journey date selected");

        // 5. Search buses
        await page.click('#searchBtn');
        await page.waitForTimeout(3000);

        // 6. Target service 5709
        console.log("Searching for Service 5709...");

        const busRow = page.locator('.rSetForward', {
            hasText: '5709'
        });

        const selectButton = busRow.locator(
            'input[name="SrvcSelectBtnForward"]'
        );

        await selectButton.waitFor({
            state: 'visible',
            timeout: 20000
        });

        await selectButton.click();

        // 7. Boarding points
        await page.click('#fwLtBtn');

        // 8. Select seat 35
        console.log("Selecting Seat Number 35...");

        const seat = page.locator(
            'li.availSeatClassS[title*="Seat:47"]'
        );

        await seat.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await seat.click();

        // 9. Passenger details
        await page.fill('#mobileNo', '9876543210');
        await page.fill('#email', 'kwer@example.com');

        await page.selectOption(
            '#genderCodeIdForward0',
            '25'
        );

        await page.fill(
            '#passengerNameForward0',
            'wer'
        );

        await page.fill(
            '#passengerAgeForward0',
            '22'
        );

        await page.selectOption(
            '#concessionIdsForward0',
            '1347688949874'
        );

        console.log("SUCCESS: Passenger details entered");

        process.stdout.write('\x07');

        // 10. Booking submission
        // Uncomment only when you are ready to proceed.
        await page.click('#BookNowBtn');

    } catch (error) {
        console.error("Automation error:", error);
        process.exitCode = 1;

        await page.screenshot({
            path: 'apsrtc-error.png',
            fullPage: true
        }).catch(() => {});

    } finally {
        await browser.close();
    }

})();

*/

const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({
        headless: false
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    console.log("Starting APSRTC Automation: P-C");

    // =====================================
    // PASSENGER AND SEAT DETAILS
    // =====================================

    const mobileNumber = '9876543210';
    const email = 'kwer@example.com';

    const passengers = [
        {
            seat: '46',
            name: 'Passenger One',
            age: '22',
            gender: '24',
            concession: '1347688949874'
        },
        {
            seat: '48',
            name: 'Passenger Two',
            age: '25',
            gender: '25',
            concession: '1347688949874'
        }
    ];

    try {

        // 1. Open APSRTC website

        await page.goto('https://www.apsrtconline.in/oprs-web/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.waitForTimeout(3000);

        // 2. Handle popup

        console.log("Checking APSRTC popup...");

        const popup = page.locator('#newSitePopup');

        if (await popup.isVisible().catch(() => false)) {

            const closeButton = popup.locator(
                'button[aria-label="Close"], .close, .ui-dialog-titlebar-close'
            ).first();

            if (await closeButton.isVisible().catch(() => false)) {
                await closeButton.click();
            } else {
                await page.keyboard.press('Escape');
            }

            await popup.waitFor({
                state: 'hidden',
                timeout: 10000
            }).catch(() => {});
        }

        console.log("Popup handling completed");

        // 3. Enter journey details

        await page.fill('#fromPlaceName', 'PALAMANERU');
        await page.waitForTimeout(1000);
        await page.keyboard.press('Enter');

        await page.fill('#toPlaceName', 'CHENNAI');
        await page.waitForTimeout(1000);
        await page.keyboard.press('Enter');

        // 4. Select journey date: 20 January 2027

        await page.click('#txtJourneyDate');

        let attempts = 0;

        while (attempts < 24) {

            const month = await page.locator(
                '.ui-datepicker-month'
            ).first().innerText();

            const year = await page.locator(
                '.ui-datepicker-year'
            ).first().innerText();

            if (month.includes('January') && year.includes('2027')) {
                break;
            }

            await page.click('.ui-datepicker-next');
            await page.waitForTimeout(300);

            attempts++;
        }

        if (attempts === 24) {
            throw new Error('Unable to locate January 2027');
        }

        await page.locator(
            '.ui-datepicker-group-first >> a.ui-state-default'
        ).filter({ hasText: /^17$/ }).click();

        console.log("Journey date selected");

        // 5. Search buses

        await page.click('#searchBtn');

        await page.waitForTimeout(3000);

        // 6. Select Service 5709

        console.log("Searching for Service 5709...");

        const busRow = page.locator('.rSetForward', {
            hasText: '5705'
        });

        const selectButton = busRow.locator(
            'input[name="SrvcSelectBtnForward"]'
        );

        await selectButton.waitFor({
            state: 'visible',
            timeout: 20000
        });

        await selectButton.click();

        // 7. Boarding points

        await page.click('#fwLtBtn');

        // 8. Select TWO seats

        console.log("Selecting two seats...");

        for (const passenger of passengers) {

            const seat = page.locator(
                `li.availSeatClassS[title*="Seat:${passenger.seat}"]`
            );

            await seat.waitFor({
                state: 'visible',
                timeout: 10000
            });

            await seat.click();

            console.log(`Seat ${passenger.seat} selected`);

        }

        // 9. Enter common contact details

        await page.fill('#mobileNo', mobileNumber);

        await page.fill('#email', email);

        // 10. Enter individual passenger details

        console.log("Entering passenger details...");

        for (let i = 0; i < passengers.length; i++) {

            const passenger = passengers[i];

            console.log(`Entering Passenger ${i + 1} details`);

            await page.fill(
                `#passengerNameForward${i}`,
                passenger.name
            );

            await page.fill(
                `#passengerAgeForward${i}`,
                passenger.age
            );

            await page.selectOption(
                `#genderCodeIdForward${i}`,
                passenger.gender
            );

            await page.selectOption(
                `#concessionIdsForward${i}`,
                passenger.concession
            );

            console.log(
                `Passenger ${i + 1} details entered successfully`
            );

        }

        console.log("SUCCESS: Both passenger details entered");

        process.stdout.write('\x07');

        // 11. Booking submission

        // Keep commented during initial testing.
        // Uncomment only after verifying both seats and passenger details.

        await page.click('#BookNowBtn');

        console.log("Automation completed. Ready for booking submission.");

        // Keep browser open for inspection
        

    } catch (error) {

        console.error("Automation error:", error);

        process.exitCode = 1;

        await page.screenshot({
            path: 'apsrtc-error.png',
            fullPage: true
        }).catch(() => {});

    } finally {

        await browser.close();

    }

})();


