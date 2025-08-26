// Dashboard data
const dashboardData = {
  "riskAssessment": {
    "currentProbability": 40.5,
    "expertsSurveyed": 357,
    "negativeOutlook": 62,
    "nuclearPowers": 9,
    "riskFactors": [
      {"factor": "US-China Tensions", "severity": 90, "trend": "increasing"},
      {"factor": "Russia-NATO Standoff", "severity": 85, "trend": "stable"},
      {"factor": "Nuclear Proliferation", "severity": 75, "trend": "increasing"},
      {"factor": "Taiwan Strait Crisis", "severity": 85, "trend": "increasing"},
      {"factor": "Middle East Conflicts", "severity": 80, "trend": "stable"},
      {"factor": "Economic Warfare", "severity": 70, "trend": "increasing"}
    ]
  },
  "scenarios": [
    {
      "name": "Taiwan Invasion Scenario",
      "probability": 85,
      "description": "China invades Taiwan, triggering US/NATO response while Russia opens second front in Europe",
      "duration": "2-4 years",
      "keyPlayers": ["China", "Taiwan", "USA", "Japan", "Russia"],
      "triggerEvents": ["Chinese military buildup", "US support for Taiwan", "Economic sanctions escalation"]
    },
    {
      "name": "NATO-Russia Direct Conflict", 
      "probability": 75,
      "description": "Russian attack on NATO territory triggers Article 5, leading to full-scale European war",
      "duration": "1-3 years",
      "keyPlayers": ["Russia", "NATO", "Ukraine", "Belarus"],
      "triggerEvents": ["Russian Baltic aggression", "NATO troop deployments", "Cyber warfare escalation"]
    },
    {
      "name": "Middle East Escalation",
      "probability": 70, 
      "description": "Iran-Israel conflict draws in major powers through alliance obligations",
      "duration": "6 months - 2 years",
      "keyPlayers": ["Iran", "Israel", "USA", "Russia", "Saudi Arabia"],
      "triggerEvents": ["Nuclear facilities attack", "Proxy war expansion", "Oil supply disruption"]
    },
    {
      "name": "Multi-Front Global War",
      "probability": 60,
      "description": "Simultaneous conflicts in Europe, Asia, and Middle East merge into global war",
      "duration": "3-6 years", 
      "keyPlayers": ["USA", "China", "Russia", "NATO", "Iran"],
      "triggerEvents": ["Coordinated axis offensive", "Supply chain breakdown", "Alliance activation"]
    },
    {
      "name": "Nuclear Escalation",
      "probability": 45,
      "description": "Limited nuclear exchange during conventional war leads to global nuclear conflict",
      "duration": "Days to weeks",
      "keyPlayers": ["All nuclear powers"],
      "triggerEvents": ["Tactical nuke use", "Command breakdown", "Miscalculation"]
    }
  ],
  "alliances": {
    "western": {
      "name": "Western Alliance (NATO+)",
      "color": "#2563eb",
      "countries": [
        {"name": "United States", "flag": "🇺🇸", "military": 95, "probability": 100},
        {"name": "United Kingdom", "flag": "🇬🇧", "military": 75, "probability": 100},
        {"name": "France", "flag": "🇫🇷", "military": 70, "probability": 100},
        {"name": "Germany", "flag": "🇩🇪", "military": 65, "probability": 95},
        {"name": "Canada", "flag": "🇨🇦", "military": 55, "probability": 100},
        {"name": "Australia", "flag": "🇦🇺", "military": 60, "probability": 100},
        {"name": "Japan", "flag": "🇯🇵", "military": 70, "probability": 95},
        {"name": "South Korea", "flag": "🇰🇷", "military": 65, "probability": 90},
        {"name": "Taiwan", "flag": "🇹🇼", "military": 55, "probability": 100},
        {"name": "Israel", "flag": "🇮🇱", "military": 75, "probability": 90},
        {"name": "Poland", "flag": "🇵🇱", "military": 50, "probability": 100},
        {"name": "Italy", "flag": "🇮🇹", "military": 55, "probability": 95},
        {"name": "Netherlands", "flag": "🇳🇱", "military": 45, "probability": 100},
        {"name": "Norway", "flag": "🇳🇴", "military": 40, "probability": 100},
        {"name": "Sweden", "flag": "🇸🇪", "military": 45, "probability": 95}
      ]
    },
    "eastern": {
      "name": "Eastern Alliance (Russia-China Axis)",
      "color": "#dc2626", 
      "countries": [
        {"name": "Russia", "flag": "🇷🇺", "military": 85, "probability": 100},
        {"name": "China", "flag": "🇨🇳", "military": 90, "probability": 100},
        {"name": "Iran", "flag": "🇮🇷", "military": 60, "probability": 95},
        {"name": "North Korea", "flag": "🇰🇵", "military": 55, "probability": 100},
        {"name": "Belarus", "flag": "🇧🇾", "military": 35, "probability": 95},
        {"name": "Syria", "flag": "🇸🇾", "military": 25, "probability": 80},
        {"name": "Venezuela", "flag": "🇻🇪", "military": 30, "probability": 70},
        {"name": "Myanmar", "flag": "🇲🇲", "military": 35, "probability": 60},
        {"name": "Cuba", "flag": "🇨🇺", "military": 20, "probability": 75}
      ]
    },
    "neutral": {
      "name": "Neutral/Uncertain",
      "color": "#6b7280",
      "countries": [
        {"name": "India", "flag": "🇮🇳", "military": 80, "probability": 50},
        {"name": "Turkey", "flag": "🇹🇷", "military": 65, "probability": 40},
        {"name": "Brazil", "flag": "🇧🇷", "military": 45, "probability": 30},
        {"name": "Saudi Arabia", "flag": "🇸🇦", "military": 55, "probability": 45},
        {"name": "South Africa", "flag": "🇿🇦", "military": 35, "probability": 25},
        {"name": "Mexico", "flag": "🇲🇽", "military": 40, "probability": 35},
        {"name": "Pakistan", "flag": "🇵🇰", "military": 70, "probability": 60},
        {"name": "Egypt", "flag": "🇪🇬", "military": 50, "probability": 40},
        {"name": "Indonesia", "flag": "🇮🇩", "military": 45, "probability": 30}
      ]
    }
  },
  "hotspots": [
    {
      "name": "Ukraine-Russia Border",
      "risk": 90,
      "region": "Eastern Europe",
      "involved": ["Russia", "Ukraine", "NATO"],
      "description": "Ongoing conflict with potential for NATO escalation",
      "recentEvents": ["Massive Russian offensive", "NATO weapons supplies", "Border violations"]
    },
    {
      "name": "Taiwan Strait",
      "risk": 85,
      "region": "East Asia", 
      "involved": ["China", "Taiwan", "USA", "Japan"],
      "description": "Chinese military pressure and US commitment to Taiwan defense",
      "recentEvents": ["Military exercises", "US arms sales", "Diplomatic tensions"]
    },
    {
      "name": "Iran-Israel Tensions",
      "risk": 80,
      "region": "Middle East",
      "involved": ["Iran", "Israel", "USA", "Saudi Arabia"],
      "description": "Nuclear program disputes and proxy conflicts",
      "recentEvents": ["Facility attacks", "Proxy warfare", "Nuclear negotiations breakdown"]
    },
    {
      "name": "South China Sea",
      "risk": 70,
      "region": "Southeast Asia",
      "involved": ["China", "Philippines", "Vietnam", "USA"],
      "description": "Territorial disputes and freedom of navigation operations",
      "recentEvents": ["Naval confrontations", "Island militarization", "AUKUS formation"]
    },
    {
      "name": "India-Pakistan Kashmir",
      "risk": 60,
      "region": "South Asia",
      "involved": ["India", "Pakistan"],
      "description": "Nuclear-armed neighbors with ongoing territorial dispute",
      "recentEvents": ["Border skirmishes", "Ceasefire violations", "Terror attacks"]
    },
    {
      "name": "North Korea",
      "risk": 55,
      "region": "East Asia",
      "involved": ["North Korea", "South Korea", "USA", "China"],
      "description": "Nuclear weapons development and regional tensions",
      "recentEvents": ["Missile tests", "Military drills", "Sanction violations"]
    }
  ],
  "predictions": [
    {
      "source": "Atlantic Council Survey",
      "prediction": "40.5% chance of major power war within 10 years",
      "timeframe": "2025-2035",
      "confidence": 85
    },
    {
      "source": "Multiple Psychics/Mystics",
      "prediction": "World War 3 before end of 2025",
      "timeframe": "2025",
      "confidence": 25
    },
    {
      "source": "NATO Secretary General",
      "prediction": "Russia ready for NATO conflict within 5 years",
      "timeframe": "2025-2030", 
      "confidence": 70
    },
    {
      "source": "Defense Analysts",
      "prediction": "Taiwan crisis escalation likely by 2027",
      "timeframe": "2025-2027",
      "confidence": 75
    }
  ]
};

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    populateRiskFactors();
    populateScenarios();
    populateCountryAlignments();
    populateHotspots();
    populatePredictions();
    initializeTabs();
    initializeFilters();
});

// Tab Navigation
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetTab = this.dataset.tab;
            switchTab(targetTab);
        });
    });
}

function switchTab(targetTab) {
    // Remove active class from all tab buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));
    
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Add active class to the clicked tab button
    const targetButton = document.querySelector(`[data-tab="${targetTab}"]`);
    if (targetButton) {
        targetButton.classList.add('active');
    }
    
    // Show the target tab content
    const targetContent = document.getElementById(targetTab);
    if (targetContent) {
        targetContent.classList.add('active');
    }
}

// Risk Factors
function populateRiskFactors() {
    const container = document.getElementById('riskFactorsList');
    if (!container) return;
    
    dashboardData.riskAssessment.riskFactors.forEach(factor => {
        const factorElement = document.createElement('div');
        factorElement.className = 'risk-factor-item';
        
        factorElement.innerHTML = `
            <div class="factor-info">
                <div class="factor-name">${factor.factor}</div>
                <div class="factor-trend ${factor.trend}">${factor.trend.charAt(0).toUpperCase() + factor.trend.slice(1)}</div>
            </div>
            <div class="severity-bar">
                <div class="severity-fill" style="width: ${factor.severity}%"></div>
            </div>
        `;
        
        container.appendChild(factorElement);
    });
}

// Scenarios
function populateScenarios() {
    const container = document.getElementById('scenariosGrid');
    if (!container) return;
    
    dashboardData.scenarios.forEach(scenario => {
        const scenarioCard = document.createElement('div');
        scenarioCard.className = 'scenario-card';
        
        scenarioCard.innerHTML = `
            <div class="scenario-header">
                <h3 class="scenario-title">${scenario.name}</h3>
                <span class="scenario-probability">${scenario.probability}%</span>
            </div>
            <p class="scenario-description">${scenario.description}</p>
            <div class="scenario-details">
                <div class="scenario-detail">
                    <span class="detail-label">Duration:</span>
                    <span class="detail-value">${scenario.duration}</span>
                </div>
                <div class="scenario-detail">
                    <span class="detail-label">Key Players:</span>
                    <div class="key-players">
                        ${scenario.keyPlayers.map(player => `<span class="player-tag">${player}</span>`).join('')}
                    </div>
                </div>
                <div class="scenario-detail">
                    <span class="detail-label">Trigger Events:</span>
                    <div class="detail-value">${scenario.triggerEvents.join(', ')}</div>
                </div>
            </div>
        `;
        
        container.appendChild(scenarioCard);
    });
}

// Country Alignments
function populateCountryAlignments() {
    populateAlliance('western', dashboardData.alliances.western);
    populateAlliance('eastern', dashboardData.alliances.eastern);
    populateAlliance('neutral', dashboardData.alliances.neutral);
}

function populateAlliance(type, allianceData) {
    const container = document.getElementById(`${type}Countries`);
    if (!container) return;
    
    allianceData.countries.forEach(country => {
        const countryCard = document.createElement('div');
        countryCard.className = 'country-card';
        countryCard.dataset.alliance = type;
        
        countryCard.innerHTML = `
            <div class="country-flag">${country.flag}</div>
            <div class="country-info">
                <div class="country-name">${country.name}</div>
                <div class="country-stats">
                    <span>Military: ${country.military}/100</span>
                    <span>Alliance: ${country.probability}%</span>
                </div>
            </div>
        `;
        
        container.appendChild(countryCard);
    });
}

// Filters
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const filter = this.dataset.filter;
            applyFilter(filter);
            
            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function applyFilter(filter) {
    const allianceBlocks = document.querySelectorAll('.alliance-block');
    
    allianceBlocks.forEach(block => {
        if (filter === 'all') {
            block.style.display = 'block';
        } else {
            const blockType = block.classList.contains(`${filter}-alliance`);
            block.style.display = blockType ? 'block' : 'none';
        }
    });
}

// Hotspots
function populateHotspots() {
    const container = document.getElementById('hotspotsGrid');
    if (!container) return;
    
    dashboardData.hotspots.forEach(hotspot => {
        const hotspotCard = document.createElement('div');
        hotspotCard.className = 'hotspot-card';
        
        const riskLevel = getRiskLevel(hotspot.risk);
        
        hotspotCard.innerHTML = `
            <div class="hotspot-header">
                <h3 class="hotspot-title">${hotspot.name}</h3>
                <span class="risk-level ${riskLevel.class}">${hotspot.risk}% Risk</span>
            </div>
            <p class="hotspot-description">${hotspot.description}</p>
            <div class="hotspot-details">
                <div class="hotspot-detail">
                    <span class="detail-label">Region:</span>
                    <span class="detail-value">${hotspot.region}</span>
                </div>
                <div class="hotspot-detail">
                    <span class="detail-label">Involved:</span>
                    <div class="involved-countries">
                        ${hotspot.involved.map(country => `<span class="country-tag">${country}</span>`).join('')}
                    </div>
                </div>
                <div class="hotspot-detail">
                    <span class="detail-label">Recent Events:</span>
                    <div class="detail-value">${hotspot.recentEvents.join(', ')}</div>
                </div>
            </div>
        `;
        
        container.appendChild(hotspotCard);
    });
}

function getRiskLevel(risk) {
    if (risk >= 85) return { class: 'critical', label: 'Critical' };
    if (risk >= 70) return { class: 'high', label: 'High' };
    if (risk >= 50) return { class: 'medium', label: 'Medium' };
    return { class: 'low', label: 'Low' };
}

// Predictions
function populatePredictions() {
    const container = document.getElementById('predictionsList');
    if (!container) return;
    
    dashboardData.predictions.forEach(prediction => {
        const predictionItem = document.createElement('div');
        predictionItem.className = 'prediction-item';
        
        const confidenceClass = getConfidenceClass(prediction.confidence);
        
        predictionItem.innerHTML = `
            <div class="prediction-header">
                <div class="prediction-source">${prediction.source}</div>
                <span class="confidence-badge ${confidenceClass}">${prediction.confidence}% Confidence</span>
            </div>
            <div class="prediction-text">${prediction.prediction}</div>
            <div class="prediction-timeframe">Timeframe: ${prediction.timeframe}</div>
        `;
        
        container.appendChild(predictionItem);
    });
}

function getConfidenceClass(confidence) {
    if (confidence >= 75) return 'confidence-high';
    if (confidence >= 50) return 'confidence-medium';
    return 'confidence-low';
}

// Utility Functions
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        dashboardData,
        switchTab,
        applyFilter,
        getRiskLevel,
        getConfidenceClass
    };
}