export const sample = {
  "schema": "cp.product-job.v1",
  "jobId": "example",
  "tenantId": "demo",
  "mode": "standalone",
  "sourceRefs": [
    {
      "id": "syntheticFixture",
      "sha256": "bb16d531413c4bd61c10a747f0e286e2240ee437c58adb0c37f21dd21215f24b"
    }
  ],
  "evidenceClass": "SYNTHETIC",
  "task": {
    "kind": "workload-fit",
    "workload": {
      "operation": "text-generation",
      "modelRevision": "demo-v1",
      "qualityFloor": 0.9,
      "maxLatencyMs": 100,
      "maxCostUnits": 2,
      "maxEnergyJ": 20,
      "privacy": "local-only",
      "costUnit": "testUnits"
    },
    "candidates": [
      {
        "id": "syntheticLocal",
        "operations": [
          "text-generation"
        ],
        "modelRevision": "demo-v1",
        "location": "local",
        "evidence": {
          "workloadDigest": "11691dc348af94cfebfb4dd146a30ff0a579a91143c0a8921ffae8a1818c251f",
          "quality": 0.95,
          "latencyMs": 80,
          "costUnits": 1,
          "energyJ": 10,
          "costUnit": "testUnits",
          "class": "SYNTHETIC"
        }
      },
      {
        "id": "unmeasuredRemote",
        "operations": [
          "text-generation"
        ],
        "modelRevision": "demo-v1",
        "location": "remote",
        "evidence": null
      }
    ]
  }
};
