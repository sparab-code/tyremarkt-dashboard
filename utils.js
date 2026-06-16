/* ============================================
   TYREMARKET DASHBOARD - UTILITIES
   ============================================ */

/**
 * Utility Functions for Data Processing and UI Management
 */

// ============================================
// FORMATTING FUNCTIONS
// ============================================

const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
};

const formatNumber = (value) => {
    return new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
};

const formatPercent = (value, decimals = 1) => {
    return (Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals)).toFixed(decimals) + '%';
};

const formatDate = (date, format = 'DD-MMM') => {
    if (typeof date === 'string') {
        date = new Date(date);
    }
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthShort = monthNames[d.getMonth()];
    
    if (format === 'DD-MMM') return `${day}-${monthShort}`;
    if (format === 'YYYY-MM-DD') return `${year}-${month}-${day}`;
    if (format === 'DD/MM/YYYY') return `${day}/${month}/${year}`;
    return d.toLocaleDateString();
};

const formatTime = (date) => {
    if (typeof date === 'string') {
        date = new Date(date);
    }
    return date.toLocaleTimeString('en-IN', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
};

// ============================================
// DATE FUNCTIONS
// ============================================

const getDateRange = (type) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let startDate, endDate;
    
    switch (type) {
        case 'today':
            startDate = new Date(today);
            endDate = new Date(today);
            break;
        case 'yesterday':
            startDate = new Date(today);
            startDate.setDate(startDate.getDate() - 1);
            endDate = new Date(startDate);
            break;
        case '7days':
            startDate = new Date(today);
            startDate.setDate(startDate.getDate() - 7);
            endDate = new Date(today);
            break;
        case '15days':
            startDate = new Date(today);
            startDate.setDate(startDate.getDate() - 15);
            endDate = new Date(today);
            break;
        case '30days':
            startDate = new Date(today);
            startDate.setDate(startDate.getDate() - 30);
            endDate = new Date(today);
            break;
        case 'month':
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
            endDate = new Date(today);
            break;
        default:
            startDate = new Date(today);
            startDate.setDate(startDate.getDate() - 7);
            endDate = new Date(today);
    }
    
    return { startDate, endDate };
};

const getDaysDifference = (date1, date2) => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2 - d1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

const getWeekNumber = (date) => {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
};

// ============================================
// ARRAY & OBJECT FUNCTIONS
// ============================================

const groupBy = (array, key) => {
    return array.reduce((result, item) => {
        const group = item[key];
        if (!result[group]) {
            result[group] = [];
        }
        result[group].push(item);
        return result;
    }, {});
};

const sumBy = (array, key) => {
    return array.reduce((sum, item) => sum + (parseFloat(item[key]) || 0), 0);
};

const averageBy = (array, key) => {
    if (array.length === 0) return 0;
    return sumBy(array, key) / array.length;
};

const maxBy = (array, key) => {
    return Math.max(...array.map(item => parseFloat(item[key]) || 0));
};

const minBy = (array, key) => {
    return Math.min(...array.map(item => parseFloat(item[key]) || 0));
};

const filterByDateRange = (array, dateKey, startDate, endDate) => {
    return array.filter(item => {
        const itemDate = new Date(item[dateKey]);
        return itemDate >= startDate && itemDate <= endDate;
    });
};

const sortBy = (array, key, order = 'asc') => {
    return [...array].sort((a, b) => {
        const aVal = a[key];
        const bVal = b[key];
        
        if (typeof aVal === 'string') {
            return order === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        
        return order === 'asc' ? aVal - bVal : bVal - aVal;
    });
};

const getDuplicates = (array, key) => {
    const seen = {};
    return array.filter(item => {
        const val = item[key];
        if (seen[val]) {
            return true;
        }
        seen[val] = true;
        return false;
    });
};

// ============================================
// CALCULATION FUNCTIONS
// ============================================

const calculatePercentChange = (current, previous) => {
    if (previous === 0) return current > 0 ? 100 : 0;
    return ((current - previous) / Math.abs(previous)) * 100;
};

const calculateGrowth = (values) => {
    if (values.length < 2) return 0;
    const first = values[0];
    const last = values[values.length - 1];
    return calculatePercentChange(last, first);
};

const calculateMovingAverage = (values, window = 7) => {
    const result = [];
    for (let i = 0; i < values.length; i++) {
        const start = Math.max(0, i - window + 1);
        const slice = values.slice(start, i + 1);
        const avg = slice.reduce((a, b) => a + b, 0) / slice.length;
        result.push(avg);
    }
    return result;
};

const calculateTrendLine = (values) => {
    const n = values.length;
    if (n < 2) return values;
    
    const x = Array.from({ length: n }, (_, i) => i);
    const y = values;
    
    const xMean = x.reduce((a, b) => a + b) / n;
    const yMean = y.reduce((a, b) => a + b) / n;
    
    const numerator = x.reduce((sum, xi, i) => sum + (xi - xMean) * (y[i] - yMean), 0);
    const denominator = x.reduce((sum, xi) => sum + Math.pow(xi - xMean, 2), 0);
    
    const slope = numerator / denominator;
    const intercept = yMean - slope * xMean;
    
    return x.map(xi => slope * xi + intercept);
};

// ============================================
// COMPARISON FUNCTIONS
// ============================================

const priceComparison = (tyreMarketPrice, competitorPrice) => {
    const diff = competitorPrice - tyreMarketPrice;
    const percent = (diff / competitorPrice) * 100;
    
    return {
        difference: diff,
        percent: percent,
        isLower: diff > 0,
        isCompetitive: Math.abs(percent) <= 2,
    };
};

const compareMultiplePrices = (myPrice, prices) => {
    const comparisons = {};
    let totalAdvantage = 0;
    let competitiveCount = 0;
    
    for (const [key, price] of Object.entries(prices)) {
        if (price && price > 0) {
            const comp = priceComparison(myPrice, price);
            comparisons[key] = comp;
            totalAdvantage += comp.percent;
            if (comp.isCompetitive) competitiveCount++;
        }
    }
    
    const avgAdvantage = totalAdvantage / Object.keys(comparisons).length;
    
    return {
        comparisons,
        averageAdvantage: avgAdvantage,
        competitiveCount,
    };
};

// ============================================
// STRING FUNCTIONS
// ============================================

const capitalize = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

const truncate = (str, length = 50) => {
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
};

const sanitizeInput = (str) => {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
};

// ============================================
// DOM FUNCTIONS
// ============================================

const showLoader = () => {
    document.getElementById('loader').classList.add('active');
};

const hideLoader = () => {
    document.getElementById('loader').classList.remove('active');
};

const showToast = (message, type = 'info', duration = 3000) => {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, duration);
};

const toggleTheme = () => {
    document.documentElement.classList.toggle('dark-mode');
    const isDark = document.documentElement.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
};

const initTheme = () => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.documentElement.classList.add('dark-mode');
    }
};

// ============================================
// STORAGE FUNCTIONS
// ============================================

const getLocalStorage = (key, defaultValue = null) => {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    } catch (error) {
        console.error(`Error reading localStorage key "${key}":`, error);
        return defaultValue;
    }
};

const setLocalStorage = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Error writing localStorage key "${key}":`, error);
    }
};

const clearLocalStorage = (key) => {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error(`Error clearing localStorage key "${key}":`, error);
    }
};

// ============================================
// API & FETCH FUNCTIONS
// ============================================

const fetchWithTimeout = (url, options = {}, timeout = 10000) => {
    return Promise.race([
        fetch(url, options),
        new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Fetch timeout')), timeout)
        ),
    ]);
};

const retryFetch = async (url, options = {}, retries = 3, delay = 1000) => {
    for (let i = 0; i < retries; i++) {
        try {
            return await fetchWithTimeout(url, options);
        } catch (error) {
            if (i === retries - 1) throw error;
            await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
        }
    }
};

// ============================================
// EXPORT FUNCTIONS
// ============================================

const exportToCSV = (data, filename = 'export.csv') => {
    if (data.length === 0) {
        showToast('No data to export', 'warning');
        return;
    }
    
    const headers = Object.keys(data[0]);
    const csv = [
        headers.join(','),
        ...data.map(row =>
            headers.map(header => {
                const value = row[header];
                if (typeof value === 'string' && value.includes(',')) {
                    return `"${value}"`;
                }
                return value;
            }).join(',')
        ),
    ].join('\n');
    
    downloadFile(csv, filename, 'text/csv');
};

const exportToExcel = (data, sheetName = 'Sheet1', filename = 'export.xlsx') => {
    try {
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, sheetName);
        XLSX.writeFile(wb, filename);
        showToast('Excel file downloaded successfully', 'success');
    } catch (error) {
        console.error('Error exporting to Excel:', error);
        showToast('Error exporting to Excel', 'error');
    }
};

const downloadFile = (content, filename, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`${filename} downloaded successfully`, 'success');
};

// ============================================
// VALIDATION FUNCTIONS
// ============================================

const isValidDate = (dateString) => {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
};

const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

const isValidNumber = (value) => {
    return !isNaN(parseFloat(value)) && isFinite(value);
};

// ============================================
// CHART COLOR PALETTE
// ============================================

const chartColors = {
    primary: '#667eea',
    secondary: '#764ba2',
    success: '#43e97b',
    warning: '#ffd700',
    danger: '#ff6b6b',
    info: '#00f2fe',
    light: '#f8f9fa',
    dark: '#1a202c',
};

const getChartColor = (index) => {
    const colors = [
        '#667eea',
        '#764ba2',
        '#43e97b',
        '#f5576c',
        '#ffd700',
        '#00f2fe',
        '#f093fb',
        '#4facfe',
    ];
    return colors[index % colors.length];
};

// ============================================
// ANIMATION FUNCTIONS
// ============================================

const animateValue = (element, start, end, duration = 1000) => {
    let startTime = null;
    
    const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = start + (end - start) * progress;
        element.textContent = formatNumber(Math.round(current));
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };
    
    requestAnimationFrame(animate);
};

const animateValueCurrency = (element, start, end, duration = 1000) => {
    let startTime = null;
    
    const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = start + (end - start) * progress;
        element.textContent = formatCurrency(Math.round(current));
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };
    
    requestAnimationFrame(animate);
};

// ============================================
// ERROR HANDLING
// ============================================

const handleError = (error, context = '') => {
    console.error(`Error ${context}:`, error);
    const message = error.message || 'An unexpected error occurred';
    showToast(message, 'error');
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
});
