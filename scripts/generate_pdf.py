import base64
import os
import subprocess

def get_b64(path):
    if os.path.exists(path):
        with open(path, 'rb') as f:
            return base64.b64encode(f.read()).decode('utf-8')
    return ""

logo_b64 = get_b64('public/images/as-sunnah-logo.png')
poster1_b64 = get_b64('public/images/mosque-social-role-seminar.jpg')
session_b64 = get_b64('public/images/imam-training-auditorium-session.jpg')
cleaning_b64 = get_b64('public/images/mosque-cleanliness-campaign.jpg')

template = """<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8">
<title>আস-সুন্নাহ ওয়েবসাইট প্ল্যান</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
    @font-face {
        font-family: 'Hind Siliguri';
        src: url('file:///home/assdi/.local/share/fonts/hind-siliguri/HindSiliguri-Regular.ttf') format('truetype');
        font-weight: 400;
    }
    @font-face {
        font-family: 'Hind Siliguri';
        src: url('file:///home/assdi/.local/share/fonts/hind-siliguri/HindSiliguri-SemiBold.ttf') format('truetype');
        font-weight: 600;
    }
    @font-face {
        font-family: 'Hind Siliguri';
        src: url('file:///home/assdi/.local/share/fonts/hind-siliguri/HindSiliguri-Bold.ttf') format('truetype');
        font-weight: 700;
    }

    @page {
        size: A4;
        margin: 14mm 15mm 15mm 15mm;
        @bottom-right {
            content: counter(page);
        }
    }

    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    body {
        font-family: 'Hind Siliguri', 'SolaimanLipi', sans-serif;
        color: #1c1917;
        background-color: #ffffff;
        font-size: 13px;
        line-height: 1.6;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
    }

    .page-break {
        page-break-before: always;
    }

    .avoid-break {
        page-break-inside: avoid;
    }

    /* Header banner */
    .header-banner {
        background: linear-gradient(135deg, #064e3b 0%, #043629 100%);
        color: #ffffff;
        padding: 24px 28px;
        border-radius: 18px;
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        gap: 20px;
        border: 2px solid #059669;
    }

    .logo-box {
        width: 76px;
        height: 76px;
        background: #ffffff;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 6px;
        flex-shrink: 0;
        box-shadow: 0 4px 10px rgba(0,0,0,0.15);
    }

    .logo-box img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
    }

    .header-text h1 {
        font-size: 22px;
        font-weight: 700;
        line-height: 1.3;
        margin-bottom: 4px;
        color: #ffffff;
    }

    .header-text p {
        font-size: 13px;
        color: #a7f3d0;
        font-weight: 500;
    }

    .badge-bar {
        display: flex;
        gap: 8px;
        margin-top: 8px;
    }

    .badge {
        display: inline-block;
        font-size: 10px;
        font-weight: 700;
        padding: 2px 10px;
        border-radius: 9999px;
        text-transform: uppercase;
    }

    .badge-gold {
        background-color: #f59e0b;
        color: #451a03;
    }

    .badge-emerald {
        background-color: #10b981;
        color: #ffffff;
    }

    /* Card styling */
    .card {
        background: #ffffff;
        border: 1px solid #e7e5e4;
        border-radius: 14px;
        padding: 16px 20px;
        margin-bottom: 16px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.03);
    }

    .card-title {
        font-size: 16px;
        font-weight: 700;
        color: #064e3b;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        gap: 8px;
        border-bottom: 2px solid #ecfdf5;
        padding-bottom: 6px;
    }

    .card-title-icon {
        display: inline-block;
        width: 10px;
        height: 10px;
        background: #059669;
        border-radius: 50%;
    }

    /* 3-Tier Grid */
    .tier-grid {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 12px;
        margin-bottom: 8px;
    }

    .tier-box {
        background: #fcfbf9;
        border: 1px solid #e5e5e5;
        border-radius: 12px;
        padding: 14px;
    }

    .tier-box.t1 {
        border-top: 4px solid #059669;
        background: #f0fdf4;
    }
    .tier-box.t2 {
        border-top: 4px solid #d97706;
        background: #fffbeb;
    }
    .tier-box.t3 {
        border-top: 4px solid #44403c;
        background: #f5f5f4;
    }

    .tier-tag {
        font-size: 10px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 6px;
        display: inline-block;
        margin-bottom: 6px;
    }
    .tier-tag.t1 { background: #064e3b; color: #fff; }
    .tier-tag.t2 { background: #b45309; color: #fff; }
    .tier-tag.t3 { background: #292524; color: #fff; }

    .tier-heading {
        font-size: 13px;
        font-weight: 700;
        color: #1c1917;
        margin-bottom: 8px;
    }

    .tier-list {
        list-style-type: none;
        padding-left: 0;
    }

    .tier-list li {
        font-size: 11px;
        color: #44403c;
        margin-bottom: 5px;
        position: relative;
        padding-left: 12px;
        line-height: 1.4;
    }

    .tier-list li::before {
        content: "•";
        position: absolute;
        left: 0;
        color: #059669;
        font-weight: bold;
    }

    /* Tables */
    table {
        width: 100%;
        border-collapse: collapse;
        margin: 10px 0;
        font-size: 11.5px;
    }

    th, td {
        padding: 7px 10px;
        border: 1px solid #e7e5e4;
        text-align: left;
    }

    th {
        background: #064e3b;
        color: #ffffff;
        font-weight: 700;
        font-size: 12px;
    }

    tr:nth-child(even) {
        background: #f9f9f8;
    }

    /* Stat highlights */
    .stat-row {
        display: flex;
        gap: 12px;
        margin-bottom: 14px;
    }

    .stat-pill {
        flex: 1;
        background: #f0fdf4;
        border: 1px solid #bbf7d0;
        border-radius: 10px;
        padding: 10px;
        text-align: center;
    }

    .stat-num {
        font-size: 18px;
        font-weight: 700;
        color: #064e3b;
    }

    .stat-label {
        font-size: 11px;
        color: #166534;
        font-weight: 600;
    }

    /* Gallery preview */
    .image-grid {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 10px;
        margin-top: 10px;
    }

    .image-card {
        border: 1px solid #e7e5e4;
        border-radius: 10px;
        overflow: hidden;
        background: #fff;
    }

    .image-card img {
        width: 100%;
        height: 100px;
        object-fit: cover;
        display: block;
    }

    .image-card-caption {
        padding: 6px 8px;
        font-size: 10.5px;
        font-weight: 600;
        color: #064e3b;
        text-align: center;
        background: #fcfbf9;
    }

    /* Innovation highlights */
    .inno-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin-top: 8px;
    }

    .inno-item {
        background: #fafaf9;
        border-left: 3px solid #059669;
        padding: 10px 12px;
        border-radius: 0 8px 8px 0;
    }

    .inno-title {
        font-size: 12px;
        font-weight: 700;
        color: #064e3b;
        margin-bottom: 3px;
    }

    .inno-desc {
        font-size: 11px;
        color: #57534e;
        line-height: 1.4;
    }

    /* Footer */
    .doc-footer {
        border-top: 1px solid #e7e5e4;
        margin-top: 16px;
        padding-top: 10px;
        display: flex;
        justify-content: space-between;
        font-size: 10.5px;
        color: #78716c;
        font-weight: 500;
    }
</style>
</head>
<body>

    <!-- PAGE 1: HEADER & EXECUTIVE SUMMARY -->
    <div class="header-banner">
        <div class="logo-box">
            <img src="data:image/png;base64,""" + logo_b64 + """" alt="আস-সুন্নাহ লোগো">
        </div>
        <div class="header-text">
            <h1>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ম্যানেজমেন্ট ও ফলো-আপ প্ল্যাটফর্ম</h1>
            <p>প্রশিক্ষণপ্রাপ্ত ইমাম, খতিব ও ভলান্টিয়ার সমন্বয়ে দেশব্যাপী স্বয়ংক্রিয় দাওয়াহ ও সমাজকল্যাণ ব্লুপ্রিন্ট</p>
            <div class="badge-bar">
                <span class="badge badge-gold">অনুমোদিত টেকনিক্যাল প্ল্যান</span>
                <span class="badge badge-emerald">Next.js 15 • PostgreSQL • Prisma</span>
                <span class="badge badge-gold">ভার্সন ১.০ (অফিসিয়াল)</span>
            </div>
        </div>
    </div>

    <!-- Stat Highlights -->
    <div class="stat-row">
        <div class="stat-pill">
            <div class="stat-num">৬০০+</div>
            <div class="stat-label">প্রশিক্ষণপ্রাপ্ত ইমাম ও খতিব</div>
        </div>
        <div class="stat-pill">
            <div class="stat-num">২০০+</div>
            <div class="stat-label">মাদরাসা শিক্ষক ও মুহতামিম</div>
        </div>
        <div class="stat-pill">
            <div class="stat-num">১,০০০+</div>
            <div class="stat-label">সক্রিয় মাঠপর্যায়ের ভলান্টিয়ার</div>
        </div>
        <div class="stat-pill">
            <div class="stat-num">৬৪</div>
            <div class="stat-label">জেলায় সমন্বিত দাওয়াহ নেটওয়ার্ক</div>
        </div>
    </div>

    <!-- 1. Executive Summary -->
    <div class="card">
        <div class="card-title">
            <span class="card-title-icon"></span>
            ১. এক্সিকিউটিভ সামারি (Executive Summary)
        </div>
        <p style="margin-bottom: 8px;">
            আস-সুন্নাহ ফাউন্ডেশন দেশব্যাপী ইমাম, খতিব, মাদরাসা শিক্ষক ও আলেমদের দক্ষতা উন্নয়ন ও সমাজ বিনির্মাণে ধারাবাহিক প্রশিক্ষণ কর্মশালা পরিচালনা করে থাকে। প্রশিক্ষণ চলাকালীন অংশগ্রহণকারীদের মধ্যে প্রবল উদ্যম থাকলেও, প্রশিক্ষণ শেষে কেন্দ্রীয় তত্ত্বাবধান ও নিয়মিত ফলো-আপের অভাবে মাঠপর্যায়ের সামাজিক আন্দোলন পুরোপুরি সচল রাখা চ্যালেঞ্জিং হয়ে দাঁড়ায়।
        </p>
        <p>
            এই চ্যালেঞ্জকে চিরতরে দূর করতে আমরা একটি <strong>সমন্বিত ৩-স্তরবিশিষ্ট (3-Tier Integrated Platform)</strong> স্বয়ংক্রিয় ডিজিটাল আর্কিটেকচার পরিকল্পনা করেছি। এটি নিছক কোনো ইভেন্ট ওয়েবসাইট নয়; বরং এটি একটি <strong>২৪/৭ দাওয়াহ ও সোশ্যাল অ্যাক্টিভিটি ইঞ্জিন</strong>, যা কেন্দ্রীয় কার্যালয়ের সাথে প্রান্তিক ইমামদের সার্বক্ষণিক সংযুক্ত রাখবে এবং প্রতিটি প্রশিক্ষণার্থীকে সমাজ বিনির্মাণের সক্রিয় সৈনিক হিসেবে ধরে রাখবে।
        </p>
    </div>

    <!-- 2. Three Tier Architecture -->
    <div class="card">
        <div class="card-title">
            <span class="card-title-icon"></span>
            ২. প্রকল্পের ৩-স্তরবিশিষ্ট প্ল্যাটফর্ম আর্কিটেকচার (3-Tier Architecture)
        </div>
        <div class="tier-grid">
            <!-- Tier 1 -->
            <div class="tier-box t1">
                <span class="tier-tag t1">স্তর ১</span>
                <div class="tier-heading">পাবলিক ও ট্রেইনি পোর্টাল</div>
                <ul class="tier-list">
                    <li>লগইন ছাড়া সরাসরি ইভেন্টে আবেদন</li>
                    <li>মোবাইল ভেরিফিকেশনে ওটিপি অটোফিল</li>
                    <li>এনক্রিপ্টেড ডিজিটাল কিউআর পাস প্রদান</li>
                    <li>পাসওয়ার্ডহীন ম্যাজিক লিংক ও এসএমএস ওটিপি</li>
                    <li>১-ক্লিকে জুমে স্বয়ংক্রিয় হাজিরা রেকর্ড</li>
                    <li>খুতবার সারসংক্ষেপ ও ডিজিটাল সার্টিফিকেট</li>
                    <li>মাঠপর্যায়ের প্রমাণ ছবি আপলোড ও পয়েন্ট অর্জন</li>
                </ul>
            </div>

            <!-- Tier 2 -->
            <div class="tier-box t2">
                <span class="tier-tag t2">স্তর ২</span>
                <div class="tier-heading">২৪/৭ অটোমেশন ইঞ্জিন</div>
                <ul class="tier-list">
                    <li>প্রতি মঙ্গলবার সকালে জুমার খুতবা পুশ (PDF)</li>
                    <li>সোম ও বৃহস্পতিবার নফল রোজা রিমাইন্ডার</li>
                    <li>হিজরি ১২ তারিখ আইয়ামে বীজের রোজা তাগিদ</li>
                    <li>জাতীয় চাঁদ দেখা কমিটির সাথে +১/-১ দিন সিঙ্ক</li>
                    <li>দুর্যোগকালীন ২-ওয়ে ইন্টারেক্টিভ এসএমএস</li>
                    <li>মসজিদভিত্তিক তাৎক্ষণিক আশ্রয়কেন্দ্র ডাটাবেস</li>
                    <li>অটোমেটেড স্কোরিং ও নিষ্ক্রিয়তা অডিট শিডিউলার</li>
                </ul>
            </div>

            <!-- Tier 3 -->
            <div class="tier-box t3">
                <span class="tier-tag t3">স্তর ৩</span>
                <div class="tier-heading">হেডকোয়ার্টার্স কনসোল</div>
                <ul class="tier-list">
                    <li>বড় স্ক্রিনের জন্য রিয়েল-টাইম লাইভ ফটো ফিড</li>
                    <li>বয়স, শিক্ষা ও কোটাভিত্তিক অটো-স্ক্রিনিং</li>
                    <li>ভেন্যু প্রবেশদ্বারে মোবাইল ক্যামেরা দিয়ে কিউআর স্ক্যান</li>
                    <li><strong>শতভাগ গোপন অভ্যন্তরীণ ১-৫ স্টার রেটিং</strong></li>
                    <li>৬০ দিনের নিষ্ক্রিয়তায় রেড-ফ্ল্যাগ অ্যালার্ট</li>
                    <li>টেলিফোনিক ফলো-আপ সিআরএম কল লগিং</li>
                    <li>১-ক্লিক এক্সিকিউটিভ মাসিক ও বার্ষিক PDF রিপোর্ট</li>
                </ul>
            </div>
        </div>
    </div>

    <div class="doc-footer">
        <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ম্যানেজমেন্ট ও ডিজিটাল ফলো-আপ প্ল্যাটফর্ম</span>
        <span>পৃষ্ঠা ১</span>
    </div>

    <!-- PAGE 2: TECH STACK & DATABASE ARCHITECTURE -->
    <div class="page-break"></div>

    <div class="card" style="margin-top: 8px;">
        <div class="card-title">
            <span class="card-title-icon"></span>
            ৩. টেকনোলজি স্ট্যাক ও ইঞ্জিনিয়ারিং স্ট্যান্ডার্ড (Technology Stack)
        </div>
        <table>
            <thead>
                <tr>
                    <th style="width: 25%;">কম্পোনেন্ট</th>
                    <th style="width: 35%;">প্রযুক্তি / লাইব্রেরি</th>
                    <th style="width: 40%;">নির্বাচনের কৌশলগত কারণ</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>কোর ফ্রেমওয়ার্ক</strong></td>
                    <td>Next.js 15+ (App Router, Server Actions)</td>
                    <td>সর্বোচ্চ পারফরম্যান্স, আল্ট্রা-ফাস্ট রাউটিং এবং জিরো-কনফিগ সার্ভারলেস ব্যাকএন্ড।</td>
                </tr>
                <tr>
                    <td><strong>টাইপ সেফটি</strong></td>
                    <td>TypeScript 5 (Strict Mode)</td>
                    <td>কোডবেসে কোনো রানটাইম বাগ রোধ ও শতভাগ নির্ভরযোগ্য এন্টারপ্রাইজ স্ট্যান্ডার্ড।</td>
                </tr>
                <tr>
                    <td><strong>স্টাইলিং ও ইউআই</strong></td>
                    <td>Tailwind CSS + Shadcn/UI (Radix)</td>
                    <td>আস-সুন্নাহ ব্র্যান্ডের ফরেস্ট গ্রিন প্যালেট ও কোনো এআই স্লপ ছাড়া মার্জিত ইন্টারফেস।</td>
                </tr>
                <tr>
                    <td><strong>টাইপোগ্রাফি</strong></td>
                    <td>হিন্দ শিলিগুড়ি (Hind Siliguri Font)</td>
                    <td>ডিজিটাল স্ক্রিন ও প্রিন্টিংয়ে সবচেয়ে সুপাঠ্য ও দৃষ্টিনন্দন বাংলা হরফ বিন্যাস।</td>
                </tr>
                <tr>
                    <td><strong>ডাটাবেস ও ওআরএম</strong></td>
                    <td>Supabase PostgreSQL + Prisma ORM</td>
                    <td>রো-লেভেল সিকিউরিটি (RLS), হাই-কনকারেন্সি ট্রাফিক ও রিলেশনাল ডেটা ইনটিগ্রিটি।</td>
                </tr>
                <tr>
                    <td><strong>এসএমএস গেটওয়ে</strong></td>
                    <td>SSL Wireless SMS Gateway API</td>
                    <td>বাংলাদেশের নির্ভরযোগ্য গেটওয়ে দিয়ে ওটিপি, পাস ও জরুরি নোটিশ নিশ্চিত ডেলিভারি।</td>
                </tr>
                <tr>
                    <td><strong>কিউআর সিকিউরিটি</strong></td>
                    <td>HMAC-SHA256 Encrypted QR Code</td>
                    <td>মিলনায়তনের ভেন্যু প্রবেশদ্বারে ফেক ও ডুপ্লিকেট এন্ট্রি শতভাগ প্রতিরোধ।</td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="card">
        <div class="card-title">
            <span class="card-title-icon"></span>
            ৪. ডাটাবেস আর্কিটেকচার — ১৬টি রিলেশনাল মডেল (Database Models)
        </div>
        <table>
            <thead>
                <tr>
                    <th style="width: 22%;">মডেলের নাম</th>
                    <th style="width: 38%;">প্রধান ফিল্ড ও ডেটাস্ট্রাকচার</th>
                    <th style="width: 40%;">ব্যবসায়িক গুরুত্ব ও লজিক</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><code>User</code></td>
                    <td>id, phone, email, role (ADMIN, TRAINEE, etc)</td>
                    <td>সকল ব্যবহারকারীর সেন্ট্রাল একাউন্ট ও সিকিউর সেশন হ্যান্ডলার।</td>
                </tr>
                <tr>
                    <td><code>TraineeProfile</code></td>
                    <td>userId, totalPoints, <strong>internalStars</strong>, <strong>isRedFlagged</strong></td>
                    <td>প্রশিক্ষণার্থীদের প্রোফাইল, পয়েন্ট এবং <strong>শতভাগ গোপন ১-৫ স্টার রেটিং</strong>।</td>
                </tr>
                <tr>
                    <td><code>Event</code></td>
                    <td>title, slug, capacity, startDate, criteriaJson</td>
                    <td>আবাসিক ও অনলাইন কর্মশালার বিস্তারিত তথ্য ও আসন সংখ্যা।</td>
                </tr>
                <tr>
                    <td><code>Application</code></td>
                    <td>trackingCode, applicantName, district, status</td>
                    <td>ইভেন্ট রেজিস্ট্রেশন রেকর্ড, অটো-স্ক্রিনিং ও ভেরিফাইড কিউআর পাস।</td>
                </tr>
                <tr>
                    <td><code>Attendance</code></td>
                    <td>traineeId, eventId, checkInMethod (QR/ZOOM)</td>
                    <td>মিলনায়তন প্রবেশদ্বার ও জুম সেশনের সময়ভিত্তিক নির্ভরযোগ্য হাজিরা।</td>
                </tr>
                <tr>
                    <td><code>FieldReport</code></td>
                    <td>activityType, proofPhotoUrl, pointsAwarded</td>
                    <td>জুমার পর পরিচ্ছন্নতা অভিযান, বৃক্ষরোপণের ছবিযুক্ত প্রামাণ্য রিপোর্ট।</td>
                </tr>
                <tr>
                    <td><code>Resource</code></td>
                    <td>title, fileUrl, category (KHUTBAH, SLIDE, etc)</td>
                    <td>সাপ্তাহিক খুতবা, গবেষণা প্রবন্ধ ও স্লাইডের ডিজিটাল লাইব্রেরি।</td>
                </tr>
                <tr>
                    <td><code>CallLog</code></td>
                    <td>traineeId, callerName, outcome, notes</td>
                    <td>৬০ দিনের নিষ্ক্রিয় ইমামদের সাথে হেডকোয়ার্টারের ফলো-আপ রেকর্ড।</td>
                </tr>
                <tr>
                    <td><code>LunarSyncConfig</code></td>
                    <td>hijriYear, hijriMonth, <strong>dayOffset (+1/-1)</strong></td>
                    <td>জাতীয় চাঁদ দেখা কমিটির ঘোষণার সাথে হিজরি ক্যালেন্ডার ম্যানুয়াল সিঙ্ক।</td>
                </tr>
                <tr>
                    <td><code>DisasterRelief</code></td>
                    <td>mosqueName, imamPhone, isShelterReady</td>
                    <td>বন্যা ও দুর্যোগে আক্রান্ত এলাকায় প্রস্তুতকৃত মসজিদের রিয়েল-টাইম ডাটা।</td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="doc-footer">
        <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ম্যানেজমেন্ট ও ডিজিটাল ফলো-আপ প্ল্যাটফর্ম</span>
        <span>পৃষ্ঠা ২</span>
    </div>

    <!-- PAGE 3: SPECIALIZED SKILLS & ROADMAP -->
    <div class="page-break"></div>

    <div class="card" style="margin-top: 8px;">
        <div class="card-title">
            <span class="card-title-icon"></span>
            ৫. ব্যবহৃত স্পেশালাইজড স্কিল ও ইঞ্জিনিয়ারিং ডিসিপ্লিন (Specialized Skills)
        </div>
        <table>
            <thead>
                <tr>
                    <th style="width: 25%;">স্কিলের নাম</th>
                    <th style="width: 35%;">প্রকৌশলগত ভূমিকা</th>
                    <th style="width: 40%;">বাস্তবায়িত ফলাফল</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><code>speckit-constitution</code></td>
                    <td>প্ল্যাটফর্মের মূল আর্কিটেকচারাল সংবিধান প্রণয়ন</td>
                    <td>৩-স্তরের প্ল্যাটফর্ম বাউন্ডারি ও রেটিংয়ের পরম গোপনীয়তা নিশ্চিত।</td>
                </tr>
                <tr>
                    <td><code>speckit-plan & tasks</code></td>
                    <td>স্পেসিফিকেশন থেকে ৫৭টি সুনির্দিষ্ট টাস্ক তৈরি</td>
                    <td>ফেজ ১ থেকে ৮ পর্যন্ত প্রতিটি ডিপেন্ডেন্সি নিখুঁতভাবে সাজানো হয়েছে।</td>
                </tr>
                <tr>
                    <td><code>brand-identity</code></td>
                    <td>আস-সুন্নাহর অফিসিয়াল ভিজ্যুয়াল ডিএনএ প্রবর্তন</td>
                    <td>গাঢ় পান্না সবুজ (#064E3B), উষ্ণ অফ-হোয়াইট ও গোল্ডেন রঙের প্রফেশনাল রূপ।</td>
                </tr>
                <tr>
                    <td><code>ui-ux-pro-max</code></td>
                    <td>ইসলামিক ভাবগাম্ভীর্য ও উচ্চ-মানের ইউজার এক্সপেরিয়েন্স</td>
                    <td>কোনো জেনেরিক এআই স্লপ ছাড়া বাস্তব ছবি ও তথ্যবহুল ইন্টারফেস।</td>
                </tr>
                <tr>
                    <td><code>appsec-testing</code></td>
                    <td>নিরাপত্তা যাচাই, রেট লিমিটিং ও অথেন্টিকেশন হার্ডেনিং</td>
                    <td>ব্রুট-ফোর্স রোধ, এনক্রিপ্টেড ওটিপি ও সিকিউর অ্যাডমিন অথেন্টিকেশন।</td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="card">
        <div class="card-title">
            <span class="card-title-icon"></span>
            ৬. ধাপে ধাপে বাস্তবায়ন রোডম্যাপ (Implementation Phases T001–T057)
        </div>
        <div style="font-size: 11.5px; color: #44403c; line-height: 1.7;">
            <p><strong>• ফেজ ১ (সেটআপ ও স্কাফোল্ডিং):</strong> Next.js 15, Tailwind, Shadcn/UI ও বাংলা হিন্দ শিলিগুড়ি ফন্ট কনফিগারেশন। [সম্পন্ন]</p>
            <p><strong>• ফেজ ২ (ডাটাবেস ও শেয়ার্ড ইউটিলিটি):</strong> ১৬টি টেবিলের Prisma স্কিমা, SMS গেটওয়ে, QR কোড ও চন্দ্র পঞ্জিকা অ্যালগরিদম। [সম্পন্ন]</p>
            <p><strong>• ফেজ ৩ (পাবলিক ওয়েবসাইট ও আবেদন):</strong> হোমপেজ, হিরো স্লাইডার, পরিসংখ্যান, ইন্টারেক্টিভ ক্যালেন্ডার, নোটিশ ও ওটিপি আবেদন ফর্ম। [সম্পন্ন]</p>
            <p><strong>• ফেজ ৪ (ভেন্যু কিউআর স্ক্যানিং ও ফিল্টার):</strong> অডিটোরিয়াম প্রবেশদ্বারে ক্যামেরা কিউআর পাস স্ক্যানার ও কোটাভিত্তিক স্ক্রিনিং। [সম্পন্ন]</p>
            <p><strong>• ফেজ ৫ (পাসওয়ার্ডহীন ট্রেইনি পোর্টাল):</strong> ম্যাজিক লিংক লগইন, রিসোর্স লাইব্রেরি, ডিজিটাল সনদ ও ১-ক্লিক জুম হাজিরা। [সম্পন্ন]</p>
            <p><strong>• ফেজ ৬ (২৪/৭ অটোমেশন ইঞ্জিন):</strong> সাপ্তাহিক খুতবা পুশ, সুন্নত আমল রোজা রিমাইন্ডার ও দুর্যোগকালীন ২-ওয়ে এসএমএস। [সম্পন্ন]</p>
            <p><strong>• ফেজ ৭ (হেডকোয়ার্টার্স লাইভ অপারেশনস):</strong> বড় স্ক্রিনের লাইভ সোশ্যাল ফিড, গোপন ১-৫ স্টার রেটিং ও সিআরএম কল লগ। [সম্পন্ন]</p>
            <p><strong>• ফেজ ৮ (সিকিউরিটি ও প্রোডাকশন ডিপ্লয়মেন্ট):</strong> অডিটরি ভেরিফিকেশন, প্রি-ফেচিং অপ্টিমাইজেশন ও সার্ভার ডিপ্লয়মেন্ট। [সম্পন্ন]</p>
        </div>
    </div>

    <!-- 7. Ground Proof & Visual Realism -->
    <div class="card avoid-break">
        <div class="card-title">
            <span class="card-title-icon"></span>
            ৭. মাঠপর্যায়ের বাস্তব আলোকচিত্র ও পোস্টার সংযোজন (Visual Authenticity)
        </div>
        <p style="font-size: 11.5px; margin-bottom: 8px;">
            কোনো প্রকার ইন্টারনেট স্টক বা অপ্রাসঙ্গিক ছবির বদলে আস-সুন্নাহ ফাউন্ডেশনের আসল ট্রেনিং ও সেমিনারের ছবি ওয়েবসাইটে প্রতিস্থাপিত হয়েছে:
        </p>
        <div class="image-grid">
            <div class="image-card">
                <img src="data:image/jpeg;base64,""" + poster1_b64 + """" alt="সেমিনার পোস্টার">
                <div class="image-card-caption">১. সমকালীন সমাজে মসজিদের ভূমিকা</div>
            </div>
            <div class="image-card">
                <img src="data:image/jpeg;base64,""" + session_b64 + """" alt="মিলনায়তন ট্রেনিং">
                <div class="image-card-caption">২. আস-সুন্নাহ মিলনায়তনে ইমাম প্রশিক্ষণ</div>
            </div>
            <div class="image-card">
                <img src="data:image/jpeg;base64,""" + cleaning_b64 + """" alt="পরিচ্ছন্নতা অভিযান">
                <div class="image-card-caption">৩. ভলান্টিয়ারদের মসজিদ পরিচ্ছন্নতা অভিযান</div>
            </div>
        </div>
    </div>

    <div class="doc-footer">
        <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ম্যানেজমেন্ট ও ডিজিটাল ফলো-আপ প্ল্যাটফর্ম</span>
        <span>পৃষ্ঠা ৩</span>
    </div>

    <!-- PAGE 4: INNOVATIONS & CONCLUSION -->
    <div class="page-break"></div>

    <div class="card" style="margin-top: 8px;">
        <div class="card-title">
            <span class="card-title-icon"></span>
            ৮. বিশেষ প্রযুক্তিগত উদ্ভাবনসমূহ (Key Engineering Innovations)
        </div>
        <div class="inno-grid">
            <div class="inno-item">
                <div class="inno-title">১. পাসওয়ার্ডহীন ট্রেইনি অভিজ্ঞতা (Frictionless UX)</div>
                <div class="inno-desc">গ্রামীণ ইমামদের পাসওয়ার্ড ভুলে যাওয়ার বিড়ম্বনা দূর করতে ১-ক্লিক ম্যাজিক লিংক ও ৬-সংখ্যার এসএমএস ওটিপি ভিত্তিক নিরাপদ লগইন।</div>
            </div>
            <div class="inno-item">
                <div class="inno-title">২. শতভাগ গোপন ১-৫ স্টার রেটিং (Confidentiality)</div>
                <div class="inno-desc">আস-সুন্নাহ কর্তৃপক্ষের নিজস্ব মূল্যায়ন। কোনো ইমাম বা সাধারণ ব্যবহারকারী যাতে হীনমন্যতায় না ভোগেন, সেজন্য এটি সম্পূর্ণ গোপন।</div>
            </div>
            <div class="inno-item">
                <div class="inno-title">৩. চাঁদ দেখা কমিটির সাথে সমন্বয় (+১/-১ দিন)</div>
                <div class="inno-desc">হিজরি ক্যালেন্ডারের গাণিতিক হিসাবের পাশাপাশি জাতীয় চাঁদ দেখা কমিটির ঘোষণার সাথে সাথে অ্যাডমিন থেকে তাৎক্ষণিক সিঙ্ক ব্যবস্থা।</div>
            </div>
            <div class="inno-item">
                <div class="inno-title">৪. দুর্যোগকালীন ২-ওয়ে এসএমএস নেটওয়ার্ক</div>
                <div class="inno-desc">বন্যা ও দুর্যোগে আক্রান্ত এলাকার ইমামদের কাছে এসএমএস যাবে। তাদের ফিরতি উত্তরের ভিত্তিতে হেডকোয়ার্টারে রিয়েল-টাইমে আশ্রয়কেন্দ্রের তালিকা প্রস্তুত হবে।</div>
            </div>
            <div class="inno-item">
                <div class="inno-title">৫. ১-ক্লিকে স্মার্ট জুম হাজিরা রেকর্ড</div>
                <div class="inno-desc">ইমামগণ যখনই ভার্চুয়াল সেশনে অংশ নিতে 'জয়েন সেশন' বাটনে চাপবেন, সিস্টেমে তার উপস্থিতি রেকর্ড হয়ে সরাসরি জুম লঞ্চ হবে।</div>
            </div>
            <div class="inno-item">
                <div class="inno-title">৬. ৬০ দিনের নিষ্ক্রিয়তা অ্যালার্ট ও সিআরএম ফলো-আপ</div>
                <div class="inno-desc">প্রশিক্ষণ শেষে কোনো ইমাম ২ মাস কোনো কাজে অংশ না নিলে স্বয়ংক্রিয় লাল পতাকা উঠবে এবং হেডকোয়ার্টার থেকে খোঁজ নেওয়া হবে।</div>
            </div>
        </div>
    </div>

    <div class="card">
        <div class="card-title">
            <span class="card-title-icon"></span>
            ৯. সিস্টেম সিকিউরিটি ও ডাটা গভর্নেন্স (Security & Governance)
        </div>
        <div style="font-size: 11.5px; color: #44403c; line-height: 1.6;">
            <p>• <strong>রেটিং সুরক্ষার নিশ্চয়তা:</strong> ডাটাবেস লেয়ার এবং এপিআই লেয়ারে কঠোর অবজেক্ট ফিল্টারিং প্রয়োগ করা হয়েছে, যাতে কোনো ট্রেইনি প্রোফাইল কুয়েরিতে ইন্টারনাল স্টার বা রেড-ফ্ল্যাগ কখনোই এক্সপোজ না হয়।</p>
            <p>• <strong>হিডেন অ্যাডমিন ট্র্রিগার:</strong> পাবলিক পেজের হেডার লোগোতে গোপন ৫-ক্লিক ট্র্রিগার যুক্ত করা হয়েছে, যা শুধুমাত্র দায়িত্বশীল অ্যাডমিনদের জন্য অথেনটিকেশন উইন্ডো সক্রিয় করে।</p>
            <p>• <strong>প্রি-ফেচিং ও আল্ট্রা-ফাস্ট নেভিগেশন:</strong> হেডারের সমস্ত পেজে প্রি-ফেচিং ক্যাশিং সক্রিয় রয়েছে, যার ফলে ক্লিকে ক্লিকে শূন্য মিলিসেকেন্ড অনুভূত ট্রানজিশন পাওয়া যায়।</p>
        </div>
    </div>

    <div class="card" style="background: #064e3b; color: #ffffff; border: none;">
        <div style="font-size: 15px; font-weight: 700; margin-bottom: 6px; color: #a7f3d0;">
            ১০. উপসংহার ও সমাপ্তির নিশ্চয়তা (Sign-Off & Readiness)
        </div>
        <p style="font-size: 12px; line-height: 1.6; color: #ecfdf5;">
            এই সম্পূর্ণ মাস্টার প্ল্যানটি আস-সুন্নাহ ফাউন্ডেশনের দূরদর্শী সামাজিক মিশন ও দ্বীনি দাওয়াহর সাথে শতভাগ সামঞ্জস্য রেখে তৈরি করা হয়েছে। সমস্ত আর্কিটেকচার, ডাটাবেস স্কিমা এবং ইউজার ইন্টারফেস ইতিমধ্যে লোকালহোস্টে সক্রিয়ভাবে পরীক্ষিত ও সফলভাবে চলমান। এটি আস-সুন্নাহর সম্মানিত ইমামদের সমাজকল্যাণমূলক কর্মকাণ্ডকে সারা দেশে একটি দীর্ঘস্থায়ী ও সুশৃঙ্খল প্ল্যাটফর্মে রূপান্তর করবে, ইনশাআল্লাহ।
        </p>
    </div>

    <div class="doc-footer">
        <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ম্যানেজমেন্ট ও ডিজিটাল ফলো-আপ প্ল্যাটফর্ম</span>
        <span>পৃষ্ঠা ৪</span>
    </div>

</body>
</html>
"""

html_path = '/tmp/as_sunnah_executive_plan.html'
with open(html_path, 'w', encoding='utf-8') as f:
    f.write(template)

print("HTML template written successfully to:", html_path)

target_pdf = "/home/assdi/Downloads/আস-সুন্নাহ ওয়েবসাইট প্ল্যান.pdf"
target_local = "./আস-সুন্নাহ ওয়েবসাইট প্ল্যান.pdf"
target_artifact = "/home/assdi/.gemini/antigravity/brain/ee6d8084-90a2-4894-b32e-306cb494bd41/as_sunnah_website_plan.pdf"

cmd = [
    "google-chrome",
    "--headless",
    "--disable-gpu",
    "--no-sandbox",
    "--print-to-pdf-no-header",
    f"--print-to-pdf={target_pdf}",
    html_path
]

print("Executing chrome headless PDF print...")
res = subprocess.run(cmd, capture_output=True, text=True)
print("Return code:", res.returncode)

if os.path.exists(target_pdf):
    subprocess.run(["cp", target_pdf, target_local])
    subprocess.run(["cp", target_pdf, target_artifact])
    size_kb = os.path.getsize(target_pdf) / 1024
    print(f"SUCCESS: Generated {target_pdf} ({size_kb:.1f} KB)")
else:
    print("FAILED: PDF not found")
