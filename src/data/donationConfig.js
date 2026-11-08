/**
 * SHUBHSADI FOUNDATION & DONATION CONFIGURATION
 * 
 * Centralized, verified configuration for the ShubhSadi social initiative
 * supporting daughters' marriages from financially disadvantaged families.
 * 
 * Official Beneficiary: Yuva Prerna Foundation
 */

export const DONATION_CONFIG = {
  // Official Beneficiary & Banking Details
  beneficiaryName: 'Yuva Prerna Foundation',
  accountNumber: '701801010050235',
  ifscCode: 'UBIN0570184',
  bankName: 'Union Bank of India',
  accountType: 'Savings / Foundation Account',
  upiId: 'QR919453309686-0235@unionbankofindia',
  qrImagePath: '/images/donation/shubhsadi-donation-upi-qr.png',

  // Suggested Voluntary Contribution Amounts
  suggestedAmounts: [
    {
      amount: 101,
      label: 'Shubh Shagun',
      hindiLabel: 'शुभ शगुन',
      tagline: 'An auspicious token of blessing',
    },
    {
      amount: 251,
      label: 'Aashirwad',
      hindiLabel: 'आशीर्वाद',
      tagline: 'Heartfelt blessing for a daughter',
    },
    {
      amount: 501,
      label: 'Sahayog',
      hindiLabel: 'सद्भावना सहयोग',
      tagline: 'Meaningful support for marriage ceremonies',
    },
    {
      amount: 1001,
      label: 'Kanyadan Sahayata',
      hindiLabel: 'कन्यादान सहायता',
      tagline: 'Upholding family dignity and sacred rituals',
    },
  ],

  // Verification & Safety Instructions
  instructions: [
    'Open any UPI payment app on your smartphone (Google Pay, PhonePe, Paytm, BHIM, or your bank app).',
    'Scan the QR code displayed in the frame, or enter our official UPI ID manually.',
    'Enter the voluntary contribution amount you wish to donate.',
    'Carefully verify that the recipient name is displayed as "Yuva Prerna Foundation" before confirming.',
  ],

  // Frequently Asked Questions
  faqs: [
    {
      question: 'What is the purpose of the ShubhSadi Foundation initiative?',
      answer:
        'Our social mission is to support financially disadvantaged families, especially parents who struggle with the significant expenses of their daughters\' marriages. We believe every bride deserves to embark upon her new life with dignity, respect, and auspicious warmth.',
    },
    {
      question: 'Is my donation voluntary?',
      answer:
        'Yes, 100% voluntary. ShubhSadi does not mandate any donation or fee for community support. Those who are blessed with financial capability are warmly invited to contribute according to their heart and means.',
    },
    {
      question: 'Who receives the contributed funds?',
      answer:
        'All contributions via the official QR code and bank transfer are directed to "Yuva Prerna Foundation" (Union Bank of India, Account Number: 701801010050235, IFSC: UBIN0570184).',
    },
    {
      question: 'How do I verify the recipient before transferring?',
      answer:
        'When scanning the QR code or entering the UPI ID (QR919453309686-0235@unionbankofindia) in any UPI application, the recipient name will be verified automatically by the banking network as "Yuva Prerna Foundation". Please always confirm this name before entering your UPI PIN.',
    },
    {
      question: 'Can I transfer funds directly via Net Banking / NEFT / IMPS?',
      answer:
        'Yes. You can use the provided Account Number (701801010050235) and IFSC Code (UBIN0570184) from any Indian bank portal or mobile banking app to make a direct NEFT, RTGS, or IMPS transfer.',
    },
    {
      question: 'What about tax exemption (80G / 12A) and formal receipts?',
      answer:
        'Please verify with the foundation directly regarding specific tax exemption status, 80G eligibility, or formal audit receipts before claiming tax benefits. We believe in complete transparency and do not make unverified claims.',
    },
  ],
}

/**
 * Generates a standard UPI deep-link
 * @param {number|string|null} amount - optional preset amount
 * @returns {string} upi:// URI scheme
 */
export function buildUpiLink(amount = null) {
  const base = `upi://pay?pa=${encodeURIComponent(DONATION_CONFIG.upiId)}&pn=${encodeURIComponent(DONATION_CONFIG.beneficiaryName)}&cu=INR`
  if (amount && Number(amount) > 0) {
    return `${base}&am=${Number(amount)}`
  }
  return base
}

