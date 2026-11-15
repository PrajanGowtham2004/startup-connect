import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Startup from '../models/Startup.js';
import Bookmark from '../models/Bookmark.js';
import Request from '../models/Request.js';
import Notification from '../models/Notification.js';
import Message from '../models/Message.js';

dotenv.config();

const seedData = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error('Error: MONGO_URI is not defined in server/.env');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing
    await User.deleteMany();
    await Startup.deleteMany();
    await Bookmark.deleteMany();
    await Request.deleteMany();
    await Notification.deleteMany();
    await Message.deleteMany();

    console.log('Cleared existing collections.');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create seed users
    const ananya = await User.create({
      name: 'Ananya Rao',
      email: 'ananya@voltgrid.com',
      password: hashedPassword,
      role: 'entrepreneur',
      bio: 'Building the future of decentralized energy grids.',
      location: 'Bengaluru, India',
      website: 'voltgrid.io',
      linkedin: 'ananya-rao',
      experience: '6 yrs clean-tech engineering',
      skills: ['Product', 'Hardware', 'Fundraising'],
      badges: ['Verified Founder', 'Sustainability'],
      status: 'Looking for Investors',
    });

    const karthik = await User.create({
      name: 'Karthik Menon',
      email: 'karthik@northstar.vc',
      password: hashedPassword,
      role: 'investor',
      company: 'North Star Ventures',
      experience: '10 yrs venture capital',
      investmentRange: '$50K - $500K',
      interestedIndustries: ['AI/ML', 'Fintech', 'Clean Energy'],
      bio: 'Early-stage investor backing bold technical founders across South Asia.',
      website: 'northstar.vc',
      linkedin: 'karthik-menon',
      location: 'Chennai, India',
      badges: ['Verified Investor', 'AI Investor'],
      status: 'Looking to Invest',
    });

    const rahul = await User.create({
      name: 'Rahul Iyer',
      email: 'rahul@cropsense.ai',
      password: hashedPassword,
      role: 'entrepreneur',
      bio: 'Agritech and fintech builder.',
      location: 'Pune, India',
      experience: '8 yrs embedded systems & fintech',
      skills: ['AgriTech', 'Fintech', 'IoT'],
      badges: ['Serial Entrepreneur'],
      status: 'Looking for Investors',
    });

    const divya = await User.create({
      name: 'Divya Prakash',
      email: 'divya@learnloop.co',
      password: hashedPassword,
      role: 'entrepreneur',
      bio: 'EdTech and modern logistics pioneer.',
      location: 'Delhi, India',
      experience: '5 yrs product & operations',
      skills: ['EdTech', 'Operations', 'AI'],
      badges: ['Verified Founder'],
      status: 'Currently Pitching',
    });

    // Create seed startups
    await Startup.create([
      {
        ownerId: ananya._id,
        startupName: 'VoltGrid',
        tagline: 'Smarter energy for every rooftop.',
        founderName: 'Ananya Rao',
        industry: 'Clean Energy',
        stage: 'Seed',
        problemStatement: 'Rooftop solar owners have no way to trade surplus energy locally.',
        solution: 'A peer-to-peer energy trading mesh with smart meters and dynamic pricing.',
        businessModel: 'Transaction fee on every kWh traded on the platform.',
        fundingRequired: 500000,
        fundingRaised: 180000,
        location: 'Bengaluru, India',
        website: 'voltgrid.io',
        linkedin: 'voltgrid',
        email: 'hello@voltgrid.io',
        phone: '+91 90000 00001',
        description: 'VoltGrid lets households buy and sell excess solar power directly with neighbours, cutting energy costs and grid strain.',
        teamSize: 8,
        foundedYear: 2023,
        tags: ['solar', 'p2p', 'iot'],
        status: 'Looking for Investors',
        views: 482,
        bookmarksCount: 34,
      },
      {
        ownerId: ananya._id,
        startupName: 'MediSync',
        tagline: 'One record. Every doctor.',
        founderName: 'Ananya Rao',
        industry: 'Healthtech',
        stage: 'MVP',
        problemStatement: 'Patient records are fragmented across clinics and hospitals.',
        solution: 'A unified, consent-based health record layer built on open FHIR standards.',
        businessModel: 'SaaS subscription for clinics, free for patients.',
        fundingRequired: 250000,
        fundingRaised: 40000,
        location: 'Hyderabad, India',
        website: 'medisync.app',
        linkedin: 'medisync',
        email: 'team@medisync.app',
        phone: '+91 90000 00002',
        description: 'MediSync gives patients a single, portable medical history that any partner clinic can securely access.',
        teamSize: 5,
        foundedYear: 2024,
        tags: ['health', 'fhir', 'privacy'],
        status: 'Currently Pitching',
        views: 216,
        bookmarksCount: 19,
      },
      {
        ownerId: rahul._id,
        startupName: 'CropSense',
        tagline: 'Precision farming for every acre.',
        founderName: 'Rahul Iyer',
        industry: 'AgriTech',
        stage: 'Series A',
        problemStatement: 'Small farmers lack access to real-time crop health data.',
        solution: 'Low-cost soil and satellite sensors paired with an AI advisory app.',
        businessModel: 'Hardware + annual advisory subscription.',
        fundingRequired: 1200000,
        fundingRaised: 900000,
        location: 'Pune, India',
        website: 'cropsense.ai',
        linkedin: 'cropsense',
        email: 'contact@cropsense.ai',
        phone: '+91 90000 00003',
        description: 'CropSense combines affordable sensors with predictive AI to help farmers cut input costs and boost yield.',
        teamSize: 22,
        foundedYear: 2021,
        tags: ['agri', 'ai', 'sensors'],
        status: 'Looking for Investors',
        views: 1042,
        bookmarksCount: 88,
      },
      {
        ownerId: rahul._id,
        startupName: 'PayLoop',
        tagline: 'Invoicing that pays for itself.',
        founderName: 'Rahul Iyer',
        industry: 'Fintech',
        stage: 'Growth',
        problemStatement: 'Small businesses wait 60+ days for invoice payments.',
        solution: 'Instant invoice factoring powered by embedded credit scoring.',
        businessModel: 'Small percentage fee on advanced invoice value.',
        fundingRequired: 2000000,
        fundingRaised: 2000000,
        location: 'Mumbai, India',
        website: 'payloop.io',
        linkedin: 'payloop',
        email: 'hello@payloop.io',
        phone: '+91 90000 00004',
        description: 'PayLoop advances working capital against outstanding invoices in under an hour.',
        teamSize: 34,
        foundedYear: 2020,
        tags: ['fintech', 'credit'],
        status: 'Funded',
        views: 2210,
        bookmarksCount: 150,
      },
      {
        ownerId: divya._id,
        startupName: 'LearnLoop',
        tagline: 'Adaptive learning that keeps pace.',
        founderName: 'Divya Prakash',
        industry: 'EdTech',
        stage: 'MVP',
        problemStatement: 'Classroom pace rarely matches individual student needs.',
        solution: 'An AI tutor that adapts difficulty in real time per student.',
        businessModel: 'Freemium with school-wide licensing tier.',
        fundingRequired: 300000,
        fundingRaised: 60000,
        location: 'Delhi, India',
        website: 'learnloop.co',
        linkedin: 'learnloop',
        email: 'team@learnloop.co',
        phone: '+91 90000 00005',
        description: 'LearnLoop personalises practice questions in real time so no student is left behind or under-challenged.',
        teamSize: 6,
        foundedYear: 2024,
        tags: ['ai', 'education'],
        status: 'Hiring Co-Founder',
        views: 158,
        bookmarksCount: 12,
      },
      {
        ownerId: divya._id,
        startupName: 'RouteWise',
        tagline: 'Last-mile delivery, solved.',
        founderName: 'Divya Prakash',
        industry: 'Logistics',
        stage: 'Seed',
        problemStatement: 'Last-mile delivery costs eat into e-commerce margins.',
        solution: 'Dynamic route-pooling across couriers using live traffic and demand data.',
        businessModel: 'Per-delivery SaaS fee for logistics partners.',
        fundingRequired: 400000,
        fundingRaised: 150000,
        location: 'Chennai, India',
        website: 'routewise.in',
        linkedin: 'routewise',
        email: 'hi@routewise.in',
        phone: '+91 90000 00006',
        description: 'RouteWise pools deliveries across couriers in the same area, cutting cost per parcel by up to 30%.',
        teamSize: 11,
        foundedYear: 2023,
        tags: ['logistics', 'routing'],
        status: 'Looking for Investors',
        views: 340,
        bookmarksCount: 27,
      },
    ]);

    console.log('Seeded database successfully with demo users and startups!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
