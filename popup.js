// Fakexy AutoFill - Popup Script v2
const webext = typeof browser !== 'undefined' ? browser : chrome;
const usesPromiseApi = typeof browser !== 'undefined';

function getRuntimeLastError() {
    return (globalThis.chrome && globalThis.chrome.runtime && globalThis.chrome.runtime.lastError) || null;
}

function callChromeApi(method, context, args) {
    return new Promise((resolve, reject) => {
        method.call(context, ...args, (result) => {
            const runtimeError = getRuntimeLastError();
            if (runtimeError) {
                reject(new Error(runtimeError.message));
                return;
            }
            resolve(result);
        });
    });
}

function storageGet(keys) {
    if (usesPromiseApi) {
        return webext.storage.local.get(keys);
    }
    return callChromeApi(webext.storage.local.get, webext.storage.local, [keys]);
}

function storageSet(value) {
    if (usesPromiseApi) {
        return webext.storage.local.set(value);
    }
    return callChromeApi(webext.storage.local.set, webext.storage.local, [value]);
}

function queryTabs(queryInfo) {
    if (usesPromiseApi) {
        return webext.tabs.query(queryInfo);
    }
    return callChromeApi(webext.tabs.query, webext.tabs, [queryInfo]);
}

function sendMessageToTab(tabId, payload) {
    if (usesPromiseApi) {
        return webext.tabs.sendMessage(tabId, payload);
    }
    return callChromeApi(webext.tabs.sendMessage, webext.tabs, [tabId, payload]);
}

class FakexyPopup {
    constructor() {
        this.currentData = null;
        this.settings = {
            country: 'ID',
            language: 'id'
        };
        this.applySurfaceMode();
        this.init();
    }

    applySurfaceMode() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('view') === 'sidebar') {
            document.body.classList.add('fakexy-sidebar');
        }
    }

    async init() {
        await this.loadSettings();
        this.generateNewData();
        this.bindEvents();
        this.updateUI();
    }

    async loadSettings() {
        try {
            const stored = await storageGet(['fakexySettings']);
            if (stored.fakexySettings) {
                this.settings = { ...this.settings, ...stored.fakexySettings };
            }
        } catch (e) {
            console.log('Running in standalone mode');
        }
    }

    async saveSettings() {
        try {
            await storageSet({ fakexySettings: this.settings });
        } catch (e) { }
    }

    generateNewData() {
        this.currentData = FakexyGenerator.generate(this.settings.country, null, this.settings.language);
        this.renderPreview();
    }

    renderPreview() {
        const container = document.getElementById('previewContent');
        if (!container || !this.currentData) return;

        // Simplified fields
        const fields = [
            { key: 'First Name', value: this.currentData.firstName },
            { key: 'Last Name', value: this.currentData.lastName },
            { key: 'Full Name', value: this.currentData.fullName },
            { key: 'Address', value: this.currentData.address },
            { key: 'City', value: this.currentData.city },
            { key: 'Province', value: this.currentData.state },
            { key: 'Zip Code', value: this.currentData.zipCode },
            { key: 'Country', value: `${this.currentData.countryFlag} ${this.currentData.countryName}` },
            { key: 'Phone', value: this.currentData.phone }
        ];

        container.innerHTML = fields.map(f => `
      <div class="preview-item">
        <span class="preview-key">${f.key}</span>
        <span class="preview-value" data-copy="${f.value}" title="Click to copy">${f.value}</span>
      </div>
    `).join('');

        // Add click to copy
        container.querySelectorAll('.preview-value').forEach(el => {
            el.addEventListener('click', () => this.copyToClipboard(el));
        });
    }

    copyToClipboard(element) {
        const text = element.dataset.copy;
        navigator.clipboard.writeText(text).then(() => {
            element.classList.add('copied');
            const original = element.textContent;
            element.textContent = '✓ Copied!';
            setTimeout(() => {
                element.classList.remove('copied');
                element.textContent = original;
            }, 1000);
        });
    }

    updateUI() {
        const countrySelect = document.getElementById('countrySelect');
        if (countrySelect) countrySelect.value = this.settings.country;
    }

    bindEvents() {
        // Country select
        document.getElementById('countrySelect')?.addEventListener('change', (e) => {
            this.settings.country = e.target.value;
            this.saveSettings();
            this.generateNewData();
        });

        // Main fill button
        document.getElementById('fillAllBtn')?.addEventListener('click', () => this.fillAllForms());

        // Regenerate button
        document.getElementById('regenerateBtn')?.addEventListener('click', () => {
            this.generateNewData();
            this.showToast('Data baru berhasil dibuat!', 'success');
        });

        // Individual fill buttons
        document.querySelectorAll('.fill-btn').forEach(btn => {
            btn.addEventListener('click', () => this.fillSpecificField(btn.dataset.field));
        });

        // Settings modal
        document.getElementById('settingsBtn')?.addEventListener('click', () => this.openModal('settingsModal'));
        document.getElementById('closeSettingsBtn')?.addEventListener('click', () => this.closeModal('settingsModal'));

        // History modal
        document.getElementById('historyBtn')?.addEventListener('click', () => this.openModal('historyModal'));
        document.getElementById('closeHistoryBtn')?.addEventListener('click', () => this.closeModal('historyModal'));

        // Close modals on backdrop click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal(modal.id);
            });
        });
    }

    openModal(id) {
        document.getElementById(id)?.classList.add('active');
    }

    closeModal(id) {
        document.getElementById(id)?.classList.remove('active');
    }

    async fillAllForms() {
        try {
            const [tab] = await queryTabs({ active: true, currentWindow: true });
            if (!tab || !tab.id) {
                throw new Error('No active tab found');
            }

            const response = await sendMessageToTab(tab.id, {
                action: 'fillAll',
                data: this.currentData
            });

            if (response && response.filled > 0) {
                this.showToast(`${response.filled} field berhasil diisi!`, 'success');
            } else {
                this.showToast('Tidak ada field yang ditemukan', 'error');
            }
        } catch (e) {
            console.error('Fill error:', e);
            this.showToast('Tidak bisa mengisi form di halaman ini', 'error');
        }
    }

    async fillSpecificField(fieldType) {
        try {
            const [tab] = await queryTabs({ active: true, currentWindow: true });
            if (!tab || !tab.id) {
                throw new Error('No active tab found');
            }

            const response = await sendMessageToTab(tab.id, {
                action: 'fillField',
                fieldType,
                data: this.currentData
            });

            if (response && response.filled > 0) {
                this.showToast(`${fieldType} berhasil diisi!`, 'success');
            } else {
                this.showToast(`Field ${fieldType} tidak ditemukan`, 'error');
            }
        } catch (e) {
            console.error('Fill error:', e);
            this.showToast('Tidak bisa mengisi field di halaman ini', 'error');
        }
    }

    showToast(message, type = 'success') {
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.className = `toast ${type}`;

        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => toast.classList.remove('show'), 2500);
    }
}

// Initialize
const fakexyPopup = new FakexyPopup();
