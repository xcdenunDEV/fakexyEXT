// Fakexy AutoFill - Background Service Worker
const webext = typeof browser !== 'undefined' ? browser : chrome;

// Context menu setup
webext.runtime.onInstalled.addListener(() => {
    // Create context menu items
    webext.contextMenus.create({
        id: 'fakexy-fill-all',
        title: 'Fill All Forms with Fake Data',
        contexts: ['page', 'editable']
    });

    webext.contextMenus.create({
        id: 'fakexy-fill-field',
        title: 'Fill This Field',
        contexts: ['editable']
    });

    webext.contextMenus.create({
        id: 'fakexy-separator',
        type: 'separator',
        contexts: ['page', 'editable']
    });

    webext.contextMenus.create({
        id: 'fakexy-generate-new',
        title: 'Generate New Data',
        contexts: ['page', 'editable']
    });

    console.log('Fakexy AutoFill installed');
});

// Store current generated data
let currentData = null;

function sendMessageToTab(tabId, payload) {
    const maybePromise = webext.tabs.sendMessage(tabId, payload);
    if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch((error) => console.warn('Unable to send message to tab:', error));
    }
}

// Firefox sidebar support: open sidebar when toolbar button is clicked.
if (
    webext.action &&
    webext.action.onClicked &&
    webext.sidebarAction &&
    typeof webext.sidebarAction.open === 'function'
) {
    webext.action.onClicked.addListener((tab) => {
        const options = tab && tab.windowId ? { windowId: tab.windowId } : {};
        const maybePromise = webext.sidebarAction.open(options);
        if (maybePromise && typeof maybePromise.catch === 'function') {
            maybePromise.catch((error) => console.warn('Unable to open sidebar:', error));
        }
    });
}

// Generate data using the faker logic
function generateData(country = 'US') {
    const data = {
        US: {
            firstNames: { male: ['James', 'John', 'Robert', 'Michael', 'William'], female: ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Barbara'] },
            lastNames: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'],
            streets: ['Main St', 'Oak Ave', 'Maple Dr', 'Cedar Ln', 'Pine Rd'],
            cities: [
                { city: 'New York', state: 'NY', zip: '100' },
                { city: 'Los Angeles', state: 'CA', zip: '900' },
                { city: 'Chicago', state: 'IL', zip: '606' },
                { city: 'Houston', state: 'TX', zip: '770' }
            ],
            phoneFormat: '(###) ###-####',
            emailDomains: ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com']
        },
        ID: {
            firstNames: { male: ['Andi', 'Budi', 'Cahyo', 'Dedi', 'Eko'], female: ['Ani', 'Bunga', 'Citra', 'Dewi', 'Eka'] },
            lastNames: ['Wijaya', 'Susanto', 'Hidayat', 'Pratama', 'Santoso', 'Nugroho', 'Saputra'],
            streets: ['Jl. Sudirman', 'Jl. Thamrin', 'Jl. Gatot Subroto', 'Jl. Diponegoro'],
            cities: [
                { city: 'Jakarta Pusat', state: 'DKI Jakarta', zip: '101' },
                { city: 'Bandung', state: 'Jawa Barat', zip: '401' },
                { city: 'Surabaya', state: 'Jawa Timur', zip: '601' }
            ],
            phoneFormat: '08##-####-####',
            emailDomains: ['gmail.com', 'yahoo.co.id', 'yahoo.com', 'hotmail.com']
        }
    };

    const countryData = data[country] || data.US;
    const gender = Math.random() > 0.5 ? 'male' : 'female';
    const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const formatPhone = (format) => format.replace(/#/g, () => random(0, 9));

    const firstName = randomItem(countryData.firstNames[gender]);
    const lastName = randomItem(countryData.lastNames);
    const cityData = randomItem(countryData.cities);
    const street = randomItem(countryData.streets);
    const streetNumber = random(1, 9999);
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${random(1, 999)}@${randomItem(countryData.emailDomains)}`;

    return {
        firstName,
        lastName,
        fullName: `${firstName} ${lastName}`,
        email,
        phone: formatPhone(countryData.phoneFormat),
        username: `${firstName.toLowerCase()}${lastName.toLowerCase()}${random(10, 99)}`,
        password: Array(12).fill(0).map(() => 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.charAt(random(0, 61))).join(''),
        streetAddress: `${streetNumber} ${street}`,
        city: cityData.city,
        state: cityData.state,
        postalCode: cityData.zip + random(10, 99),
        countryName: country === 'ID' ? 'Indonesia' : 'United States'
    };
}

// Handle context menu clicks
webext.contextMenus.onClicked.addListener(async (info, tab) => {
    if (!currentData) {
        currentData = generateData('US');
    }

    if (!tab || !tab.id) {
        return;
    }

    if (info.menuItemId === 'fakexy-fill-all') {
        sendMessageToTab(tab.id, {
            action: 'fillAll',
            data: currentData
        });
    } else if (info.menuItemId === 'fakexy-fill-field') {
        sendMessageToTab(tab.id, {
            action: 'fillAll',
            data: currentData
        });
    } else if (info.menuItemId === 'fakexy-generate-new') {
        currentData = generateData('US');
        console.log('Generated new data:', currentData);
    }
});

// Listen for messages from popup
webext.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getData') {
        if (!currentData) {
            currentData = generateData(request.country || 'US');
        }
        sendResponse({ data: currentData });
    } else if (request.action === 'regenerate') {
        currentData = generateData(request.country || 'US');
        sendResponse({ data: currentData });
    }
    return true;
});

console.log('Fakexy AutoFill background service worker started');
