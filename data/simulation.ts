export type SimulationStep = {
    id: string;
    action: string;
    status: 'pending' | 'processing' | 'success' | 'warning' | 'error';
    details?: string;
    duration: number; // ms to pause on this step
};

export type Evidence = {
    type: 'json' | 'code' | 'text' | 'pdf';
    title: string;
    content: string;
    highlightLines?: number[];
};

export type Scenario = {
    id: string;
    role: string;
    description: string;
    steps: SimulationStep[];
    evidence: Evidence;
    finalVerdict: {
        status: 'Compliant' | 'Non-Compliant' | 'Risk Detected';
        score: number;
        color: 'green' | 'red' | 'amber';
    };
};

export const scenarios: Scenario[] = [
    {
        id: 'dpo',
        role: 'Data Protection Officer',
        description: 'Automated DPDP Consent Verification',
        steps: [
            { id: '1', action: 'Connecting to User Consent Database...', status: 'success', duration: 800 },
            { id: '2', action: 'Fetching recent user registrations (Last 24h)...', status: 'processing', duration: 1200 },
            { id: '3', action: 'Analyzing consent_metadata fields...', status: 'processing', details: 'Scanning for purpose_limitation and retention_period', duration: 1500 },
            { id: '4', action: 'Gap detected in Record #8821...', status: 'error', details: 'Missing mandatory timestamp for affirmative action', duration: 1000 },
            { id: '5', action: 'Generating non-compliance report...', status: 'warning', duration: 800 },
        ],
        evidence: {
            type: 'json',
            title: 'Waitlist_Consent_Log.json',
            content: `{
  "user_id": "usr_88219",
  "email": "p**@enterprise.com",
  "consent_status": "granted",
  "purpose_id": "marketing_v2",
  "ip_address": "203.0.113.45",
  "timestamp": null,  // <--- VIOLATION DETECTED
  "policy_version": "v1.4"
}`,
            highlightLines: [7]
        },
        finalVerdict: {
            status: 'Non-Compliant',
            score: 45,
            color: 'red'
        }
    },
    {
        id: 'cloud_sec',
        role: 'Cloud Security Analyst',
        description: 'Cross-Border Data Residency Monitor',
        steps: [
            { id: '1', action: 'Ingesting AWS VPC Flow Logs (ap-south-1)...', status: 'processing', duration: 1000 },
            { id: '2', action: 'Identifying PII data packets...', status: 'success', details: 'Tags: [Sensitive, Customer_Profile]', duration: 1200 },
            { id: '3', action: 'Tracing outbound destination IPs...', status: 'processing', duration: 1500 },
            { id: '4', action: 'Alert: Outbound traffic to us-east-1 detected...', status: 'warning', details: 'Destination: 54.239.x.x (Virginia)', duration: 1000 },
            { id: '5', action: 'Flagging Data Residency Violation...', status: 'error', duration: 800 },
        ],
        evidence: {
            type: 'code',
            title: 'VPC_Flow_Analysis_Stream',
            content: `> SRC: 172.31.10.5 (Mumbai/ap-south-1)
> DST: 54.239.28.1 (Virginia/us-east-1)
> PAYLOAD_SIZE: 4.2 MB
> CONTENT_TYPE: application/json+pii
> TIMESTAMP: 2024-01-09T14:22:01Z

[!] ALERT: DATA_SOVEREIGNTY_RULE_VIOLATION
    Action: Block & Quarantine
    Ref: DPDP Act Section 9 (Cross-Border Transfer)`,
            highlightLines: [2, 7]
        },
        finalVerdict: {
            status: 'Risk Detected',
            score: 12,
            color: 'amber'
        }
    },
    {
        id: 'iso_auditor',
        role: 'ISO 27001 Auditor',
        description: 'Vendor Risk Assessment Automator',
        steps: [
            { id: '1', action: 'Parsing Vendor Security Addendum (PDF)...', status: 'success', duration: 1000 },
            { id: '2', action: 'Extracting encryption clauses...', status: 'processing', duration: 1200 },
            { id: '3', action: 'Cross-referencing with ISO 27001:2022 A.10...', status: 'processing', duration: 1500 },
            { id: '4', action: 'Verifying AES-256 requirement...', status: 'success', details: 'Clause 4.2 matches standard', duration: 1000 },
            { id: '5', action: 'Calculation Control Maturity Score...', status: 'success', duration: 800 },
        ],
        evidence: {
            type: 'text',
            title: 'Vendor_Contract_Clause_4.2.txt',
            content: `...The Vendor agrees to implement technical measures ensuring data confidentiality.
      
SPECIFICATION:
All Data at Rest shall be encrypted using AES-256 or equivalent standards. 
Keys shall be managed via a dedicated KMS with rotation every 90 days.

> COMPLIANCE_CHECK: PASS
> CONTROL_ID: A.10.1.1 (Cryptography)`,
            highlightLines: [4, 7]
        },
        finalVerdict: {
            status: 'Compliant',
            score: 98,
            color: 'green'
        }
    }
];
