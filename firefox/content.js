// Fakexy AutoFill - Content Script v2
// Enhanced field detection with comprehensive patterns

(function () {
    'use strict';
    const webext = typeof browser !== 'undefined' ? browser : chrome;

    // Comprehensive field patterns for auto-detection
    // Includes common field names, IDs, and labels from various forms
    const FIELD_PATTERNS = {
        firstName: {
            patterns: [
                /first[-_\s]?name/i, /fname/i, /given[-_\s]?name/i, /forename/i,
                /nama[-_\s]?depan/i, /first/i, /vorname/i, /prenom/i, /nome/i,
                /이름/i, /名/i, /ім'я/i
            ],
            ids: ['firstname', 'first_name', 'first-name', 'fname', 'givenname', 'given_name', 'nama_depan', 'namadepan', 'f_name', 'firstName', 'FirstName', 'FIRSTNAME']
        },
        lastName: {
            patterns: [
                /last[-_\s]?name/i, /lname/i, /surname/i, /family[-_\s]?name/i,
                /nama[-_\s]?belakang/i, /last/i, /nachname/i, /nom/i, /cognome/i,
                /성/i, /姓/i, /прізвище/i
            ],
            ids: ['lastname', 'last_name', 'last-name', 'lname', 'surname', 'familyname', 'family_name', 'nama_belakang', 'namabelakang', 'l_name', 'lastName', 'LastName', 'LASTNAME']
        },
        fullName: {
            patterns: [
                /^name$/i, /full[-_\s]?name/i, /your[-_\s]?name/i, /complete[-_\s]?name/i,
                /nama[-_\s]?lengkap/i, /nama$/i, /customer[-_\s]?name/i, /contact[-_\s]?name/i,
                /recipient[-_\s]?name/i, /penerima/i, /pengirim/i, /billing[-_\s]?name/i,
                /shipping[-_\s]?name/i
            ],
            ids: ['name', 'fullname', 'full_name', 'full-name', 'yourname', 'your_name', 'nama', 'nama_lengkap', 'namalengkap', 'customer_name', 'customername', 'contact_name', 'contactname', 'recipientname', 'recipient_name', 'billingname', 'billing_name', 'shippingname', 'shipping_name', 'fullName', 'FullName', 'FULLNAME', 'NAME']
        },
        address: {
            patterns: [
                /^address$/i, /street[-_\s]?address/i, /address[-_\s]?1/i, /address[-_\s]?line[-_\s]?1/i,
                /street/i, /alamat$/i, /alamat[-_\s]?jalan/i, /alamat[-_\s]?lengkap/i,
                /shipping[-_\s]?address/i, /billing[-_\s]?address/i, /delivery[-_\s]?address/i,
                /home[-_\s]?address/i, /주소/i, /地址/i, /адреса/i
            ],
            ids: ['address', 'address1', 'address_1', 'address-1', 'street', 'streetaddress', 'street_address', 'street-address', 'addressline1', 'address_line_1', 'address-line-1', 'alamat', 'alamat_jalan', 'alamatjalan', 'alamat_lengkap', 'alamatlengkap', 'shippingaddress', 'shipping_address', 'billingaddress', 'billing_address', 'deliveryaddress', 'delivery_address', 'homeaddress', 'home_address', 'addr', 'addr1', 'Address', 'ADDRESS', 'ALAMAT']
        },
        city: {
            patterns: [
                /^city$/i, /town/i, /kota$/i, /kabupaten/i, /municipality/i,
                /city[-_\s]?name/i, /shipping[-_\s]?city/i, /billing[-_\s]?city/i,
                /도시/i, /城市/i, /місто/i
            ],
            ids: ['city', 'town', 'kota', 'kabupaten', 'city_name', 'cityname', 'shipping_city', 'shippingcity', 'billing_city', 'billingcity', 'locality', 'City', 'CITY', 'KOTA']
        },
        state: {
            patterns: [
                /^state$/i, /province/i, /provinsi/i, /region/i, /prefecture/i,
                /county/i, /territory/i, /state[-_\s]?province/i, /shipping[-_\s]?state/i,
                /billing[-_\s]?state/i, /도/i, /省/i, /область/i
            ],
            ids: ['state', 'province', 'provinsi', 'region', 'prefecture', 'county', 'territory', 'stateprovince', 'state_province', 'state-province', 'shipping_state', 'shippingstate', 'billing_state', 'billingstate', 'administrative_area', 'administrativearea', 'State', 'Province', 'STATE', 'PROVINCE', 'PROVINSI']
        },
        zipCode: {
            patterns: [
                /zip/i, /postal/i, /postcode/i, /post[-_\s]?code/i, /kode[-_\s]?pos/i,
                /zip[-_\s]?code/i, /postal[-_\s]?code/i, /shipping[-_\s]?zip/i,
                /billing[-_\s]?zip/i, /우편번호/i, /郵便番号/i, /індекс/i
            ],
            ids: ['zip', 'zipcode', 'zip_code', 'zip-code', 'postal', 'postalcode', 'postal_code', 'postal-code', 'postcode', 'post_code', 'post-code', 'kodepos', 'kode_pos', 'kode-pos', 'shipping_zip', 'shippingzip', 'billing_zip', 'billingzip', 'Zip', 'ZipCode', 'PostalCode', 'ZIP', 'ZIPCODE', 'KODEPOS']
        },
        country: {
            patterns: [
                /^country$/i, /negara/i, /nation/i, /country[-_\s]?name/i,
                /shipping[-_\s]?country/i, /billing[-_\s]?country/i,
                /국가/i, /国家/i, /країна/i
            ],
            ids: ['country', 'negara', 'nation', 'country_name', 'countryname', 'shipping_country', 'shippingcountry', 'billing_country', 'billingcountry', 'country_code', 'countrycode', 'Country', 'COUNTRY', 'NEGARA']
        },
        phone: {
            patterns: [
                /phone/i, /tel/i, /mobile/i, /cell/i, /hp/i, /handphone/i,
                /telepon/i, /nomor[-_\s]?hp/i, /no[-_\s]?hp/i, /contact[-_\s]?number/i,
                /전화/i, /電話/i, /телефон/i
            ],
            ids: ['phone', 'telephone', 'tel', 'mobile', 'cell', 'cellphone', 'hp', 'handphone', 'telepon', 'nomor_hp', 'nomorhp', 'no_hp', 'nohp', 'phone_number', 'phonenumber', 'mobile_phone', 'mobilephone', 'contact_number', 'contactnumber', 'Phone', 'PHONE', 'HP', 'TEL']
        }
    };

    // Detect field type from input element
    function detectFieldType(input) {
        const name = (input.name || '').toLowerCase();
        const id = (input.id || '').toLowerCase();
        const placeholder = (input.placeholder || '').toLowerCase();
        const label = getInputLabel(input).toLowerCase();
        const autocomplete = (input.autocomplete || '').toLowerCase();
        const className = (input.className || '').toLowerCase();
        const dataAttr = input.dataset ? Object.values(input.dataset).join(' ').toLowerCase() : '';

        const combined = `${name} ${id} ${placeholder} ${label} ${autocomplete} ${className} ${dataAttr}`;

        // Check autocomplete attribute first (most reliable)
        const autocompleteMap = {
            'given-name': 'firstName',
            'family-name': 'lastName',
            'name': 'fullName',
            'street-address': 'address',
            'address-line1': 'address',
            'address-level2': 'city',
            'address-level1': 'state',
            'postal-code': 'zipCode',
            'country': 'country',
            'country-name': 'country',
            'tel': 'phone'
        };

        if (autocompleteMap[autocomplete]) {
            return autocompleteMap[autocomplete];
        }

        // Check exact ID matches first (most specific)
        for (const [fieldType, config] of Object.entries(FIELD_PATTERNS)) {
            if (config.ids.includes(id) || config.ids.includes(name)) {
                return fieldType;
            }
        }

        // Check patterns
        for (const [fieldType, config] of Object.entries(FIELD_PATTERNS)) {
            if (config.patterns.some(pattern => pattern.test(combined))) {
                return fieldType;
            }
        }

        return null;
    }

    // Get label text for an input
    function getInputLabel(input) {
        // Check for associated label via for attribute
        if (input.id) {
            const label = document.querySelector(`label[for="${input.id}"]`);
            if (label) return label.textContent || '';
        }

        // Check parent label
        const parentLabel = input.closest('label');
        if (parentLabel) return parentLabel.textContent || '';

        // Check aria-label
        if (input.getAttribute('aria-label')) {
            return input.getAttribute('aria-label');
        }

        // Check previous sibling elements
        let prev = input.previousElementSibling;
        while (prev) {
            if (prev.tagName === 'LABEL' || prev.tagName === 'SPAN' || prev.tagName === 'DIV') {
                const text = prev.textContent?.trim();
                if (text && text.length < 50) return text;
            }
            prev = prev.previousElementSibling;
        }

        // Check parent's previous sibling
        const parent = input.parentElement;
        if (parent) {
            let parentPrev = parent.previousElementSibling;
            if (parentPrev) {
                const text = parentPrev.textContent?.trim();
                if (text && text.length < 50) return text;
            }
        }

        return '';
    }

    // Get all fillable inputs on the page
    function getInputs() {
        return Array.from(document.querySelectorAll(
            'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="image"]):not([readonly]):not([disabled]), ' +
            'textarea:not([readonly]):not([disabled]), ' +
            'select:not([disabled])'
        )).filter(el => {
            const rect = el.getBoundingClientRect();
            const style = window.getComputedStyle(el);
            return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
        });
    }

    // Set value and trigger events for React/Vue/Angular compatibility
    function setValue(input, value) {
        if (!value) return false;

        // Get native setter
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
        const nativeTextareaValueSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set;

        if (input.tagName === 'SELECT') {
            const options = Array.from(input.options);
            const match = options.find(opt =>
                opt.value.toLowerCase() === value.toLowerCase() ||
                opt.textContent.toLowerCase().includes(value.toLowerCase()) ||
                value.toLowerCase().includes(opt.textContent.toLowerCase())
            );
            if (match) {
                input.value = match.value;
            } else {
                return false;
            }
        } else if (input.tagName === 'TEXTAREA') {
            if (nativeTextareaValueSetter) {
                nativeTextareaValueSetter.call(input, value);
            } else {
                input.value = value;
            }
        } else {
            if (nativeInputValueSetter) {
                nativeInputValueSetter.call(input, value);
            } else {
                input.value = value;
            }
        }

        // Trigger multiple events for framework compatibility
        ['input', 'change', 'blur', 'keyup', 'keydown'].forEach(eventType => {
            input.dispatchEvent(new Event(eventType, { bubbles: true, cancelable: true }));
        });

        // React specific
        const reactEvent = new Event('input', { bubbles: true });
        Object.defineProperty(reactEvent, 'target', { writable: false, value: input });
        input.dispatchEvent(reactEvent);

        return true;
    }

    // Get value from data based on field type
    function getValueForField(fieldType, data) {
        const mapping = {
            firstName: data.firstName,
            lastName: data.lastName,
            fullName: data.fullName,
            address: data.address,
            city: data.city,
            state: data.state,
            zipCode: data.zipCode,
            country: data.countryName,
            phone: data.phone
        };
        return mapping[fieldType] || '';
    }

    // Fill all detected fields
    function fillAll(data) {
        const inputs = getInputs();
        let filled = 0;

        console.log('[Fakexy] Found', inputs.length, 'input fields');

        inputs.forEach(input => {
            const fieldType = detectFieldType(input);
            if (fieldType) {
                const value = getValueForField(fieldType, data);
                if (value && setValue(input, value)) {
                    filled++;
                    highlightFilled(input);
                    console.log('[Fakexy] Filled', fieldType, ':', value);
                }
            }
        });

        console.log('[Fakexy] Filled', filled, 'fields');
        return filled;
    }

    // Fill specific field category
    function fillField(category, data) {
        const inputs = getInputs();
        const categoryMap = {
            name: ['firstName', 'lastName', 'fullName'],
            address: ['address', 'city', 'state', 'zipCode', 'country'],
            phone: ['phone']
        };

        const targetFields = categoryMap[category] || [category];
        let filled = 0;

        inputs.forEach(input => {
            const fieldType = detectFieldType(input);
            if (fieldType && targetFields.includes(fieldType)) {
                const value = getValueForField(fieldType, data);
                if (value && setValue(input, value)) {
                    filled++;
                    highlightFilled(input);
                }
            }
        });

        return filled;
    }

    // Visual feedback
    function highlightFilled(input) {
        const originalBg = input.style.backgroundColor;
        const originalBorder = input.style.border;
        const originalTransition = input.style.transition;

        input.style.transition = 'all 0.3s ease';
        input.style.backgroundColor = 'rgba(99, 102, 241, 0.15)';
        input.style.border = '2px solid rgba(99, 102, 241, 0.5)';

        setTimeout(() => {
            input.style.backgroundColor = originalBg;
            input.style.border = originalBorder;
            setTimeout(() => {
                input.style.transition = originalTransition;
            }, 300);
        }, 800);
    }

    // Listen for messages from popup/background
    webext.runtime.onMessage.addListener((request, sender, sendResponse) => {
        console.log('[Fakexy] Received message:', request.action);

        if (request.action === 'fillAll') {
            const filled = fillAll(request.data);
            sendResponse({ success: true, filled });
        } else if (request.action === 'fillField') {
            const filled = fillField(request.fieldType, request.data);
            sendResponse({ success: true, filled });
        } else if (request.action === 'detectFields') {
            const inputs = getInputs();
            const detected = inputs.map(input => ({
                type: detectFieldType(input),
                id: input.id,
                name: input.name,
                placeholder: input.placeholder
            })).filter(f => f.type);
            sendResponse({ success: true, fields: detected });
        }

        return true;
    });

    console.log('[Fakexy AutoFill] Content script loaded - Ready to fill forms!');
})();
