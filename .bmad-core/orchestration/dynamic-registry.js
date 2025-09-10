/**
 * BMAD Dynamic Orchestration Module
 * Generated: 2025-09-10T01:13:15.039Z
 * 
 * This module is dynamically loaded by James (dev) for orchestration
 * WITHOUT modifying the core agent files.
 */

export const dynamicOrchestration = {
  "expansion_registry": {
    "cloud-gcp": {
      "leader": "cloud-gcp-lead",
      "specialists": []
    }
  },
  "domain_detection": {
    "cloud-gcp_detection": {
      "keywords": {
        "primary": [
          "gcp",
          "google cloud",
          "terraform",
          "cloud run",
          "firestore",
          "gke",
          "cloud storage",
          "google kubernetes"
        ],
        "secondary": [
          "deploy",
          "infrastructure",
          "cloud",
          "kubernetes",
          "serverless",
          "container"
        ]
      },
      "patterns": [
        {
          "pattern": "deploy.*to.*gcp",
          "confidence_boost": 20
        },
        {
          "pattern": "setup.*cloud run",
          "confidence_boost": 25
        },
        {
          "pattern": "configure.*firestore",
          "confidence_boost": 25
        },
        {
          "pattern": "create.*gcp.*infrastructure",
          "confidence_boost": 30
        },
        {
          "pattern": "implement.*cloud storage",
          "confidence_boost": 20
        },
        {
          "pattern": "setup.*google.*cloud",
          "confidence_boost": 25
        },
        {
          "pattern": "terraform.*gcp",
          "confidence_boost": 30
        }
      ],
      "confidence_threshold": 65,
      "expansion_leader": "cloud-gcp-lead"
    }
  }
};

export function detectExpansionNeeds(story, registry = dynamicOrchestration) {
  const results = [];
  
  Object.entries(registry.domain_detection).forEach(([domain, detection]) => {
    let score = 0;
    const storyText = JSON.stringify(story).toLowerCase();
    
    // Check primary keywords
    detection.primary_keywords?.forEach(keyword => {
      if (storyText.includes(keyword.toLowerCase())) {
        score += 15;
      }
    });
    
    // Check secondary keywords
    detection.secondary_keywords?.forEach(keyword => {
      if (storyText.includes(keyword.toLowerCase())) {
        score += 5;
      }
    });
    
    // Check patterns
    detection.patterns?.forEach(pattern => {
      const regex = new RegExp(pattern, 'i');
      if (regex.test(storyText)) {
        score += 20;
      }
    });
    
    if (score >= (detection.min_confidence || 65)) {
      results.push({
        domain: domain.replace('_detection', ''),
        score,
        leader: detection.expansion_leader
      });
    }
  });
  
  return results.sort((a, b) => b.score - a.score);
}

export default dynamicOrchestration;
