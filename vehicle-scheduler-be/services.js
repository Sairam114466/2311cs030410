const axios = require('axios');

const BASE_URL = 'http://4.224.186.213/evaluation-service';

async function getOptimalSchedule(depotId, authHeader) {
    // 1. Fetch Depot Budget and Vehicles data from external APIs
    // Passing the incoming Auth header downstream since the route is protected
    const headers = authHeader ? { 'Authorization': authHeader } : {};
    
    const [depotsRes, vehiclesRes] = await Promise.all([
        axios.get(`${BASE_URL}/depots`, { headers }),
        axios.get(`${BASE_URL}/vehicles`, { headers })
    ]);

    const depot = depotsRes.data.depots.find(d => d.ID == depotId);
    if (!depot) throw new Error('Depot not found');
    
    const budget = depot.MechanicHours;
    const vehicles = vehiclesRes.data.vehicles; // Array of { TaskID, Duration, Impact }

    // 2. 0/1 Knapsack Dynamic Programming Solution
    const n = vehicles.length;
    const dp = Array(n + 1).fill(0).map(() => Array(budget + 1).fill(0));

    for (let i = 1; i <= n; i++) {
        const { Duration, Impact } = vehicles[i - 1];
        for (let w = 0; w <= budget; w++) {
            if (Duration <= w) {
                dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - Duration] + Impact);
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    // Backtracking to find selected vehicles
    const selectedVehicles = [];
    let w = budget;
    for (let i = n; i > 0; i--) {
        if (dp[i][w] !== dp[i - 1][w]) {
            selectedVehicles.push(vehicles[i - 1]);
            w -= vehicles[i - 1].Duration;
        }
    }

    const totalImpact = dp[n][budget];
    const totalDuration = budget - w;

    return {
        depotId,
        mechanicHoursBudget: budget,
        totalImpact,
        totalDurationSpent: totalDuration,
        selectedVehicles: selectedVehicles.reverse()
    };
}

module.exports = { getOptimalSchedule };