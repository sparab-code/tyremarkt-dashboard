/* ============================================
   GOOGLE SHEETS INTEGRATION
   ============================================ */

/**
 * Google Sheets Integration Manager
 * Handles fetching and parsing data from Google Sheets
 */

class GoogleSheetsManager {
    constructor(config = {}) {
        this.spreadsheetId = config.spreadsheetId || localStorage.getItem('spreadsheetId') || '';
        this.apiKey = config.apiKey || localStorage.getItem('googleApiKey') || '';
        this.sheetsData = {};
        this.lastUpdated = null;
        this.refreshInterval = config.refreshInterval || 300000; // 5 minutes default
        this.autoRefresh = config.autoRefresh !== false;
        this.refreshTimer = null;
    }

    /**
     * Set API credentials
     */
    setCredentials(spreadsheetId, apiKey) {
        this.spreadsheetId = spreadsheetId;
        this.apiKey = apiKey;
        localStorage.setItem('spreadsheetId', spreadsheetId);
        localStorage.setItem('googleApiKey', apiKey);
    }

    /**
     * Fetch data from Google Sheet using CSV export URL
     * This method uses public CSV export URLs (no API key needed)
     */
    async fetchSheetByCSVUrl(sheetUrl) {
        try {
            showLoader();
            const response = await retryFetch(sheetUrl);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            
            const csv = await response.text();
            const data = this.parseCSV(csv);
            return data;
        } catch (error) {
            console.error('Error fetching sheet by CSV URL:', error);
            handleError(error, 'fetching Google Sheet');
            return [];
        } finally {
            hideLoader();
        }
    }

    /**
     * Parse CSV data
     */
    parseCSV(csv) {
        try {
            const lines = csv.trim().split('\n');
            if (lines.length < 2) return [];
            
            const headers = this.parseCSVLine(lines[0]);
            const data = [];
            
            for (let i = 1; i < lines.length; i++) {
                const values = this.parseCSVLine(lines[i]);
                if (values.length === headers.length) {
                    const row = {};
                    headers.forEach((header, index) => {
                        row[header.trim()] = values[index] ? values[index].trim() : '';
                    });
                    data.push(row);
                }
            }
            
            return data;
        } catch (error) {
            console.error('Error parsing CSV:', error);
            return [];
        }
    }

    /**
     * Parse a single CSV line (handles quoted values)
     */
    parseCSVLine(line) {
        const result = [];
        let current = '';
        let insideQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            const nextChar = line[i + 1];
            
            if (char === '"') {
                if (insideQuotes && nextChar === '"') {
                    current += '"';
                    i++;
                } else {
                    insideQuotes = !insideQuotes;
                }
            } else if (char === ',' && !insideQuotes) {
                result.push(current);
                current = '';
            } else {
                current += char;
            }
        }
        
        result.push(current);
        return result;
    }

    /**
     * Fetch both sheets (Performance and Pricing)
     */
    async fetchAllSheets(performanceUrl, pricingUrl) {
        try {
            showLoader();
            
            const [performanceData, pricingData] = await Promise.all([
                this.fetchSheetByCSVUrl(performanceUrl),
                this.fetchSheetByCSVUrl(pricingUrl),
            ]);
            
            this.sheetsData.performance = performanceData;
            this.sheetsData.pricing = pricingData;
            this.lastUpdated = new Date();
            
            hideLoader();
            return {
                performance: performanceData,
                pricing: pricingData,
                lastUpdated: this.lastUpdated,
            };
        } catch (error) {
            console.error('Error fetching all sheets:', error);
            handleError(error, 'fetching sheets');
            return { performance: [], pricing: [], lastUpdated: null };
        }
    }

    /**
     * Get performance data
     */
    getPerformanceData() {
        return this.sheetsData.performance || [];
    }

    /**
     * Get pricing data
     */
    getPricingData() {
        return this.sheetsData.pricing || [];
    }

    /**
     * Start auto-refresh
     */
    startAutoRefresh(performanceUrl, pricingUrl, onRefresh) {
        if (this.refreshTimer) clearInterval(this.refreshTimer);
        
        this.refreshTimer = setInterval(async () => {
            console.log('Auto-refreshing data...');
            const data = await this.fetchAllSheets(performanceUrl, pricingUrl);
            if (onRefresh) onRefresh(data);
            this.updateLastUpdatedTime();
        }, this.refreshInterval);
    }

    /**
     * Stop auto-refresh
     */
    stopAutoRefresh() {
        if (this.refreshTimer) {
            clearInterval(this.refreshTimer);
            this.refreshTimer = null;
        }
    }

    /**
     * Update the last updated timestamp display
     */
    updateLastUpdatedTime() {
        const element = document.getElementById('lastUpdated');
        if (element && this.lastUpdated) {
            const time = formatTime(this.lastUpdated);
            element.textContent = `Last updated: ${time}`;
        }
    }
}

/**
 * Convert standard Google Sheets share URL to CSV export URL
 * @param {string} shareUrl - The regular Google Sheets share URL
 * @returns {string} The CSV export URL
 */
function convertGoogleSheetsURLtoCSV(shareUrl) {
    try {
        // Extract spreadsheet ID from various URL formats
        let spreadsheetId = '';
        
        if (shareUrl.includes('/d/')) {
            // Standard format: https://docs.google.com/spreadsheets/d/[ID]/edit...
            const match = shareUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
            if (match) spreadsheetId = match[1];
        } else if (shareUrl.includes('open?id=')) {
            // Old format
            const match = shareUrl.match(/id=([a-zA-Z0-9-_]+)/);
            if (match) spreadsheetId = match[1];
        }
        
        if (!spreadsheetId) {
            throw new Error('Could not extract spreadsheet ID from URL');
        }
        
        // Return CSV export URL
        // For specific sheet, add: &gid=SHEET_ID
        return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv`;
    } catch (error) {
        console.error('Error converting Google Sheets URL:', error);
        showToast('Invalid Google Sheets URL', 'error');
        return '';
    }
}

/**
 * Get CSV export URL for specific sheet tab
 * @param {string} spreadsheetId - The spreadsheet ID
 * @param {number} sheetId - The sheet/tab ID (gid parameter)
 * @returns {string} The CSV export URL
 */
function getSheetTabCSVUrl(spreadsheetId, sheetId = 0) {
    return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv&gid=${sheetId}`;
}

/**
 * Initialize Google Sheets Manager
 */
let gsManager = new GoogleSheetsManager({
    autoRefresh: true,
    refreshInterval: 300000, // 5 minutes
});

/**
 * Setup Google Sheets Connection Dialog
 */
function setupGoogleSheetsDialog() {
    const dialogHTML = `
        <div id="sheetsDialog" class="modal" style="display: none;">
            <div class="modal-content" style="
                background: var(--card-light);
                border-radius: 12px;
                padding: 2rem;
                max-width: 600px;
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
            ">
                <h2 style="margin-bottom: 1.5rem; color: var(--text-primary);">
                    Connect Google Sheets
                </h2>
                
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">
                        Performance Sheet URL
                    </label>
                    <input type="text" id="performanceSheetUrl" class="filter-input" style="width: 100%;" 
                           placeholder="Paste your Google Sheets CSV export URL here">
                    <small style="color: var(--text-light); margin-top: 0.5rem; display: block;">
                        Share the sheet, copy the link, and we'll convert it automatically
                    </small>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-secondary);">
                        Pricing Sheet URL
                    </label>
                    <input type="text" id="pricingSheetUrl" class="filter-input" style="width: 100%;" 
                           placeholder="Paste your Google Sheets CSV export URL here">
                </div>
                
                <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                    <button class="btn-text" onclick="document.getElementById('sheetsDialog').style.display = 'none';">
                        Cancel
                    </button>
                    <button class="btn-primary" onclick="saveGoogleSheetsUrls();">
                        Connect & Load Data
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Check if dialog already exists
    if (!document.getElementById('sheetsDialog')) {
        document.body.insertAdjacentHTML('beforeend', dialogHTML);
    }
}

/**
 * Show Google Sheets connection dialog
 */
function showGoogleSheetsDialog() {
    setupGoogleSheetsDialog();
    document.getElementById('sheetsDialog').style.display = 'flex';
    document.getElementById('sheetsDialog').style.alignItems = 'center';
    document.getElementById('sheetsDialog').style.justifyContent = 'center';
    document.getElementById('sheetsDialog').style.position = 'fixed';
    document.getElementById('sheetsDialog').style.top = '0';
    document.getElementById('sheetsDialog').style.left = '0';
    document.getElementById('sheetsDialog').style.width = '100%';
    document.getElementById('sheetsDialog').style.height = '100%';
    document.getElementById('sheetsDialog').style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    document.getElementById('sheetsDialog').style.zIndex = '1001';
}

/**
 * Save and load Google Sheets URLs
 */
async function saveGoogleSheetsUrls() {
    const performanceUrl = document.getElementById('performanceSheetUrl').value.trim();
    const pricingUrl = document.getElementById('pricingSheetUrl').value.trim();
    
    if (!performanceUrl || !pricingUrl) {
        showToast('Please enter both sheet URLs', 'warning');
        return;
    }
    
    // Convert if necessary
    const perfUrl = performanceUrl.includes('/export') ? performanceUrl : convertGoogleSheetsURLtoCSV(performanceUrl);
    const priceUrl = pricingUrl.includes('/export') ? pricingUrl : convertGoogleSheetsURLtoCSV(pricingUrl);
    
    if (!perfUrl || !priceUrl) {
        showToast('Invalid Google Sheets URLs', 'error');
        return;
    }
    
    // Save URLs to localStorage
    localStorage.setItem('performanceSheetUrl', perfUrl);
    localStorage.setItem('pricingSheetUrl', priceUrl);
    
    // Hide dialog
    document.getElementById('sheetsDialog').style.display = 'none';
    
    // Load data
    const data = await gsManager.fetchAllSheets(perfUrl, priceUrl);
    
    if (data.performance.length > 0 && data.pricing.length > 0) {
        showToast('Google Sheets connected successfully!', 'success');
        gsManager.updateLastUpdatedTime();
        
        // Trigger dashboard update
        if (window.dashboardApp) {
            window.dashboardApp.loadData();
        }
    } else {
        showToast('Connected but no data found. Check your sheet structure.', 'warning');
    }
}

/**
 * Setup Google Sheets on initialization
 */
document.addEventListener('DOMContentLoaded', () => {
    const savedPerfUrl = localStorage.getItem('performanceSheetUrl');
    const savedPriceUrl = localStorage.getItem('pricingSheetUrl');
    
    if (!savedPerfUrl || !savedPriceUrl) {
        // Show setup dialog if no URLs saved
        setTimeout(() => {
            const message = document.createElement('div');
            message.style.cssText = `
                position: fixed;
                top: 100px;
                left: 50%;
                transform: translateX(-50%);
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 1.5rem 2rem;
                border-radius: 12px;
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
                z-index: 999;
                cursor: pointer;
                max-width: 400px;
                text-align: center;
            `;
            message.innerHTML = `
                <strong>Connect Google Sheets</strong><br>
                <small>Click here to set up your data source</small>
            `;
            message.addEventListener('click', showGoogleSheetsDialog);
            document.body.appendChild(message);
            
            setTimeout(() => message.remove(), 10000);
        }, 1000);
    }
});

/**
 * Export current data to CSV
 */
function exportDataToCSV(data, filename = 'data.csv') {
    exportToCSV(data, filename);
}

/**
 * Export current data to Excel
 */
function exportDataToExcel(data, sheetName = 'Data', filename = 'data.xlsx') {
    exportToExcel(data, sheetName, filename);
}

/**
 * Test Google Sheets connection
 */
async function testGoogleSheetsConnection(perfUrl, priceUrl) {
    try {
        showLoader();
        const data = await gsManager.fetchAllSheets(perfUrl, priceUrl);
        hideLoader();
        
        if (data.performance.length > 0 && data.pricing.length > 0) {
            showToast(
                `Connected! Found ${data.performance.length} performance records and ${data.pricing.length} pricing records`,
                'success'
            );
            return true;
        } else {
            showToast('Connected but no data found', 'warning');
            return false;
        }
    } catch (error) {
        hideLoader();
        showToast('Connection failed: ' + error.message, 'error');
        return false;
    }
}
