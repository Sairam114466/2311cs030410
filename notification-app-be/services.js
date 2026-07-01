const axios = require('axios');

const BASE_URL = 'http://4.224.186.213/evaluation-service';

// Define strict category weights as specified
const TYPE_WEIGHTS = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
};

async function getPriorityNotifications(limit = 10, authHeader) {
    const headers = authHeader ? { 'Authorization': authHeader } : {};
    const response = await axios.get(`${BASE_URL}/notifications`, { headers });
    const notifications = response.data.notifications;

    // Sort strategy: Weight descending -> Recency descending
    const sortedNotifications = notifications.sort((a, b) => {
        const weightA = TYPE_WEIGHTS[a.Type] || 0;
        const weightB = TYPE_WEIGHTS[b.Type] || 0;

        if (weightB !== weightA) {
            return weightB - weightA; // Higher weight priority
        }
        
        // Tie-breaker: Newer timestamps first
        return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    // Return the user configured top 'n' elements
    return sortedNotifications.slice(0, limit);
}

module.exports = { getPriorityNotifications };