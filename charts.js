/* ============================================
   CHART.JS CONFIGURATIONS
   ============================================ */

/**
 * Chart Manager - Handles all Chart.js instances
 */

class ChartManager {
    constructor() {
        this.charts = {};
        this.chartDefaults = {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12,
                            weight: '600',
                        },
                        usePointStyle: true,
                        color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
                    },
                },
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false,
                    },
                    ticks: {
                        color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
                        font: {
                            size: 11,
                        },
                    },
                },
                y: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false,
                    },
                    ticks: {
                        color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
                        font: {
                            size: 11,
                        },
                    },
                },
            },
        };
    }

    /**
     * Create a line chart
     */
    createLineChart(canvasId, label, data, dates, options = {}) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        const config = {
            type: 'line',
            data: {
                labels: dates,
                datasets: [
                    {
                        label: label,
                        data: data,
                        borderColor: '#667eea',
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 3,
                        pointBackgroundColor: '#667eea',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointHoverRadius: 5,
                    },
                ],
            },
            options: {
                ...this.chartDefaults,
                ...options,
            },
        };

        this.charts[canvasId] = new Chart(ctx, config);
        return this.charts[canvasId];
    }

    /**
     * Create a bar chart
     */
    createBarChart(canvasId, label, data, labels, options = {}) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        const config = {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: label,
                        data: data,
                        backgroundColor: 'rgba(102, 126, 234, 0.8)',
                        borderColor: '#667eea',
                        borderWidth: 1,
                        borderRadius: 6,
                    },
                ],
            },
            options: {
                ...this.chartDefaults,
                indexAxis: options.indexAxis || 'x',
                ...options,
            },
        };

        this.charts[canvasId] = new Chart(ctx, config);
        return this.charts[canvasId];
    }

    /**
     * Create a funnel chart using bar chart
     */
    createFunnelChart(canvasId, labels, values) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        const colors = ['#667eea', '#764ba2', '#43e97b', '#f5576c'];

        const config = {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Funnel Values',
                        data: values,
                        backgroundColor: colors.slice(0, labels.length),
                        borderColor: colors.slice(0, labels.length),
                        borderWidth: 1,
                        borderRadius: 6,
                    },
                ],
            },
            options: {
                ...this.chartDefaults,
                indexAxis: 'x',
                scales: {
                    y: {
                        beginAtZero: true,
                    },
                },
            },
        };

        this.charts[canvasId] = new Chart(ctx, config);
        return this.charts[canvasId];
    }

    /**
     * Create a doughnut/pie chart
     */
    createDoughnutChart(canvasId, labels, data, title = '') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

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

        const config = {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [
                    {
                        data: data,
                        backgroundColor: colors.slice(0, labels.length),
                        borderColor: getComputedStyle(document.documentElement).getPropertyValue('--card-light'),
                        borderWidth: 2,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: {
                                size: 12,
                                weight: '600',
                            },
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
                        },
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const sum = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / sum) * 100).toFixed(1);
                                return `${label}: ${formatNumber(value)} (${percentage}%)`;
                            },
                        },
                    },
                },
            },
        };

        this.charts[canvasId] = new Chart(ctx, config);
        return this.charts[canvasId];
    }

    /**
     * Create a multi-line chart
     */
    createMultiLineChart(canvasId, datasets, labels, options = {}) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        const colors = ['#667eea', '#764ba2', '#43e97b', '#f5576c', '#ffd700'];

        const chartDatasets = datasets.map((dataset, index) => ({
            label: dataset.label,
            data: dataset.data,
            borderColor: colors[index % colors.length],
            backgroundColor: colors[index % colors.length] + '20',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 2,
            pointHoverRadius: 4,
        }));

        const config = {
            type: 'line',
            data: {
                labels: labels,
                datasets: chartDatasets,
            },
            options: {
                ...this.chartDefaults,
                ...options,
            },
        };

        this.charts[canvasId] = new Chart(ctx, config);
        return this.charts[canvasId];
    }

    /**
     * Create a horizontal bar chart for competitor comparison
     */
    createCompetitorComparisonChart(canvasId, competitors, tyreMarketData) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        const config = {
            type: 'bar',
            data: {
                labels: competitors.map(c => c.name),
                datasets: [
                    {
                        label: 'TyreMarket',
                        data: tyreMarketData,
                        backgroundColor: '#667eea',
                        borderColor: '#667eea',
                        borderWidth: 1,
                        borderRadius: 6,
                    },
                    ...competitors.map((comp, index) => ({
                        label: comp.name,
                        data: comp.prices,
                        backgroundColor: ['#764ba2', '#43e97b', '#f5576c'][index % 3],
                        borderRadius: 6,
                    })),
                ],
            },
            options: {
                ...this.chartDefaults,
                indexAxis: 'y',
            },
        };

        this.charts[canvasId] = new Chart(ctx, config);
        return this.charts[canvasId];
    }

    /**
     * Create sparkline chart (small inline chart)
     */
    createSparkline(canvasId, data, color = '#667eea') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        const config = {
            type: 'line',
            data: {
                labels: Array.from({ length: data.length }, (_, i) => i),
                datasets: [
                    {
                        data: data,
                        borderColor: color,
                        backgroundColor: color + '20',
                        borderWidth: 1,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 0,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false,
                    },
                    tooltip: {
                        enabled: false,
                    },
                },
                scales: {
                    x: {
                        display: false,
                    },
                    y: {
                        display: false,
                    },
                },
            },
        };

        this.charts[canvasId] = new Chart(ctx, config);
        return this.charts[canvasId];
    }

    /**
     * Create conversion rate chart
     */
    createConversionRateChart(canvasId, labels, cartRate, leadRate, orderRate) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        const config = {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Cart Conversion %',
                        data: cartRate,
                        borderColor: '#667eea',
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        yAxisID: 'y',
                    },
                    {
                        label: 'Lead Conversion %',
                        data: leadRate,
                        borderColor: '#764ba2',
                        backgroundColor: 'rgba(118, 75, 162, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        yAxisID: 'y',
                    },
                    {
                        label: 'Order Conversion %',
                        data: orderRate,
                        borderColor: '#43e97b',
                        backgroundColor: 'rgba(67, 233, 123, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        yAxisID: 'y',
                    },
                ],
            },
            options: {
                ...this.chartDefaults,
                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        ticks: {
                            callback: function (value) {
                                return value + '%';
                            },
                        },
                    },
                },
            },
        };

        this.charts[canvasId] = new Chart(ctx, config);
        return this.charts[canvasId];
    }

    /**
     * Destroy a specific chart
     */
    destroyChart(canvasId) {
        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
            delete this.charts[canvasId];
        }
    }

    /**
     * Destroy all charts
     */
    destroyAllCharts() {
        Object.keys(this.charts).forEach(canvasId => {
            this.destroyChart(canvasId);
        });
    }

    /**
     * Update chart data
     */
    updateChartData(canvasId, newData) {
        if (this.charts[canvasId]) {
            this.charts[canvasId].data.datasets[0].data = newData;
            this.charts[canvasId].update();
        }
    }

    /**
     * Export chart as image
     */
    exportChartAsImage(canvasId, filename = 'chart.png') {
        if (this.charts[canvasId]) {
            const canvas = this.charts[canvasId].canvas;
            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png');
            link.download = filename;
            link.click();
            showToast('Chart exported successfully', 'success');
        }
    }

    /**
     * Export all charts as images
     */
    exportAllCharts() {
        Object.keys(this.charts).forEach((canvasId, index) => {
            setTimeout(() => {
                this.exportChartAsImage(canvasId, `chart-${index + 1}.png`);
            }, index * 200);
        });
    }
}

// Initialize Chart Manager
let chartManager = new ChartManager();

// Helper function to format chart numbers
Chart.defaults.plugins.tooltip.callbacks.label = function (context) {
    if (typeof context.parsed.y === 'number') {
        if (context.raw > 100) {
            return formatCurrency(context.raw);
        }
        return formatNumber(context.raw);
    }
    return context.raw;
};
