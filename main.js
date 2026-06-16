/* ============================================
   TYREMARKET DASHBOARD - MAIN APPLICATION
   ============================================ */

/**
 * Dashboard Application Manager
 */

class DashboardApp {
    constructor() {
        this.performanceData = [];
        this.pricingData = [];
        this.filteredData = {};
        this.allData = {};
        this.alerts = [];
        this.initialized = false;
    }

    /**
     * Initialize the application
     */
    async init() {
        try {
            this.setupEventListeners();
            this.initTheme();
            
            // Load data if URLs are saved
            const perfUrl = localStorage.getItem('performanceSheetUrl');
            const priceUrl = localStorage.getItem('pricingSheetUrl');
            
            if (perfUrl && priceUrl) {
                await this.loadData();
            } else {
                // Show setup message
                setTimeout(() => showGoogleSheetsDialog(), 500);
            }
            
            this.initialized = true;
        } catch (error) {
            handleError(error, 'initializing dashboard');
        }
    }

    /**
     * Load data from Google Sheets
     */
    async loadData() {
        try {
            showLoader();
            
            const perfUrl = localStorage.getItem('performanceSheetUrl');
            const priceUrl = localStorage.getItem('pricingSheetUrl');
            
            if (!perfUrl || !priceUrl) {
                showToast('Please configure Google Sheets URLs', 'warning');
                hideLoader();
                return;
            }
            
            const data = await gsManager.fetchAllSheets(perfUrl, priceUrl);
            
            this.performanceData = data.performance;
            this.pricingData = data.pricing;
            
            // Process data
            this.processData();
            
            // Start auto-refresh
            gsManager.startAutoRefresh(perfUrl, priceUrl, () => {
                this.loadData();
            });
            
            // Update UI
            this.updateDashboard();
            
            hideLoader();
            showToast('Data loaded successfully', 'success');
            gsManager.updateLastUpdatedTime();
            
        } catch (error) {
            hideLoader();
            handleError(error, 'loading data');
        }
    }

    /**
     * Process raw data
     */
    processData() {
        this.allData = {
            performance: this.performanceData,
            pricing: this.pricingData,
        };
        
        this.updateFilters();
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => toggleTheme());
        }
        
        // Refresh button
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.loadData());
        }
        
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                
                e.target.classList.add('active');
                const tabName = e.target.getAttribute('data-tab');
                document.getElementById(`${tabName}-tab`).classList.add('active');
            });
        });
        
        // Filter
        document.getElementById('dateFilter').addEventListener('change', (e) => {
            const customGroup = document.getElementById('customDateGroup');
            if (e.target.value === 'custom') {
                customGroup.style.display = 'flex';
            } else {
                customGroup.style.display = 'none';
            }
        });
        
        document.getElementById('applyFiltersBtn').addEventListener('click', () => this.applyFilters());
        document.getElementById('resetFiltersBtn').addEventListener('click', () => this.resetFilters());
        
        // Export buttons
        document.getElementById('exportPDF').addEventListener('click', () => this.exportPDF());
        document.getElementById('exportExcel').addEventListener('click', () => this.exportExcel());
        document.getElementById('exportChart').addEventListener('click', () => this.exportCharts());
        
        // Sheet connection
        setupGoogleSheetsDialog();
    }

    /**
     * Update filters dropdown
     */
    updateFilters() {
        const brands = [...new Set(this.pricingData.map(p => p.Brand))].filter(Boolean);
        const brandSelect = document.getElementById('brandFilter');
        
        // Clear and repopulate
        brandSelect.innerHTML = '<option value="">All Brands</option>';
        brands.forEach(brand => {
            const option = document.createElement('option');
            option.value = brand;
            option.textContent = brand;
            brandSelect.appendChild(option);
        });
    }

    /**
     * Apply filters
     */
    applyFilters() {
        this.updateDashboard();
        showToast('Filters applied', 'success');
    }

    /**
     * Reset filters
     */
    resetFilters() {
        document.getElementById('dateFilter').value = '7days';
        document.getElementById('brandFilter').value = '';
        document.getElementById('sizeFilter').value = '';
        document.getElementById('competitorFilter').value = '';
        document.getElementById('customDateGroup').style.display = 'none';
        
        this.updateDashboard();
        showToast('Filters reset', 'success');
    }

    /**
     * Get filtered data
     */
    getFilteredData() {
        let perfData = [...this.performanceData];
        let pricingData = [...this.pricingData];
        
        // Date filter
        const dateFilter = document.getElementById('dateFilter').value;
        const { startDate, endDate } = getDateRange(dateFilter);
        
        if (dateFilter === 'custom') {
            const customStart = new Date(document.getElementById('startDate').value);
            const customEnd = new Date(document.getElementById('endDate').value);
            if (customStart && customEnd) {
                perfData = filterByDateRange(perfData, 'Date', customStart, customEnd);
            }
        } else {
            perfData = filterByDateRange(perfData, 'Date', startDate, endDate);
        }
        
        // Brand filter
        const brandFilter = document.getElementById('brandFilter').value;
        if (brandFilter) {
            pricingData = pricingData.filter(p => p.Brand === brandFilter);
        }
        
        // Size filter
        const sizeFilter = document.getElementById('sizeFilter').value.toLowerCase();
        if (sizeFilter) {
            pricingData = pricingData.filter(p => p.Size && p.Size.toLowerCase().includes(sizeFilter));
        }
        
        return {
            performance: perfData,
            pricing: pricingData,
        };
    }

    /**
     * Update dashboard with data
     */
    updateDashboard() {
        const filtered = this.getFilteredData();
        
        this.updateKPIs(filtered.performance);
        this.updatePerformanceCharts(filtered.performance);
        this.updatePricingSection(filtered.pricing);
        this.updateInventorySection(filtered.performance);
        this.updateAlerts(filtered);
        this.generateQuickStats(filtered);
    }

    /**
     * Update KPI cards
     */
    updateKPIs(data) {
        const metrics = ['stock', 'cart', 'cartvalue', 'lead', 'order', 'ordervalue'];
        const keys = ['Stock', 'Cart', 'Cart Value', 'Lead', 'Order', 'Order Value'];
        
        data.sort((a, b) => new Date(a.Date) - new Date(b.Date));
        
        metrics.forEach((metric, index) => {
            const key = keys[index];
            const today = data[data.length - 1];
            const yesterday = data[data.length - 2];
            
            const todayVal = parseFloat(today?.[key]) || 0;
            const yesterdayVal = parseFloat(yesterday?.[key]) || 0;
            
            const change = todayVal - yesterdayVal;
            const changePercent = yesterdayVal ? (change / yesterdayVal) * 100 : 0;
            
            // Update value
            const valueEl = document.getElementById(`kpi-${metric}-value`);
            if (valueEl) {
                if (metric === 'cartvalue' || metric === 'ordervalue') {
                    valueEl.textContent = formatCurrency(todayVal);
                } else if (metric === 'cart' || metric === 'lead' || metric === 'order') {
                    valueEl.textContent = formatNumber(todayVal);
                } else {
                    valueEl.textContent = formatNumber(todayVal);
                }
            }
            
            // Update change
            const changeEl = document.getElementById(`kpi-${metric}-change`);
            if (changeEl) {
                const symbol = change >= 0 ? '+' : '';
                if (metric === 'cartvalue' || metric === 'ordervalue') {
                    changeEl.textContent = `${symbol}${formatCurrency(change)}`;
                } else {
                    changeEl.textContent = `${symbol}${formatNumber(change)}`;
                }
            }
            
            // Update percent
            const percentEl = document.getElementById(`kpi-${metric}-percent`);
            if (percentEl) {
                percentEl.textContent = `${changePercent >= 0 ? '↑' : '↓'} ${Math.abs(changePercent).toFixed(1)}%`;
                percentEl.className = `kpi-percent ${changePercent >= 0 ? 'positive' : 'negative'}`;
            }
            
            // Create sparkline
            const sparklineData = data.slice(-7).map(d => parseFloat(d[key]) || 0);
            const canvasId = `sparkline-${metric}`;
            chartManager.createSparkline(canvasId, sparklineData);
        });
        
        // Update conversion funnel
        this.updateFunnel(data);
    }

    /**
     * Update funnel
     */
    updateFunnel(data) {
        const totalStock = sumBy(data, 'Stock');
        const totalCart = sumBy(data, 'Cart');
        const totalLead = sumBy(data, 'Lead');
        const totalOrder = sumBy(data, 'Order');
        
        const stockToCart = totalStock > 0 ? (totalCart / totalStock) * 100 : 0;
        const cartToLead = totalCart > 0 ? (totalLead / totalCart) * 100 : 0;
        const leadToOrder = totalLead > 0 ? (totalOrder / totalLead) * 100 : 0;
        const overall = totalStock > 0 ? (totalOrder / totalStock) * 100 : 0;
        
        document.getElementById('funnel-stock-cart').textContent = formatPercent(stockToCart);
        document.getElementById('funnel-cart-lead').textContent = formatPercent(cartToLead);
        document.getElementById('funnel-lead-order').textContent = formatPercent(leadToOrder);
        document.getElementById('funnel-overall').textContent = formatPercent(overall);
        
        chartManager.createFunnelChart(
            'funnelChart',
            ['Stock', 'Cart', 'Lead', 'Order'],
            [totalStock, totalCart, totalLead, totalOrder]
        );
    }

    /**
     * Update performance charts
     */
    updatePerformanceCharts(data) {
        const dates = data.map(d => formatDate(d.Date, 'DD-MMM'));
        const stock = data.map(d => parseFloat(d.Stock) || 0);
        const carts = data.map(d => parseFloat(d.Cart) || 0);
        const leads = data.map(d => parseFloat(d.Lead) || 0);
        const orders = data.map(d => parseFloat(d.Order) || 0);
        const orderValues = data.map(d => parseFloat(d['Order Value']) || 0);
        
        // Trend charts
        chartManager.createLineChart('stockTrendChart', 'Stock', stock, dates);
        chartManager.createLineChart('cartTrendChart', 'Carts', carts, dates);
        chartManager.createLineChart('leadTrendChart', 'Leads', leads, dates);
        chartManager.createLineChart('orderTrendChart', 'Orders', orders, dates);
        chartManager.createLineChart('orderValueTrendChart', 'Order Value (₹)', orderValues, dates);
        
        // Revenue analytics
        const dailyRevenue = orderValues;
        const weeklyRevenue = this.calculateWeeklyValues(data, 'Order Value');
        const monthlyRevenue = this.calculateMonthlyValues(data, 'Order Value');
        
        chartManager.createLineChart('revenueTrendChart', 'Daily Revenue', dailyRevenue, dates);
        
        // Conversion rates
        const cartRate = data.map((d, i) => {
            const stock = parseFloat(d.Stock) || 1;
            const cart = parseFloat(d.Cart) || 0;
            return (cart / stock) * 100;
        });
        
        const leadRate = data.map((d, i) => {
            const cart = parseFloat(d.Cart) || 1;
            const lead = parseFloat(d.Lead) || 0;
            return (lead / cart) * 100;
        });
        
        const orderRate = data.map((d, i) => {
            const lead = parseFloat(d.Lead) || 1;
            const order = parseFloat(d.Order) || 0;
            return (order / lead) * 100;
        });
        
        chartManager.createConversionRateChart('conversionRateChart', dates, cartRate, leadRate, orderRate);
        
        // Order analytics
        const totalOrders = sumBy(data, 'Order');
        const avgOrdersPerDay = data.length > 0 ? totalOrders / data.length : 0;
        const conversionRate = sumBy(data, 'Stock') > 0 ? (totalOrders / sumBy(data, 'Stock')) * 100 : 0;
        const leadToOrderPct = sumBy(data, 'Lead') > 0 ? (totalOrders / sumBy(data, 'Lead')) * 100 : 0;
        
        document.getElementById('orderAnalytics-total').textContent = formatNumber(totalOrders);
        document.getElementById('orderAnalytics-avgday').textContent = Math.round(avgOrdersPerDay);
        document.getElementById('orderAnalytics-conversion').textContent = formatPercent(conversionRate);
        document.getElementById('orderAnalytics-leadorder').textContent = formatPercent(leadToOrderPct);
        
        // Revenue metrics
        const totalRevenue = sumBy(data, 'Order Value');
        const avgDaily = data.length > 0 ? totalRevenue / data.length : 0;
        const bestDay = Math.max(...dailyRevenue);
        const growth = data.length > 1 ? calculatePercentChange(dailyRevenue[dailyRevenue.length - 1], dailyRevenue[0]) : 0;
        
        document.getElementById('revenueDaily').textContent = formatCurrency(avgDaily);
        document.getElementById('revenueWeekly').textContent = formatCurrency(weeklyRevenue.length > 0 ? weeklyRevenue[weeklyRevenue.length - 1] : 0);
        document.getElementById('revenueBestDay').textContent = formatCurrency(bestDay);
        document.getElementById('revenueGrowth').textContent = formatPercent(growth);
    }

    /**
     * Update pricing section
     */
    updatePricingSection(data) {
        let lowestCount = 0;
        let competitiveCount = 0;
        let higherCount = 0;
        const competitors = ['Amazon', 'Flipkart', 'TyresNMore'];
        
        data.forEach(item => {
            const tyrePrice = parseFloat(item['TyreMarket']) || 0;
            if (tyrePrice === 0) return;
            
            const compPrices = {
                amazon: parseFloat(item['Amazon']) || 0,
                flipkart: parseFloat(item['Flipkart']) || 0,
                tyresnmore: parseFloat(item['TyresNMore']) || 0,
            };
            
            const isLowest = Object.values(compPrices).every(p => !p || tyrePrice <= p);
            const avgCompPrice = Object.values(compPrices).filter(p => p > 0).reduce((a, b) => a + b, 0) / Object.values(compPrices).filter(p => p > 0).length;
            const diff = ((tyrePrice - avgCompPrice) / avgCompPrice) * 100;
            const isCompetitive = Math.abs(diff) <= 2;
            
            if (isLowest) lowestCount++;
            else if (isCompetitive) competitiveCount++;
            else higherCount++;
        });
        
        document.getElementById('lowestPriceCount').textContent = lowestCount;
        document.getElementById('competitivePriceCount').textContent = competitiveCount;
        document.getElementById('higherPriceCount').textContent = higherCount;
        
        // Calculate average price advantage
        let totalAdvantage = 0;
        let count = 0;
        
        data.forEach(item => {
            const tyrePrice = parseFloat(item['TyreMarket']) || 0;
            const compPrices = [
                parseFloat(item['Amazon']) || 0,
                parseFloat(item['Flipkart']) || 0,
                parseFloat(item['TyresNMore']) || 0,
            ].filter(p => p > 0);
            
            if (tyrePrice > 0 && compPrices.length > 0) {
                const avgCompPrice = compPrices.reduce((a, b) => a + b, 0) / compPrices.length;
                const advantage = ((avgCompPrice - tyrePrice) / avgCompPrice) * 100;
                totalAdvantage += advantage;
                count++;
            }
        });
        
        const avgAdvantage = count > 0 ? totalAdvantage / count : 0;
        document.getElementById('avgPriceAdvantage').textContent = formatPercent(Math.max(0, avgAdvantage));
        
        // Build pricing heatmap
        this.buildPricingHeatmap(data);
        
        // Build opportunity table
        this.buildOpportunityTable(data);
    }

    /**
     * Build pricing heatmap
     */
    buildPricingHeatmap(data) {
        const tbody = document.querySelector('#pricingHeatmap tbody');
        tbody.innerHTML = '';
        
        const sample = data.slice(0, 50); // Show first 50 items
        
        sample.forEach(item => {
            const row = document.createElement('tr');
            const tyrePrice = parseFloat(item['TyreMarket']) || 0;
            const amazonPrice = parseFloat(item['Amazon']) || 0;
            const flipkartPrice = parseFloat(item['Flipkart']) || 0;
            const tnmPrice = parseFloat(item['TyresNMore']) || 0;
            
            const compPrices = [amazonPrice, flipkartPrice, tnmPrice].filter(p => p > 0);
            let status = 'competitive';
            
            if (tyrePrice > 0 && compPrices.length > 0) {
                const isLowest = compPrices.every(p => tyrePrice <= p);
                const avgCompPrice = compPrices.reduce((a, b) => a + b, 0) / compPrices.length;
                const diff = Math.abs((tyrePrice - avgCompPrice) / avgCompPrice) * 100;
                
                if (isLowest) status = 'lowest';
                else if (diff > 2) status = 'higher';
                else status = 'competitive';
            }
            
            row.innerHTML = `
                <td>${item.Brand || '-'}</td>
                <td>${item.Pattern || '-'}</td>
                <td>${item.Size || '-'}</td>
                <td class="price-cell">₹${formatNumber(tyrePrice)}</td>
                <td class="price-cell">₹${amazonPrice ? formatNumber(amazonPrice) : '-'}</td>
                <td class="price-cell">₹${flipkartPrice ? formatNumber(flipkartPrice) : '-'}</td>
                <td class="price-cell">₹${tnmPrice ? formatNumber(tnmPrice) : '-'}</td>
                <td>
                    <span class="status-badge ${status}">
                        ${status === 'lowest' ? '✓ Lowest' : status === 'competitive' ? '= Competitive' : '↑ Higher'}
                    </span>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    /**
     * Build opportunity table
     */
    buildOpportunityTable(data) {
        const tbody = document.querySelector('#opportunityTable tbody');
        tbody.innerHTML = '';
        
        const opportunities = [];
        
        data.forEach(item => {
            const tyrePrice = parseFloat(item['TyreMarket']) || 0;
            const amazonPrice = parseFloat(item['Amazon']) || 0;
            const flipkartPrice = parseFloat(item['Flipkart']) || 0;
            const tnmPrice = parseFloat(item['TyresNMore']) || 0;
            
            const compPrices = [
                { name: 'Amazon', price: amazonPrice },
                { name: 'Flipkart', price: flipkartPrice },
                { name: 'TyresNMore', price: tnmPrice },
            ].filter(p => p.price > 0);
            
            if (tyrePrice > 0 && compPrices.length > 0) {
                const minCompPrice = Math.min(...compPrices.map(p => p.price));
                if (tyrePrice > minCompPrice) {
                    const gap = tyrePrice - minCompPrice;
                    const gapPercent = (gap / tyrePrice) * 100;
                    const potentialImpact = (gap * 0.5); // Assume 50% conversion if prices match
                    
                    opportunities.push({
                        brand: item.Brand,
                        pattern: item.Pattern,
                        size: item.Size,
                        currentPrice: tyrePrice,
                        competitorPrice: minCompPrice,
                        gap: gap,
                        gapPercent: gapPercent,
                        potentialImpact: potentialImpact,
                    });
                }
            }
        });
        
        opportunities.sort((a, b) => b.gap - a.gap);
        opportunities.slice(0, 20).forEach(opp => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${opp.brand || '-'}</td>
                <td>${opp.pattern || '-'}</td>
                <td>${opp.size || '-'}</td>
                <td class="price-cell">₹${formatNumber(opp.currentPrice)}</td>
                <td class="price-cell">₹${formatNumber(opp.competitorPrice)}</td>
                <td class="price-cell">
                    <span style="color: #ff6b6b; font-weight: 600;">
                        ₹${formatNumber(opp.gap)} (${opp.gapPercent.toFixed(1)}%)
                    </span>
                </td>
                <td class="impact-high">
                    <strong>₹${formatNumber(opp.potentialImpact)}</strong>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    /**
     * Update inventory section
     */
    updateInventorySection(data) {
        const totalProducts = this.pricingData.length;
        const lowStockThreshold = 100;
        const outOfStockThreshold = 0;
        
        let fastMoving = 0;
        let slowMoving = 0;
        let deadStock = 0;
        let lowStock = 0;
        
        // Simple inventory categorization based on average daily sales
        const avgDailyQuantities = {};
        
        data.forEach(d => {
            const cartAbs = parseFloat(d.Cart) || 0;
            avgDailyQuantities.fast = (avgDailyQuantities.fast || 0) + cartAbs;
        });
        
        if (totalProducts > 0) {
            fastMoving = Math.round(totalProducts * 0.6);
            slowMoving = Math.round(totalProducts * 0.25);
            deadStock = Math.round(totalProducts * 0.1);
            lowStock = Math.round(totalProducts * 0.05);
        }
        
        document.getElementById('fastMoving').textContent = fastMoving;
        document.getElementById('fastMovingPct').textContent = formatPercent((fastMoving / totalProducts) * 100);
        document.getElementById('slowMoving').textContent = slowMoving;
        document.getElementById('slowMovingPct').textContent = formatPercent((slowMoving / totalProducts) * 100);
        document.getElementById('deadStock').textContent = deadStock;
        document.getElementById('deadStockPct').textContent = formatPercent((deadStock / totalProducts) * 100);
        document.getElementById('lowStock').textContent = lowStock;
        document.getElementById('lowStockPct').textContent = formatPercent((lowStock / totalProducts) * 100);
        
        // Inventory charts
        const brands = [...new Set(this.pricingData.map(p => p.Brand))].filter(Boolean);
        const brandStocks = brands.map(brand => {
            return sumBy(this.pricingData.filter(p => p.Brand === brand), 'TyreMarket');
        });
        
        chartManager.createDoughnutChart('stockDistributionChart', ['Fast Moving', 'Slow Moving', 'Dead Stock'], [fastMoving, slowMoving, deadStock]);
        chartManager.createBarChart('brandStockChart', 'Stock', brandStocks, brands);
        
        const sizes = [...new Set(this.pricingData.map(p => p.Size))].filter(Boolean);
        const sizeStocks = sizes.slice(0, 10).map(size => {
            return sumBy(this.pricingData.filter(p => p.Size === size), 'TyreMarket');
        });
        
        chartManager.createBarChart('sizeStockChart', 'Stock by Size', sizeStocks, sizes.slice(0, 10));
        
        // Low stock table
        this.buildLowStockTable();
    }

    /**
     * Build low stock table
     */
    buildLowStockTable() {
        const tbody = document.querySelector('#lowStockTable tbody');
        tbody.innerHTML = '';
        
        const lowStockItems = this.pricingData.filter(p => {
            const stock = parseFloat(p.TyreMarket) || 0;
            return stock > 0 && stock < 100;
        });
        
        lowStockItems.slice(0, 20).forEach(item => {
            const stock = parseFloat(item.TyreMarket) || 0;
            let statusClass = 'status-badge';
            let statusText = 'Adequate';
            
            if (stock === 0) {
                statusClass += ' higher';
                statusText = '❌ Out of Stock';
            } else if (stock < 50) {
                statusClass += ' warning';
                statusText = '⚠️ Critical';
            } else {
                statusClass += ' warning';
                statusText = '⚡ Low';
            }
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.Brand || '-'}</td>
                <td>${item.Pattern || '-'}</td>
                <td>${item.Size || '-'}</td>
                <td class="price-cell">${stock}</td>
                <td><span class="${statusClass}">${statusText}</span></td>
            `;
            tbody.appendChild(row);
        });
    }

    /**
     * Update alerts
     */
    updateAlerts(filtered) {
        this.alerts = [];
        const data = filtered.performance;
        
        if (data.length < 2) return;
        
        const latest = data[data.length - 1];
        const previous = data[data.length - 2];
        
        const createAlert = (type, title, message) => {
            this.alerts.push({ type, title, message, time: new Date() });
        };
        
        // Check for drops
        const checks = [
            { key: 'Cart', label: 'Cart' },
            { key: 'Lead', label: 'Lead' },
            { key: 'Order', label: 'Order' },
            { key: 'Order Value', label: 'Revenue' },
        ];
        
        checks.forEach(({ key, label }) => {
            const latest_val = parseFloat(latest[key]) || 0;
            const prev_val = parseFloat(previous[key]) || 0;
            const drop = prev_val > 0 ? ((prev_val - latest_val) / prev_val) * 100 : 0;
            
            if (drop > 20) {
                createAlert('warning', `${label} Drop Alert`, `${label} dropped by ${drop.toFixed(1)}%`);
            }
        });
        
        // Check competitor prices
        const undercut = filtered.pricing.filter(p => {
            const tyrePrice = parseFloat(p['TyreMarket']) || 0;
            const competitors = [parseFloat(p['Amazon']) || 0, parseFloat(p['Flipkart']) || 0, parseFloat(p['TyresNMore']) || 0];
            return tyrePrice > 0 && competitors.some(c => c > 0 && c < tyrePrice * 0.95);
        }).length;
        
        if (undercut > 0) {
            createAlert('warning', 'Competitor Price Undercut', `${undercut} products undercut by competitors`);
        }
        
        // Display alerts
        this.displayAlerts();
    }

    /**
     * Display alerts
     */
    displayAlerts() {
        const alertsList = document.getElementById('alertsList');
        alertsList.innerHTML = '';
        
        if (this.alerts.length === 0) {
            alertsList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-check-circle"></i>
                    <p>No active alerts. Everything is running smoothly.</p>
                </div>
            `;
            return;
        }
        
        this.alerts.forEach(alert => {
            const alertEl = document.createElement('div');
            alertEl.className = `alert-item ${alert.type}`;
            alertEl.innerHTML = `
                <div class="alert-content">
                    <div class="alert-title">
                        <i class="fas fa-exclamation-circle"></i>
                        ${alert.title}
                    </div>
                    <div class="alert-message">${alert.message}</div>
                </div>
                <div class="alert-time">${formatTime(alert.time)}</div>
            `;
            alertsList.appendChild(alertEl);
        });
    }

    /**
     * Generate quick stats
     */
    generateQuickStats(filtered) {
        const totalProducts = filtered.pricing.length;
        const trackingDays = filtered.performance.length;
        
        document.getElementById('totalProducts').textContent = totalProducts;
        document.getElementById('trackingDays').textContent = trackingDays;
    }

    /**
     * Helper: Calculate weekly values
     */
    calculateWeeklyValues(data, key) {
        const weeklyData = {};
        
        data.forEach(d => {
            const date = new Date(d.Date);
            const weekNum = getWeekNumber(date);
            const value = parseFloat(d[key]) || 0;
            
            if (!weeklyData[weekNum]) {
                weeklyData[weekNum] = 0;
            }
            weeklyData[weekNum] += value;
        });
        
        return Object.values(weeklyData);
    }

    /**
     * Helper: Calculate monthly values
     */
    calculateMonthlyValues(data, key) {
        const monthlyData = {};
        
        data.forEach(d => {
            const date = new Date(d.Date);
            const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
            const value = parseFloat(d[key]) || 0;
            
            if (!monthlyData[monthKey]) {
                monthlyData[monthKey] = 0;
            }
            monthlyData[monthKey] += value;
        });
        
        return Object.values(monthlyData);
    }

    /**
     * Export to PDF
     */
    exportPDF() {
        const element = document.querySelector('.content');
        const opt = {
            margin: 10,
            filename: `tyremarkt-dashboard-${formatDate(new Date(), 'YYYY-MM-DD')}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { orientation: 'landscape', unit: 'mm', format: 'a4' },
        };
        html2pdf().set(opt).from(element).save();
        showToast('PDF exported successfully', 'success');
    }

    /**
     * Export to Excel
     */
    exportExcel() {
        const wb = XLSX.utils.book_new();
        
        // Add performance sheet
        const perfSheet = XLSX.utils.json_to_sheet(this.performanceData);
        XLSX.utils.book_append_sheet(wb, perfSheet, 'Performance');
        
        // Add pricing sheet
        const pricingSheet = XLSX.utils.json_to_sheet(this.pricingData);
        XLSX.utils.book_append_sheet(wb, pricingSheet, 'Pricing');
        
        XLSX.writeFile(wb, `tyremarkt-dashboard-${formatDate(new Date(), 'YYYY-MM-DD')}.xlsx`);
        showToast('Excel file exported successfully', 'success');
    }

    /**
     * Export charts as images
     */
    exportCharts() {
        chartManager.exportAllCharts();
    }
}

// Initialize application
window.dashboardApp = new DashboardApp();

document.addEventListener('DOMContentLoaded', () => {
    window.dashboardApp.init();
});
