import express from 'express';
import Enquiry from '../models/Enquiry.js';
import Newsletter from '../models/Newsletter.js';
import { getFallbackMode, saveToFallback } from '../config/db.js';

const router = express.Router();

// 1. Submit Enquiry (Book Consultation / Contact Form)
router.post('/enquiry', async (req, res) => {
  const { name, email, phone, service, message } = req.body;
  
  if (!name || !email || !phone || !service || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  try {
    if (getFallbackMode()) {
      const data = { name, email, phone, service, message, status: 'new' };
      const saved = await saveToFallback('enquiries', data);
      return res.status(201).json({ success: true, message: 'Enquiry submitted successfully (Local Storage)', data: saved });
    } else {
      const newEnquiry = new Enquiry({ name, email, phone, service, message });
      await newEnquiry.save();
      return res.status(201).json({ success: true, message: 'Enquiry submitted successfully', data: newEnquiry });
    }
  } catch (error) {
    console.error('Enquiry Error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
  }
});

// 2. Subscribe to Newsletter
router.post('/newsletter', async (req, res) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ success: false, message: 'Email address is required.' });
  }

  try {
    if (getFallbackMode()) {
      const data = { email };
      const saved = await saveToFallback('newsletter', data);
      return res.status(201).json({ success: true, message: 'Subscribed to newsletter successfully (Local Storage)', data: saved });
    } else {
      // Check if already subscribed
      const existing = await Newsletter.findOne({ email });
      if (existing) {
        return res.status(400).json({ success: false, message: 'This email is already subscribed.' });
      }
      
      const newSubscriber = new Newsletter({ email });
      await newSubscriber.save();
      return res.status(201).json({ success: true, message: 'Subscribed to newsletter successfully', data: newSubscriber });
    }
  } catch (error) {
    console.error('Newsletter Error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
  }
});

// Mock Blog Database (to serve fresh compliance updates dynamically)
const mockBlogs = [
  {
    id: 1,
    title: "Understanding MCA V3 Portal and Key Changes for Indian Companies",
    summary: "The Ministry of Corporate Affairs (MCA) launched the Version 3 portal. Learn about key filing updates, LLP forms, and how to navigate the new system without delays.",
    content: "The Ministry of Corporate Affairs (MCA) has been transitionally migrating forms from Version 2 to Version 3 of the MCA portal. V3 brings major updates including web-based forms, enhanced security with digital signature verification, and streamlined processes for incorporation. However, directors and company secretaries must note that registration of DSCs and professional credentials must be updated properly. Important compliance filings like AOC-4 and MGT-7 are set to see portal changes. Keeping your systems compliant ahead of deadlines is key to avoiding penalties.",
    category: "MCA Updates",
    author: "CS P. Srinivas",
    date: "June 18, 2026",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "ROC Annual Compliance Calendar FY 2025-26: Crucial Deadlines",
    summary: "A comprehensive checklist of all Registrar of Companies (ROC) filing deadlines, including annual returns, financial disclosures, and board resolution timelines.",
    content: "Every registered private limited company and LLP in India must comply with annual filing regulations. Key forms such as ADT-1 (Appointment of Auditor), AOC-4 (Financial Statements), and MGT-7 (Annual Return) have strict timelines. Under Section 137 of the Companies Act, 2013, AOC-4 must be filed within 30 days of the AGM. MGT-7 must follow within 60 days. Missing these deadlines attracts a penalty of Rs. 100 per day. Ensure your board meetings and audits are completed on schedule.",
    category: "ROC Compliance",
    author: "CS P. Srinivas",
    date: "May 25, 2026",
    readTime: "4 min read"
  },
  {
    id: 3,
    title: "Significance of Secretarial Audit for Large and Medium Enterprises",
    summary: "Under Section 204 of the Companies Act 2013, secretarial audits are mandatory for specified companies. Learn about applicability and scope.",
    content: "A Secretarial Audit is a mechanism to check compliance with the provisions of various laws, rules, regulations, and guidelines. In India, under Section 204(1) of the Companies Act, 2013, every listed company and public company having paid-up share capital of Rs. 50 crore or more, or turnover of Rs. 250 crore or more, must undergo a secretarial audit. This audit helps protect directors from liability, safeguards investor interests, and ensures robust corporate governance.",
    category: "Corporate Governance",
    author: "CS P. Srinivas",
    date: "April 10, 2026",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "FEMA Compliances for Foreign Direct Investment (FDI) in Indian Startups",
    summary: "A starter guide on reporting FDI, filing SMF (Single Master Form) via FIRMS portal, and maintaining RBI compliance for inbound capital.",
    content: "Startups receiving foreign investment must strictly follow the Foreign Exchange Management Act (FEMA) guidelines. All foreign investments must be reported on the FIRMS portal using the Single Master Form (SMF) within 30 days of issuing shares. Failure to do so can result in hefty compounding fees by the RBI. In addition, valuations must be certified by a Chartered Accountant or Registered Valuer.",
    category: "FEMA & FDI",
    author: "CS P. Srinivas",
    date: "March 15, 2026",
    readTime: "7 min read"
  }
];

// 3. Get Blogs List
router.get('/blogs', (req, res) => {
  res.json({ success: true, data: mockBlogs });
});

// 4. Get Single Blog
router.get('/blogs/:id', (req, res) => {
  const blog = mockBlogs.find(b => b.id === parseInt(req.params.id));
  if (!blog) {
    return res.status(404).json({ success: false, message: 'Blog post not found.' });
  }
  res.json({ success: true, data: blog });
});

export default router;
