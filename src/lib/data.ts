// This file simulates fetching data from a source like Google Sheets.
// In a real application, you would replace these functions with API calls.

export interface KpiData {
  power: number;
  powerTrend: number;
  battery: number;
  batteryTrend: number;
  efficiency: number;
  efficiencyTrend: number;
  heat: number;
  heatTrend: number;
}

export interface SystemAlert {
  id: number;
  severity: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
}

const now = new Date();

// Generate time series data for the last 24 hours (1440 minutes)
const generateTimeSeries = (minutes: number, fn: (i: number) => Record<string, any>) => {
  const data = [];
  for (let i = 0; i < minutes; i++) {
    const time = new Date(now.getTime() - (minutes - i) * 60 * 1000);
    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ...fn(i),
    });
  }
  return data;
};

const electricityData = generateTimeSeries(1440, i => {
  // Simulate daily power generation cycle
  const cycle = Math.sin((i / 1440) * Math.PI * 2 - Math.PI / 2) + 1; // 24h cycle
  const noise = (Math.random() - 0.5) * 10;
  const power = Math.max(0, cycle * 500 + noise);
  return { power };
});

const batteryData = generateTimeSeries(1440, i => {
    const power = electricityData[i].power;
    const baseVoltage = 3.7;
    const voltage = baseVoltage + (power > 50 ? (power / 500) * 0.5 : -0.1) + (Math.random() - 0.5) * 0.05;
    const current = power > 50 ? power / voltage + (Math.random() - 0.5) * 0.2 : 0;
    
    // Simulate charge percentage change
    let percentage = 50 + (i / 1440) * 20; // base charge over time
    percentage += (power / 500) * 10;
    percentage = Math.min(100, Math.max(0, percentage));
  
    return { voltage, current, percentage };
});

const wasteHeatData = generateTimeSeries(1440, i => {
    const cycle = Math.sin((i / 1440) * Math.PI * 2 - Math.PI / 2) + 1;
    const baseTemp = 200;
    const tempIn = baseTemp + cycle * 150 + (Math.random() - 0.5) * 20;
    const efficiency = 0.6 + (Math.random() - 0.5) * 0.1;
    const tempOut = tempIn * (1 - efficiency) + (Math.random() - 0.5) * 10;
    return { tempIn, tempOut };
});


const alerts: SystemAlert[] = [
    { id: 1, severity: 'critical', message: 'Inverter temperature exceeds 85°C. Risk of shutdown.', timestamp: '10:30 AM' },
    { id: 2, severity: 'warning', message: 'Battery charge cycle count approaching limit.', timestamp: '09:15 AM' },
    { id: 3, severity: 'info', message: 'System software updated to v2.1.5.', timestamp: '08:00 AM' },
    { id: 4, severity: 'warning', message: 'TEG module efficiency dropped by 5%.', timestamp: 'Yesterday' },
];

const calculateTrend = (series: number[], points: number) => {
    if (series.length < points) return 0;
    const currentSlice = series.slice(-points);
    const previousSlice = series.slice(-points * 2, -points);
    const currentAvg = currentSlice.reduce((a, b) => a + b, 0) / points;
    const previousAvg = previousSlice.reduce((a, b) => a + b, 0) / points;
    if (previousAvg === 0) return currentAvg > 0 ? 100 : 0;
    return ((currentAvg - previousAvg) / previousAvg) * 100;
};


export const getDashboardData = async () => {
    const powerSeries = electricityData.map(d => d.power);
    const batterySeries = batteryData.map(d => d.percentage);
    const tempInSeries = wasteHeatData.map(d => d.tempIn);
    const tempOutSeries = wasteHeatData.map(d => d.tempOut);
    
    const power = powerSeries[powerSeries.length - 1];
    const percentage = batterySeries[batterySeries.length - 1];

    const tempIn = tempInSeries[tempInSeries.length - 1];
    const tempOut = tempOutSeries[tempOutSeries.length - 1];
    
    const efficiency = tempIn > 0 ? ((tempIn - tempOut) / tempIn) * 100 : 0;

    const heatRecovered = (tempInSeries.reduce((sum, temp, i) => sum + (temp - tempOutSeries[i]), 0) * 1.2 * 1000) / 3600000; // Simplified calculation

    return {
        electricity: {
            current: power,
            timeSeries: electricityData.slice(-240), // last 4 hours
        },
        battery: {
            percentage: percentage,
            voltage: batteryData[batteryData.length - 1].voltage,
            current: batteryData[batteryData.length - 1].current,
            timeSeries: batteryData.slice(-240), // last 4 hours
        },
        wasteHeat: {
            tempIn: tempIn,
            tempOut: tempOut,
            timeSeries: wasteHeatData.slice(-240), // last 4 hours
        },
        kpi: {
            power: power,
            powerTrend: calculateTrend(powerSeries, 60),
            battery: percentage,
            batteryTrend: calculateTrend(batterySeries, 60),
            efficiency: efficiency,
            efficiencyTrend: calculateTrend(wasteHeatData.map(d => (d.tempIn-d.tempOut)/d.tempIn), 60),
            heat: heatRecovered,
            heatTrend: calculateTrend(wasteHeatData.map((d,i) => (d.tempIn - wasteHeatData[i].tempOut)), 60)
        },
    };
};

export const getKpiData = async (): Promise<KpiData> => {
    const data = await getDashboardData();
    return data.kpi;
};

export const getAlerts = async (): Promise<SystemAlert[]> => {
    // In a real scenario, this would filter for recent/active alerts.
    // Here we randomly return a subset to simulate a live feed.
    return alerts.filter(() => Math.random() > 0.3).sort((a,b) => a.id - b.id);
};
