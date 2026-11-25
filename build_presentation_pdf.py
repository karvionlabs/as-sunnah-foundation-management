# -*- coding: utf-8 -*-
import os
import base64
import subprocess

def get_base64_img(filename):
    path = os.path.join("presentation_assets", filename)
    with open(path, "rb") as f:
        data = base64.b64encode(f.read()).decode("utf-8")
    return f"data:image/png;base64,{data}"

print("Reading screenshots and converting to base64...")
img1 = get_base64_img("1_homepage.png")
img2 = get_base64_img("2_events_page.png")
img3 = get_base64_img("3_application_form.png")
img4 = get_base64_img("4_portal_login.png")
img5 = get_base64_img("5_contact_page.png")
img6 = get_base64_img("6_trainee_dashboard.png")
img7 = get_base64_img("7_admin_inbox.png")

html_content = f"""<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8">
<title>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম প্রেজেন্টেশন</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
  @page {{
    size: A4 portrait;
    margin: 0;
  }}
  * {{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }}
  body {{
    font-family: 'Hind Siliguri', 'Plus Jakarta Sans', sans-serif;
    background-color: #f8fafc;
    color: #0f172a;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }}
  
  .slide {{
    width: 210mm;
    height: 297mm;
    page-break-after: always;
    position: relative;
    padding: 18mm 18mm 16mm 18mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #ffffff;
    overflow: hidden;
  }}

  /* Top Accent Bar */
  .top-stripe {{
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    background: linear-gradient(90deg, #064e3b 0%, #059669 50%, #10b981 100%);
  }}

  /* Watermark */
  .watermark {{
    position: absolute;
    bottom: 25mm;
    right: 15mm;
    font-size: 80px;
    font-weight: 800;
    color: rgba(6, 78, 59, 0.03);
    pointer-events: none;
    user-select: none;
    line-height: 1;
    z-index: 0;
  }}

  /* Header */
  .slide-header {{
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 2px solid #ecfdf5;
    padding-bottom: 10px;
    margin-bottom: 14px;
    position: relative;
    z-index: 1;
  }}
  .slide-header .brand {{
    display: flex;
    align-items: center;
    gap: 10px;
  }}
  .slide-header .brand-icon {{
    width: 38px;
    height: 38px;
    background: #064e3b;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-weight: bold;
    font-size: 18px;
  }}
  .slide-header .brand-text h1 {{
    font-size: 17px;
    font-weight: 700;
    color: #064e3b;
    line-height: 1.2;
  }}
  .slide-header .brand-text p {{
    font-size: 11px;
    color: #64748b;
    font-weight: 500;
  }}
  .slide-header .badge {{
    background: #ecfdf5;
    color: #065f46;
    border: 1px solid #a7f3d0;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }}

  /* Content Area */
  .slide-content {{
    flex: 1;
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }}

  .slide-title-box {{
    margin-bottom: 2px;
  }}
  .slide-title-box h2 {{
    font-size: 21px;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    align-items: center;
    gap: 8px;
    line-height: 1.25;
  }}
  .slide-title-box h2 span.number {{
    background: #047857;
    color: #ffffff;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }}
  .slide-title-box p.subtitle {{
    font-size: 12px;
    color: #475569;
    margin-top: 3px;
    font-weight: 500;
  }}

  /* Footer */
  .slide-footer {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #e2e8f0;
    padding-top: 10px;
    margin-top: 10px;
    font-size: 10px;
    color: #94a3b8;
    position: relative;
    z-index: 1;
  }}
  .slide-footer .team {{
    font-weight: 600;
    color: #059669;
  }}

  /* Card Grid */
  .grid-2 {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }}
  .grid-3 {{
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
  }}
  .card {{
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 12px 14px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.02);
  }}
  .card.highlight {{
    background: #f0fdf4;
    border-color: #bbf7d0;
  }}
  .card h3 {{
    font-size: 13px;
    font-weight: 700;
    color: #064e3b;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 6px;
  }}
  .card p, .card li {{
    font-size: 11px;
    color: #334155;
    line-height: 1.5;
  }}
  .card ul {{
    padding-left: 16px;
    margin-top: 4px;
  }}
  .card li {{
    margin-bottom: 3px;
  }}

  /* Talking Points Box */
  .talking-box {{
    background: #faf5ff;
    border-left: 4px solid #8b5cf6;
    border-radius: 0 8px 8px 0;
    padding: 10px 14px;
    margin-top: auto;
  }}
  .talking-box.emerald {{
    background: #f0fdf4;
    border-left-color: #059669;
  }}
  .talking-box.blue {{
    background: #f0f9ff;
    border-left-color: #0284c7;
  }}
  .talking-box h4 {{
    font-size: 12px;
    font-weight: 700;
    color: #1e1b4b;
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 4px;
  }}
  .talking-box.emerald h4 {{
    color: #064e3b;
  }}
  .talking-box.blue h4 {{
    color: #0369a1;
  }}
  .talking-box p {{
    font-size: 11px;
    color: #334155;
    line-height: 1.55;
    font-style: normal;
  }}

  /* Image Frames */
  .img-frame {{
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid #cbd5e1;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.06);
    background: #f1f5f9;
  }}
  .img-frame img {{
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
  }}
  .img-caption {{
    background: #f8fafc;
    border-top: 1px solid #e2e8f0;
    padding: 5px 10px;
    font-size: 10px;
    color: #64748b;
    font-weight: 600;
    text-align: center;
  }}

  /* Tech Tag */
  .tech-pill {{
    display: inline-block;
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
    color: #1e293b;
    padding: 2px 7px;
    border-radius: 4px;
    font-size: 10px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 600;
    margin: 2px;
  }}

  /* Cover Specific */
  .cover-slide {{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: linear-gradient(135deg, #022c22 0%, #064e3b 50%, #065f46 100%);
    color: #ffffff;
    padding: 30mm 20mm;
  }}
  .cover-logo-badge {{
    width: 80px;
    height: 80px;
    background: rgba(255,255,255,0.12);
    border: 2px solid rgba(255,255,255,0.3);
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 38px;
    margin-bottom: 24px;
    backdrop-filter: blur(5px);
  }}
  .cover-title {{
    font-size: 32px;
    font-weight: 700;
    line-height: 1.3;
    margin-bottom: 12px;
    color: #ffffff;
  }}
  .cover-subtitle {{
    font-size: 18px;
    font-weight: 500;
    color: #a7f3d0;
    margin-bottom: 24px;
    max-width: 600px;
  }}
  .cover-divider {{
    width: 80px;
    height: 4px;
    background: #10b981;
    border-radius: 2px;
    margin: 0 auto 30px auto;
  }}
  .cover-meta-grid {{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    width: 100%;
    max-width: 640px;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 12px;
    padding: 16px;
    backdrop-filter: blur(8px);
    margin-top: 15px;
  }}
  .cover-meta-item {{
    text-align: center;
  }}
  .cover-meta-item .label {{
    font-size: 11px;
    color: #93c5fd;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 600;
    margin-bottom: 4px;
  }}
  .cover-meta-item .val {{
    font-size: 13px;
    color: #ffffff;
    font-weight: 700;
  }}

  /* Stats Counter Pills */
  .stat-pill {{
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 8px 10px;
    text-align: center;
  }}
  .stat-pill .num {{
    font-size: 16px;
    font-weight: 800;
    color: #064e3b;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }}
  .stat-pill .txt {{
    font-size: 10px;
    color: #64748b;
    font-weight: 600;
  }}

</style>
</head>
<body>

<!-- ==================== SLIDE 0: COVER PAGE ==================== -->
<div class="slide cover-slide">
  <div class="cover-logo-badge">🌿</div>
  <h1 class="cover-title">আস-সুন্নাহ ফাউন্ডেশন</h1>
  <p class="cover-subtitle">ইভেন্ট ম্যানেজমেন্ট ও প্রশিক্ষণপ্রাপ্ত ইমাম-ভলান্টিয়ার প্ল্যাটফর্ম<br><span style="font-size:14px; color:#cbd5e1;">(মেইন পাবলিক ওয়েবসাইট ও স্বয়ংক্রিয় প্রশিক্ষণার্থী পোর্টাল আর্কিটেকচার)</span></p>
  <div class="cover-divider"></div>
  
  <p style="font-size: 13px; color: #e2e8f0; max-width: 580px; line-height: 1.6; margin-bottom: 25px;">
    দেশব্যাপী ইমাম, খতিব, দ্বীনি শিক্ষক ও তরুণ সমাজসেবকদের আধুনিক দক্ষতা উন্নয়ন, ইভেন্ট রেজিস্ট্রেশন, কিউআর সনদ এবং নিয়মিত ফলো-আপের জন্য একটি পূর্ণাঙ্গ, স্কেলেবল ও সাইবার-নিরাপদ ডিজিটাল ওয়েব সিস্টেম।
  </p>

  <div class="cover-meta-grid">
    <div class="cover-meta-item">
      <div class="label">প্রকল্প ধরণ</div>
      <div class="val">ফুল-স্ট্যাক ওয়েব পোর্টাল</div>
    </div>
    <div class="cover-meta-item">
      <div class="label">মূল প্রযুক্তি</div>
      <div class="val">Next.js 15 & Prisma</div>
    </div>
    <div class="cover-meta-item">
      <div class="label">তারিখ ও ভার্সন</div>
      <div class="val">নভেম্বর ২০২৬ (v1.0 Pro)</div>
    </div>
  </div>

  <div style="margin-top: 40px; font-size: 12px; color: #a7f3d0; letter-spacing: 0.5px;">
    উপস্থাপনায়: <strong>সফটওয়্যার ডেভেলপমেন্ট টিম</strong> | আস-সুন্নাহ ফাউন্ডেশন আইসিটি বিভাগ
  </div>
</div>


<!-- ==================== SLIDE 1: EXECUTIVE SUMMARY ==================== -->
<div class="slide">
  <div class="top-stripe"></div>
  <div class="watermark">SUMMARY</div>
  
  <div class="slide-header">
    <div class="brand">
      <div class="brand-icon">১</div>
      <div class="brand-text">
        <h1>প্রকল্প সারসংক্ষেপ ও প্ল্যাটফর্মের উদ্দেশ্য</h1>
        <p>Executive Summary & Core Objectives</p>
      </div>
    </div>
    <div class="badge">প্ল্যাটফর্ম কাঠামো</div>
  </div>

  <div class="slide-content">
    <div class="slide-title-box">
      <h2><span class="number">০১</span> আস-সুন্নাহ ডিজিটাল ট্রেনিং ইকোসিস্টেম</h2>
      <p class="subtitle">ইমাম ও ভলান্টিয়ারদের দক্ষতা বৃদ্ধি এবং ফাউন্ডেশনের কেন্দ্রীয় কার্যক্রমকে এক সুতোয় গাঁথার সমন্বিত সমাধান</p>
    </div>

    <div class="grid-2">
      <div class="card highlight">
        <h3>🎯 প্রকল্পের মূল লক্ষ্য</h3>
        <ul>
          <li><strong>দেশব্যাপী নেটওয়ার্কিং:</strong> দেশের ৬৪ জেলার সকল প্রশিক্ষণপ্রাপ্ত ইমাম, খতিব ও ভলান্টিয়ারদের একটি একক ডিজিটাল ডাটাবেসের আওতায় আনা।</li>
          <li><strong>স্বয়ংক্রিয় ইভেন্ট নিবন্ধন:</strong> আবাসিক কর্মশালা ও সেমিনারগুলোর জন্য কোনো ঝামেলা ছাড়াই সরাসরি অনলাইন আবেদন ও কিউআর ডিজিটাল পাস তৈরি।</li>
          <li><strong>দ্বিমুখী যোগাযোগ ও ফলো-আপ:</strong> প্রশিক্ষণ সমাপ্তির পরও নিয়মিত অনলাইন মিটিং, খুতবা গাইডলাইন বিতরণ ও সক্রিয় অংশগ্রহণ মূল্যায়ন।</li>
        </ul>
      </div>

      <div class="card">
        <h3>🏛️ প্ল্যাটফর্মের দুই স্তরের বিন্যাস</h3>
        <ul>
          <li><strong>১. পাবলিক ওয়েবসাইট (Public Website):</strong> সাধারণ ভিজিটর, শুভানুধ্যায়ী ও আবেদনকারীদের জন্য উন্মুক্ত। আসন্ন ইভেন্ট তালিকা, ফাউন্ডেশন পরিচিতি ও যোগাযোগের ব্যবস্থা।</li>
          <li><strong>২. প্রশিক্ষণার্থী পোর্টাল (Trainee Portal):</strong> শুধুমাত্র যাচাইকৃত ও নিবন্ধিত ইমাম-ভলান্টিয়ারদের জন্য সুরক্ষিত পাসওয়ার্ডহীন পোর্টাল। পয়েন্ট, ডিজিটাল সনদ ও রিসোর্স হাব।</li>
          <li><strong>৩. অ্যাডমিন কন্ট্রোল ইনবক্স (Admin Inbox):</strong> জনসাধারণের প্রশ্ন ও ইনকোয়ারি পর্যবেক্ষণ ও তাত্ক্ষণিক যোগাযোগের ড্যাশবোর্ড।</li>
        </ul>
      </div>
    </div>

    <div class="card">
      <h3>💡 ব্যবহারকারীর সুবিধার মূল দিকগুলো (Key User Experience)</h3>
      <div class="grid-3" style="margin-top: 6px;">
        <div class="stat-pill">
          <div class="num">পাসওয়ার্ডহীন</div>
          <div class="txt">মোবাইল OTP ও ম্যাজিক লিংক</div>
        </div>
        <div class="stat-pill">
          <div class="num">স্মার্ট অটো-ফিল</div>
          <div class="txt">পুরাতন আবেদনকারীদের ১-ক্লিকে ফর্ম পূরণ</div>
        </div>
        <div class="stat-pill">
          <div class="num">QR ডিজিটাল সনদ</div>
          <div class="txt">তাৎক্ষণিক সনদ ডাউনলোড ও যাচাইযোগ্য কিউআর</div>
        </div>
      </div>
    </div>

    <div class="talking-box emerald">
      <h4>🎙️ স্যারের সামনে উপস্থাপনার মূল কথা (Talking Points):</h4>
      <p>
        "স্যার, আস-সুন্নাহ ফাউন্ডেশনের প্রশিক্ষণপ্রাপ্ত ইমাম ও ভলান্টিয়াররা দেশের বিভিন্ন প্রান্তে খেদমত করছেন। এই ওয়েবসাইটটির উদ্দেশ্য হলো তাদের সাথে ফাউন্ডেশনের স্থায়ী ও আধুনিক সংযোগ স্থাপন করা। এখানে কোনো কঠিন বা জটিল পাসওয়ার্ড মুখস্থ রাখতে হয় না—তারা শুধু নিজস্ব মোবাইল নম্বর দিয়ে সুরক্ষিত ওটিপি বা ম্যাজিক লিংকের মাধ্যমে নিজেদের ড্যাশবোর্ডে প্রবেশ করতে পারেন এবং ফাউন্ডেশনের সকল রিসোর্স সহজে ব্যবহার করতে পারেন।"
      </p>
    </div>
  </div>

  <div class="slide-footer">
    <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম</span>
    <span class="team">পেজ ২ / ১০</span>
  </div>
</div>


<!-- ==================== SLIDE 2: TECH STACK & ARCHITECTURE ==================== -->
<div class="slide">
  <div class="top-stripe"></div>
  <div class="watermark">TECH</div>
  
  <div class="slide-header">
    <div class="brand">
      <div class="brand-icon">২</div>
      <div class="brand-text">
        <h1>আসল টেকনোলজি স্ট্যাক ও সিস্টেম আর্কিটেকচার</h1>
        <p>Verified Full-Stack Technologies & Database Architecture</p>
      </div>
    </div>
    <div class="badge">প্রকৃত কোডবেস</div>
  </div>

  <div class="slide-content">
    <div class="slide-title-box">
      <h2><span class="number">০২</span> আধুনিক ও প্রোডাকশন-গ্রেড টেকনিক্যাল ফাউন্ডেশন</h2>
      <p class="subtitle">প্রজেক্টের package.json, prisma/schema.prisma এবং সোর্স কোড থেকে যাচাইকৃত টেকনোলজি</p>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3>🎨 ফ্রন্টএন্ড লেয়ার (Frontend Architecture)</h3>
        <ul>
          <li><span class="tech-pill">Next.js 15 (App Router)</span> দ্রুতগতি ও সার্ভার সাইড রেন্ডারিং (SSR + Server Components)।</li>
          <li><span class="tech-pill">React 19</span> আধুনিক স্টেট ম্যানেজমেন্ট ও আল্ট্রা-রেসপনসিভ ইউজার ইন্টারফেস।</li>
          <li><span class="tech-pill">Tailwind CSS 3.4</span> ফাউন্ডেশনের প্রাতিষ্ঠানিক ব্র্যান্ড কালার (Emerald #064e3b) অনুযায়ী কাস্টম ডিজাইন।</li>
          <li><span class="tech-pill">Lucide React & Framer Motion</span> ফ্লুইড অ্যানিমেশন ও প্রফেশনাল আইকন সিস্টেম।</li>
        </ul>
      </div>

      <div class="card">
        <h3>⚙️ ব্যাকএন্ড ও ডাটাবেস (Backend & DB)</h3>
        <ul>
          <li><span class="tech-pill">Next.js Route Handlers</span> মডুলার RESTful API আর্কিটেকচার (Edge & Node.js runtime)।</li>
          <li><span class="tech-pill">Prisma ORM</span> ডাটাবেস টাইপ-সেফ কোয়েরি ও মাইগ্রেশন কন্ট্রোল।</li>
          <li><span class="tech-pill">PostgreSQL / SQLite</span> রিলেশনাল ডাটাবেস আর্কিটেকচার (ইভেন্ট, আবেদনকারী ও বার্তা টেবিল)।</li>
          <li><span class="tech-pill">Zod Engine</span> কঠোর ইনপুট ভ্যালিডেশন ও স্যানিটাইজেশন লেয়ার।</li>
        </ul>
      </div>
    </div>

    <div class="grid-2">
      <div class="card highlight">
        <h3>🔐 নিরাপত্তা ও অথেনটিকেশন (Security & Sessions)</h3>
        <ul>
          <li><span class="tech-pill">Web Crypto HMAC-SHA256</span> সুরক্ষিত ক্রিপ্টোগ্রাফিক সেশন কুকি (<code style="font-size:10px;">asf_trainee_session</code>)। ব্রাউজারে টেম্পারিং প্রতিরোধক।</li>
          <li><span class="tech-pill">SSL Wireless SMS Gateway</span> মোবাইল নম্বর যাচাইয়ে ডায়নামিক ওটিপি (OTP) ও ম্যাজিক লিংক ডেলিভারি।</li>
          <li><span class="tech-pill">In-Memory Sliding Window Rate Limiter</span> ব্রুট-ফোর্স ও বট স্প্যামিং থেকে সার্ভার রক্ষা।</li>
        </ul>
      </div>

      <div class="card">
        <h3>🛡️ ডিফেন্স-ইন-ডেপথ সিকিউরিটি হেডার্স</h3>
        <ul>
          <li><span class="tech-pill">Content Security Policy (CSP)</span> এক্সটার্নাল স্ক্রিপ্ট ইনজেকশন প্রতিরোধক।</li>
          <li><span class="tech-pill">X-Frame-Options: SAMEORIGIN</span> ক্লিকজ্যাকিং আক্রমণ থেকে সম্পূর্ণ সুরক্ষিত।</li>
          <li><span class="tech-pill">Strict-Transport-Security (HSTS)</span> বাধ্যতামূলক এনক্রিপ্টেড HTTPS কানেকশন।</li>
        </ul>
      </div>
    </div>

    <div class="talking-box blue">
      <h4>🎙️ স্যারের সামনে উপস্থাপনার মূল কথা (Talking Points):</h4>
      <p>
        "স্যার, এই প্রজেক্টের পেছনে আমরা বিশ্বের সর্বাধুনিক ওয়েব প্রযুক্তি <strong>Next.js 15</strong> এবং <strong>React 19</strong> ব্যবহার করেছি। ডাটাবেসের জন্য রয়েছে <strong>Prisma ORM</strong> যা ডাটাবেস কোয়েরিকে শতভাগ নির্ভুল রাখে। নিরাপত্তার স্বার্থে আমরা ব্যাংকিং গ্রেডের <strong>HMAC-SHA256 এনক্রিপ্টেড সেশন</strong> এবং Zod ভ্যালিডেশন ব্যবহার করেছি, যাতে কোনো প্রকার হ্যাকিং বা ক্ষতিকর কোড সার্ভারে প্রবেশ করতে না পারে।"
      </p>
    </div>
  </div>

  <div class="slide-footer">
    <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম</span>
    <span class="team">পেজ ৩ / ১০</span>
  </div>
</div>


<!-- ==================== SLIDE 3: HOMEPAGE & HERO ==================== -->
<div class="slide">
  <div class="top-stripe"></div>
  <div class="watermark">HOME</div>
  
  <div class="slide-header">
    <div class="brand">
      <div class="brand-icon">৩</div>
      <div class="brand-text">
        <h1>পাবলিক হোম পেজ — হিরো ও লাইভ মেট্রিক্স</h1>
        <p>Public Homepage: Hero Banner, Live Stats & Real-time Countdown</p>
      </div>
    </div>
    <div class="badge">ওয়েবসাইট ভিউ</div>
  </div>

  <div class="slide-content">
    <div class="slide-title-box">
      <h2><span class="number">০৩</span> আকর্ষণীয় হোম পেজ ও কেন্দ্রীয় পরিসংখ্যান</h2>
      <p class="subtitle">ভিজিটর ও শুভানুধ্যায়ীদের জন্য প্রাণবন্ত তথ্য, চলমান কার্যক্রম ও আগামী ইভেন্ট নোটিফিকেশন</p>
    </div>

    <div class="img-frame" style="max-height: 145mm;">
      <img src="{img1}" alt="Homepage Hero" style="height: 135mm; object-fit: cover; object-position: top;">
      <div class="img-caption">লাইভ স্ক্রিনশট: হোম পেজ হিরো সেকশন, ব্যানার, কাউন্টার ও টপ নেভিগেশন বার</div>
    </div>

    <div class="grid-2">
      <div class="card highlight">
        <h3>🌟 হিরো সেকশন ও ইভেন্ট কাউন্টডাউন</h3>
        <ul>
          <li><strong>ফ্ল্যাগশিপ ইভেন্ট হাইলাইট:</strong> "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৪)"।</li>
          <li><strong>তারিখ ও স্থান:</strong> ১৫–১৭ ডিসেম্বর ২০২৬, আস-সুন্নাহ কমপ্লেক্স (আবাসিক)।</li>
          <li><strong>লাইভ কাউন্টডাউন টাইমার:</strong> রেজিস্ট্রেশন শেষ হওয়ার বাকি দিন, ঘণ্টা ও মিনিট সরাসরি রিয়েল-টাইমে গণনা।</li>
        </ul>
      </div>

      <div class="card">
        <h3>📊 লাইভ ইমপ্যাক্ট কাউন্টার (Live Statistics)</h3>
        <ul>
          <li><strong>৬০০+</strong> প্রশিক্ষণপ্রাপ্ত ইমাম ও খতিব (৬৪ জেলা বিস্তৃত)।</li>
          <li><strong>২০০+</strong> মাদরাসা মুহতামিম ও শিক্ষক।</li>
          <li><strong>১,০০০+</strong> অন্যান্য অংশগ্রহণকারী ও সক্রিয় ভলান্টিয়ার।</li>
          <li><strong>৪৮০+</strong> সক্রিয় জুমার খুতবা ও সামাজিক সচেতনতা আমলকারী।</li>
        </ul>
      </div>
    </div>

    <div class="talking-box emerald">
      <h4>🎙️ স্যারের সামনে উপস্থাপনার মূল কথা (Talking Points):</h4>
      <p>
        "স্যার, যেকোনো ভিজিটর ওয়েবসাইটে প্রবেশ করলেই ফাউন্ডেশনের মূল কার্যক্রমের বিশালতা দেখতে পাবেন। হিরো সেকশনে আমাদের পরবর্তী বড় কর্মশালার দিন-তারিখ ও লাইভ কাউন্টডাউন প্রদর্শিত হচ্ছে। এছাড়া ৬৪ জেলার ৬০০+ ইমাম-খতিব ও ১০০০+ ভলান্টিয়ারের পরিসংখ্যানটি স্বয়ংক্রিয়ভাবে ফাউন্ডেশনের সামাজিক গ্রহণযোগ্যতা ও সফলতাকে তুলে ধরে।"
      </p>
    </div>
  </div>

  <div class="slide-footer">
    <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম</span>
    <span class="team">পেজ ৪ / ১০</span>
  </div>
</div>


<!-- ==================== SLIDE 4: EVENTS & APPLICATION FORM ==================== -->
<div class="slide">
  <div class="top-stripe"></div>
  <div class="watermark">APPLY</div>
  
  <div class="slide-header">
    <div class="brand">
      <div class="brand-icon">৪</div>
      <div class="brand-text">
        <h1>ইভেন্ট ক্যালেন্ডার ও সরাসরি আবেদন ফর্ম</h1>
        <p>Interactive Calendar, Direct Application & Smart Auto-Fill</p>
      </div>
    </div>
    <div class="badge">স্মার্ট আবেদন</div>
  </div>

  <div class="slide-content">
    <div class="slide-title-box">
      <h2><span class="number">০৪</span> ইভেন্ট শিডিউলিং ও ওটিপি স্মার্ট অটো-ফিল</h2>
      <p class="subtitle">নতুন ও পুরাতন আবেদনকারীদের জন্য দ্রুততম সময়ে আবেদন সম্পন্নের ডিজিটাল ব্যবস্থা</p>
    </div>

    <div class="grid-2">
      <div class="img-frame">
        <img src="{img2}" alt="Events Page" style="height: 65mm; object-fit: cover; object-position: top;">
        <div class="img-caption">ডিসেম্বর ২০২৬ ইভেন্ট ক্যালেন্ডার ও প্রশিক্ষণ তালিকা</div>
      </div>
      <div class="img-frame">
        <img src="{img3}" alt="Application Form" style="height: 65mm; object-fit: cover; object-position: top;">
        <div class="img-caption">স্মার্ট অটো-ফিল ফিচার ও নিরেট বাটন সহ আবেদন ফর্ম</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card highlight">
        <h3>⚡ স্মার্ট অটো-ফিল সুবিধা (Smart Auto-Fill)</h3>
        <p>যেসব ইমাম বা ভলান্টিয়ার পূর্বে কোনো কর্মশালায় আবেদন বা অংশগ্রহণ করেছিলেন, তাদের প্রতিবার পুরো ফর্ম নতুন করে টাইপ করার প্রয়োজন নেই:</p>
        <ul>
          <li>মোবাইল নম্বর প্রদান করলেই ফোনে ওটিপি কোড চলে যায়।</li>
          <li>ওটিপি দেওয়ার সাথে সাথে নাম, পদবি, জেলা ও শিক্ষা তথ্য স্বয়ংক্রিয়ভাবে ফর্মে লোড হয়ে যায়।</li>
        </ul>
      </div>

      <div class="card">
        <h3>🎯 প্রফেশনাল বাটন ও কিউআর পাস জেনারেশন</h3>
        <p>ইউজার ফিডব্যাকের ভিত্তিতে বাটনের অহেতুক মেসেজ অ্যারো বাদ দিয়ে একটি পরিচ্ছন্ন ও প্রফেশনাল ডিজাইন নিশ্চিত করা হয়েছে:</p>
        <ul>
          <li><strong>বাটন টেক্সট:</strong> <code style="font-size:10.5px; color:#065f46;">"আবেদন জমা দিন ও QR পাস তৈরি করুন"</code></li>
          <li>আবেদন জমা হওয়ার সাথে সাথে তাৎক্ষণিক ডিজিটাল কিউআর কোড যুক্ত কনফার্মেশন পাস তৈরি হয়।</li>
        </ul>
      </div>
    </div>

    <div class="talking-box blue">
      <h4>🎙️ স্যারের সামনে উপস্থাপনার মূল কথা (Talking Points):</h4>
      <p>
        "স্যার, আমাদের অনেক ইমাম সাহেবরা বারবার টাইপ করাকে ঝামেলা মনে করেন। তাদের কথা মাথায় রেখে আমরা 'স্মার্ট অটো-ফিল' যুক্ত করেছি। পুরাতন কেউ আবেদন করতে আসলে মোবাইল নম্বরে আসা ওটিপি দিয়ে ভেরিফাই করলেই তার সব তথ্য নিজে থেকেই ফর্মে বসে যায়। আর আবেদন সাবমিট হওয়া মাত্রই তার জন্য স্বয়ংক্রিয় কিউআর পাস জেনারেট হয়ে যায়।"
      </p>
    </div>
  </div>

  <div class="slide-footer">
    <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম</span>
    <span class="team">পেজ ৫ / ১০</span>
  </div>
</div>


<!-- ==================== SLIDE 5: TRAINEE AUTH ==================== -->
<div class="slide">
  <div class="top-stripe"></div>
  <div class="watermark">AUTH</div>
  
  <div class="slide-header">
    <div class="brand">
      <div class="brand-icon">৫</div>
      <div class="brand-text">
        <h1>প্রশিক্ষণার্থী পোর্টাল — পাসওয়ার্ডহীন প্রবেশ</h1>
        <p>Passwordless Portal Authentication: SMS OTP & Smart Magic Link</p>
      </div>
    </div>
    <div class="badge">পাসওয়ার্ডহীন লগইন</div>
  </div>

  <div class="slide-content">
    <div class="slide-title-box">
      <h2><span class="number">০৫</span> সহজ ও অত্যন্ত নিরাপদ লগইন সিস্টেম</h2>
      <p class="subtitle">জটিল পাসওয়ার্ড মনে রাখার ঝামেলামুক্ত ও আধুনিক ক্রিপ্টোগ্রাফিক সুরক্ষা</p>
    </div>

    <div class="img-frame" style="max-height: 100mm;">
      <img src="{img4}" alt="Trainee Auth" style="height: 90mm; object-fit: cover; object-position: top;">
      <div class="img-caption">প্রশিক্ষণার্থী লগইন স্ক্রিন: মোবাইল ওটিপি ও স্মার্ট ম্যাজিক লিংক ট্যাব</div>
    </div>

    <div class="grid-2">
      <div class="card highlight">
        <h3>📲 ডুয়াল লগইন মেথড (Dual Auth Methods)</h3>
        <ul>
          <li><strong>পদ্ধতি ১: তাৎক্ষণিক মোবাইল ওটিপি:</strong> ১১ ডিজিটের মোবাইল নম্বর দিলেই ফোনে ৬ ডিজিটের সিকিউর ওটিপি পাঠানো হয়। ১০ মিনিট মেয়াদ।</li>
          <li><strong>পদ্ধতি ২: স্মার্ট ম্যাজিক লিঙ্ক (Magic Link):</strong> লিংকে ক্লিক করলেই ব্রাউজারে কোনো কোড টাইপ করা ছাড়াই সরাসরি লগইন সম্পন্ন হয়।</li>
          <li><strong>১ নম্বর = ১ প্রোফাইল:</strong> ডুপ্লিকেট অ্যাকাউন্ট হওয়ার কোনো সুযোগ নেই।</li>
        </ul>
      </div>

      <div class="card">
        <h3>🛡️ সাইবার সিকিউরিটি প্রটেকশন</h3>
        <ul>
          <li><strong>ব্রুট-ফোর্স প্রটেকশন:</strong> ৫ মিনিটে সর্বোচ্চ ৫ বার ভুল কোড দিলে অ্যাকাউন্ট সাময়িক লক হয়।</li>
          <li><strong>এসএমএস ফ্লাড প্রিভেনশন:</strong> ১ মিনিটে ১ বারের বেশি ওটিপি রিকোয়েস্ট করা অসম্ভব (IP Rate Limit)।</li>
          <li><strong>এনক্রিপ্টেড সেশন:</strong> লগইনের পর ব্রাউজারে HttpOnly, SameSite=Lax এবং HMAC স্বাক্ষরিত সিকিউর সেশন কুকি তৈরি হয়।</li>
        </ul>
      </div>
    </div>

    <div class="talking-box emerald">
      <h4>🎙️ স্যারের সামনে উপস্থাপনার মূল কথা (Talking Points):</h4>
      <p>
        "স্যার, গ্রামীণ বা প্রত্যন্ত অঞ্চলের ইমাম সাহেবরা অনেক সময় ইংরেজি পাসওয়ার্ড ভুলে যান বা অ্যাকাউন্ট রিকভার করতে পারেন না। তাই আমরা ব্যাংকিং ও আধুনিক ফিনটেকের মতো পাসওয়ার্ডহীন ব্যবস্থা করেছি। তাদের শুধু মোবাইল নম্বর লাগবে। ওটিপি বা ম্যাজিক লিংকে ১-ক্লিকেই তারা নিরাপদে তাদের ব্যক্তিগত পোর্টালে ঢুকতে পারেন।"
      </p>
    </div>
  </div>

  <div class="slide-footer">
    <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম</span>
    <span class="team">পেজ ৬ / ১০</span>
  </div>
</div>


<!-- ==================== SLIDE 6: TRAINEE DASHBOARD ==================== -->
<div class="slide">
  <div class="top-stripe"></div>
  <div class="watermark">PORTAL</div>
  
  <div class="slide-header">
    <div class="brand">
      <div class="brand-icon">৬</div>
      <div class="brand-text">
        <h1>প্রশিক্ষণার্থী ড্যাশবোর্ড ও গ্যামিফিকেশন</h1>
        <p>Authenticated Dashboard: Profile, Points, Zoom Meeting & QR Certificates</p>
      </div>
    </div>
    <div class="badge">ব্যক্তিগত পোর্টাল</div>
  </div>

  <div class="slide-content">
    <div class="slide-title-box">
      <h2><span class="number">০৬</span> সক্রিয় অংশগ্রহণ ও ফলো-আপের ড্যাশবোর্ড</h2>
      <p class="subtitle">প্রশিক্ষণার্থীর রিয়েল প্রোফাইল, পয়েন্ট ট্র্যাকিং, অনলাইন মিটিং ও খুতবা সহায়িকা</p>
    </div>

    <div class="img-frame" style="max-height: 105mm;">
      <img src="{img6}" alt="Trainee Dashboard" style="height: 98mm; object-fit: cover; object-position: top;">
      <div class="img-caption">লাইভ ড্যাশবোর্ড (মাওলানা মুহাম্মদ আসাদুল্লাহ, খতিব ও পেশ ইমাম, ঢাকা | মোট পয়েন্ট: ২২০)</div>
    </div>

    <div class="grid-2">
      <div class="card highlight">
        <h3>🌟 মূল ফিচার ও পয়েন্ট সিস্টেম (Gamification)</h3>
        <ul>
          <li><strong>লাইভ প্রোফাইল ও পয়েন্ট:</strong> কর্মশালায় উপস্থিতি, খুতবা ডাউনলোড ও নিয়মিত আমলের জন্য পয়েন্ট যুক্ত হয় (যেমন মাওলানা আসাদুল্লাহ সাহেবের ২২০ পয়েন্ট)।</li>
          <li><strong>ভার্চুয়াল মিটিং জয়েন:</strong> শায়খ আহমাদুল্লাহর সাথে ত্রৈমাসিক অনলাইন মতবিনিময়ে ১-ক্লিক জুম জয়েন ও অটো-অ্যাটেনডেন্স।</li>
          <li><strong>সাপ্তাহিক খুতবা রিসোর্স:</strong> সামাজিক সচেতনতামূলক খুতবা গাইডলাইন সরাসরি পিডিএফ আকারে ডাউনলোড সুবিধা।</li>
        </ul>
      </div>

      <div class="card">
        <h3>📜 ডিজিটাল সনদপত্র ও কিউআর যাচাই</h3>
        <ul>
          <li><strong>ডিজিটাল সার্টিফিকেট:</strong> সম্পন্নকৃত প্রতিটি কর্মশালার জন্য ইউনিক কোডসহ সার্টিফিকেট (যেমন: <code style="font-size:10px;">ASF-CERT-2026-0899</code>)।</li>
          <li><strong>QR কোড ভেরিফিকেশন:</strong> যে কেউ কিউআর কোড স্ক্যান করে আস-সুন্নাহ ফাউন্ডেশনের ডাটাবেস থেকে সনদপত্রের সত্যতা যাচাই করতে পারবেন।</li>
          <li><strong>স্লাইড ও হ্যান্ডআউট হাব:</strong> প্রতিটি ক্লাসের লেকচার শিট আজীবন সংরক্ষিত থাকে।</li>
        </ul>
      </div>
    </div>

    <div class="talking-box blue">
      <h4>🎙️ স্যারের সামনে উপস্থাপনার মূল কথা (Talking Points):</h4>
      <p>
        "স্যার, প্রশিক্ষণ শেষ হলেই দায়িত্ব শেষ নয়—এই ড্যাশবোর্ডের মাধ্যমে ইমাম সাহেবরা সারাবছর ফাউন্ডেশনের সাথে যুক্ত থাকেন। এখানে শায়খ আহমাদুল্লাহ (হাফি.)-এর সাথে ভার্চুয়াল মিটিংয়ের লিংক থাকে, প্রতি সপ্তাহের জুমার খুতবার বিষয়বস্তু পাওয়া যায় এবং তাদের অর্জিত সার্টিফিকেট কিউআর কোডসহ সংরক্ষিত থাকে যা বিশ্বের যেকোনো প্রান্ত থেকে তাৎক্ষণিক ভেরিফাই করা যায়।"
      </p>
    </div>
  </div>

  <div class="slide-footer">
    <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম</span>
    <span class="team">পেজ ৭ / ১০</span>
  </div>
</div>


<!-- ==================== SLIDE 7: CONTACT & ADMIN PERSISTENCE ==================== -->
<div class="slide">
  <div class="top-stripe"></div>
  <div class="watermark">CONTACT</div>
  
  <div class="slide-header">
    <div class="brand">
      <div class="brand-icon">৭</div>
      <div class="brand-text">
        <h1>যোগাযোগ পেজ ও ডাটাবেস পারসিসটেন্স</h1>
        <p>Public Inquiries, PostgreSQL Database Storage & Admin Inbox</p>
      </div>
    </div>
    <div class="badge">ডাটাবেস ও ইনবক্স</div>
  </div>

  <div class="slide-content">
    <div class="slide-title-box">
      <h2><span class="number">০৭</span> কেন্দ্রীয় যোগাযোগ ও রিয়েল ডাটা স্টোরেজ</h2>
      <p class="subtitle">পাবলিক ফর্মের মেসেজ কীভাবে ডাটাবেসে সেভ হয় এবং অ্যাডমিন তা পর্যালোচনা করে</p>
    </div>

    <div class="grid-2">
      <div class="img-frame">
        <img src="{img5}" alt="Contact Page" style="height: 62mm; object-fit: cover; object-position: top;">
        <div class="img-caption">যোগাযোগ পেজ: কেন্দ্রীয় কার্যালয়ের ঠিকানা ও ইনপুট স্যানিটাইজড ফর্ম</div>
      </div>
      <div class="img-frame">
        <img src="{img7}" alt="Admin Inbox" style="height: 62mm; object-fit: cover; object-position: top;">
        <div class="img-caption">অ্যাডমিন ইনবক্স: ডাটাবেসে সেভ হওয়া মেসেজ পর্যবেক্ষণ ও অ্যাকশন</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card highlight">
        <h3>🏢 কেন্দ্রীয় কার্যালয়ের তথ্য ও সিকিউর ফর্ম</h3>
        <ul>
          <li><strong>অফিস লোকেশন:</strong> প্লট ৬২ ও ৬৪, রোড ৩, ব্লক এ, আফতাবনগর, ঢাকা-১২১২।</li>
          <li><strong>হটলাইন ও ইমেইল:</strong> +8809610-001089 | contact@assunnahfoundation.org</li>
          <li><strong>Zod স্যানিটাইজেশন:</strong> ফর্মের নাম, ১১ ডিজিটের মোবাইল নম্বর এবং জিজ্ঞাসা ইনপুট হওয়ার সময় স্বয়ংক্রিয়ভাবে ক্লিন ও ভ্যালিডেট হয়।</li>
        </ul>
      </div>

      <div class="card">
        <h3>🗄️ PostgreSQL ডাটাবেস টেবিল ও অ্যাডমিন ভিউ</h3>
        <ul>
          <li><strong>ContactMessages টেবিল:</strong> প্রতিটি বার্তা তারিখ, মোবাইল ও 'Unread' স্ট্যাটাস সহ স্থায়ীভাবে ডাটাবেসে সেভ হয়।</li>
          <li><strong>অ্যাডমিন প্যানেল:</strong> অ্যাডমিন সরাসরি মেসেজ পড়তে পারেন, স্ট্যাটাস পরিবর্তন করতে পারেন এবং মোবাইল নম্বরে যোগাযোগ করতে পারেন।</li>
          <li><strong>জিরো ডেটা লস:</strong> মেসেজ কোনো লোকাল ব্রাউজারে আটকে থাকে না, সরাসরি সেন্ট্রাল সার্ভারে সংরক্ষিত হয়।</li>
        </ul>
      </div>
    </div>

    <div class="talking-box emerald">
      <h4>🎙️ স্যারের সামনে উপস্থাপনার মূল কথা (Talking Points):</h4>
      <p>
        "স্যার, যোগাযোগ পেজের ফর্মটি কোনো লোকাল ডামি ফর্ম নয়। যে কেউ নাম, মোবাইল ও বক্তব্য লিখে বার্তা পাঠালে তা সরাসরি আমাদের কেন্দ্রীয় PostgreSQL ডাটাবেসের ContactMessages টেবিলে সেভ হয়ে যায়। একই সাথে অ্যাডমিন প্যানেল থেকে দায়িত্বপ্রাপ্ত কর্মকর্তা তাৎক্ষণিক সেই বার্তা দেখতে পারেন এবং যোগাযোগ করতে পারেন।"
      </p>
    </div>
  </div>

  <div class="slide-footer">
    <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম</span>
    <span class="team">পেজ ৮ / ১০</span>
  </div>
</div>


<!-- ==================== SLIDE 8: SECURITY & SPEED ==================== -->
<div class="slide">
  <div class="top-stripe"></div>
  <div class="watermark">SECURITY</div>
  
  <div class="slide-header">
    <div class="brand">
      <div class="brand-icon">৮</div>
      <div class="brand-text">
        <h1>সাইবার নিরাপত্তা, স্পিড ও পারফরম্যান্স</h1>
        <p>Cyber Security Hardening, Speed Optimization & Anti-Abuse Standards</p>
      </div>
    </div>
    <div class="badge">সিকিউরিটি অডিট</div>
  </div>

  <div class="slide-content">
    <div class="slide-title-box">
      <h2><span class="number">০৮</span> প্রাতিষ্ঠানিক ডেটা প্রটেকশন ও আল্ট্রা-ফাস্ট রেসপন্স</h2>
      <p class="subtitle">OWASP গাইডলাইন অনুযায়ী নির্মিত একাধিক স্তরের নিরাপত্তা বেষ্টনী</p>
    </div>

    <div class="grid-2">
      <div class="card highlight">
        <h3>🛡️ বহুস্তরীয় সাইবার নিরাপত্তা ব্যবস্থা</h3>
        <ul>
          <li><strong>ইন-মেমোরি রেট লিমিটিং:</strong> একই আইপি থেকে প্রতি মিনিটে সর্বোচ্চ ৫টি ওটিপি রিকোয়েস্টের অনুমোদন, যা এসএমএস গেটওয়ে বিলিং ফ্লাডিং রোধ করে।</li>
          <li><strong>SQL ইনজেকশন প্রতিরোধ:</strong> Prisma ORM প্যারামিটারাইজড কোয়েরি ব্যবহারের ফলে ডাটাবেসে কোনো সরাসরি ম্যালিশিয়াস কোড এক্সিকিউট হতে পারে না।</li>
          <li><strong>XSS ও স্ক্রিপ্ট ব্লকিং:</strong> রিঅ্যাক্ট ১৯ এর অন্তর্নির্মিত এস্কেপিং এবং কঠোর Content Security Policy (CSP) দিয়ে ক্রস-সাইট স্ক্রিপ্টিং শতভাগ বন্ধ।</li>
          <li><strong>ক্লিকজ্যাকিং প্রতিরোধ:</strong> <code style="font-size:10px;">X-Frame-Options: SAMEORIGIN</code> হেডার অন্য কোনো সাইটে আমাদের পেজ ফ্রেম করা প্রতিরোধ করে।</li>
        </ul>
      </div>

      <div class="card">
        <h3>⚡ সুপার-ফাস্ট গতি ও মসৃণ ক্লিক এক্সপেরিয়েন্স</h3>
        <ul>
          <li><strong>ইনস্ট্যান্ট ক্লায়েন্ট রাউটিং:</strong> নেভিগেশন বার লিঙ্কগুলোতে Next.js Prefetchিং থাকায় ক্লিক করার সাথে সাথে চোখের পলকে পেজ পরিবর্তন হয় (জিরো ল্যাগ)।</li>
          <li><strong>অপ্টিমাইজড ইমেজ ও আইকন:</strong> SVG ও ভেক্টর আইকন ব্যবহারের কারণে কোনো লেআউট শিফট (CLS) হয় না।</li>
          <li><strong>লাইটওয়েট বান্ডল সাইজ:</strong> কোড স্প্লিটিং ও সার্ভার কম্পোনেন্টের কারণে পেজ লোডিং টাইম গড়ে ১ সেকেন্ডের নিচে।</li>
          <li><strong>মোবাইল অপ্টিমাইজড:</strong> স্মার্টফোন ও ট্যাবলেটে স্মুথ স্ক্রলিং এবং শতভাগ রেসপনসিভ টাচ ইন্টারঅ্যাকশন।</li>
        </ul>
      </div>
    </div>

    <div class="card" style="margin-top: 2px;">
      <h3>🔒 ক্রিপ্টোগ্রাফিক সেশন ভ্যালিডেশন ফ্লো (HMAC SHA-256)</h3>
      <div style="font-size:11px; color:#475569; line-height:1.5; margin-top:4px;">
        ব্যবহারকারী লগইন করার পর সার্ভার একটি ডিজিটাল সিগনেচার তৈরি করে যা ব্রাউজারের কুকিতে সংরক্ষিত থাকে। কেউ যদি কুকির ভেতরে ফোন নম্বর পরিবর্তন করার চেষ্টা করে, তবে ক্রিপ্টোগ্রাফিক সিগনেচার অমিল হওয়ায় সার্ভার তাকে তাৎক্ষণিক রিজেক্ট করে দেয়।
      </div>
    </div>

    <div class="talking-box blue">
      <h4>🎙️ স্যারের সামনে উপস্থাপনার মূল কথা (Talking Points):</h4>
      <p>
        "স্যার, বড় প্রাতিষ্ঠানিক প্ল্যাটফর্মে সবচেয়ে বড় ঝুঁকি থাকে ডেটা হ্যাকিং ও স্প্যামিং। আমরা ব্যাকএন্ডে রেট লিমিটিং যুক্ত করেছি যেন কেউ বট দিয়ে এসএমএস ফ্লাড করতে না পারে। আর আমাদের সিকিউরিটি সেশন সিস্টেম সম্পূর্ণ এনক্রিপ্টেড হওয়ায় একজন ইমামের প্রোফাইল অন্য কেউ কখনো অ্যাক্সেস করতে পারবে না।"
      </p>
    </div>
  </div>

  <div class="slide-footer">
    <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম</span>
    <span class="team">পেজ ৯ / ১০</span>
  </div>
</div>


<!-- ==================== SLIDE 9: DEVELOPER Q&A & SCRIPT ==================== -->
<div class="slide">
  <div class="top-stripe"></div>
  <div class="watermark">Q&A</div>
  
  <div class="slide-header">
    <div class="brand">
      <div class="brand-icon">৯</div>
      <div class="brand-text">
        <h1>স্যারের সামনে উপস্থাপনার স্ক্রিপ্ট ও প্রশ্নোত্তর</h1>
        <p>Presentation Script & Technical Q&A Preparation for Developer</p>
      </div>
    </div>
    <div class="badge">প্রেজেন্টেশন প্রস্তুতি</div>
  </div>

  <div class="slide-content">
    <div class="slide-title-box">
      <h2><span class="number">০৯</span> মৌখিক উপস্থাপনা ও সম্ভাব্য প্রশ্নের নিখুঁত জবাব</h2>
      <p class="subtitle">প্রেজেন্টেশনে স্যার যেসব প্রশ্ন করতে পারেন এবং কীভাবে স্মার্ট ও আত্মবিশ্বাসের সাথে উত্তর দিতে হবে</p>
    </div>

    <div class="card highlight">
      <h3 style="color:#065f46;">🗣️ প্রজেক্ট শুরুর প্রারম্ভিক উপস্থাপনা (Opening Script):</h3>
      <p style="font-size:11.5px; line-height:1.6; color:#1e293b;">
        "আসসালামু আলাইকুম স্যার। আজ আমি আমাদের <strong>'আস-সুন্নাহ ফাউন্ডেশন ইভেন্ট ম্যানেজমেন্ট ও প্রশিক্ষণপ্রাপ্ত ইমাম-ভলান্টিয়ার প্ল্যাটফর্ম'</strong>-এর মেইন ওয়েবসাইট ও প্রশিক্ষণার্থী পোর্টালটি আপনার সামনে উপস্থাপন করছি। এই সিস্টেমটির প্রধান লক্ষ্য হলো ফাউন্ডেশনের চলমান প্রশিক্ষণ কার্যক্রমকে ডিজিটাল রূপ দেওয়া এবং দেশব্যাপী ছড়িয়ে থাকা শত শত ইমাম ও ভলান্টিয়ারের সাথে ফাউন্ডেশনের একটি স্থায়ী, সুরক্ষিত ও স্বয়ংক্রিয় যোগাযোগ ব্যবস্থা তৈরি করা।"
      </p>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3>❓ প্রশ্ন ১: "লগইনে সাধারণ পাসওয়ার্ড না দিয়ে ওটিপি কেন দেওয়া হলো?"</h3>
        <p><strong>উত্তর:</strong> "স্যার, আমাদের সম্মানিত প্রশিক্ষণার্থীদের একটি বড় অংশ বিভিন্ন প্রত্যন্ত অঞ্চলে দ্বীনি খেদমত করেন। তাদের অনেকের জন্যই জটিল ইংরেজি পাসওয়ার্ড মনে রাখা বা ভুলে গেলে রিকভার করা একটি বড় সমস্যা। তাই আমরা ওটিপি ও ম্যাজিক লিংক দিয়েছি—যাতে তারা তাদের পরিচিত মোবাইল নম্বর দিয়েই ১ ক্লিকে তাৎক্ষণিক পোর্টালে ঢুকতে পারেন।"</p>
      </div>

      <div class="card">
        <h3>❓ প্রশ্ন ২: "একই ব্যক্তি বারবার আবেদন করলে ডুপ্লিকেট তথ্য হবে কি না?"</h3>
        <p><strong>উত্তর:</strong> "না স্যার, এখানে আমরা 'স্মার্ট অটো-ফিল' যুক্ত করেছি। পূর্বে আবেদনকারী কারো মোবাইল নম্বর দিলেই সিস্টেম তাকে চিনে ফেলে এবং তার পূর্বের প্রোফাইল ডাটা তুলে নিয়ে আসে। ফলে সার্ভারে কোনো অপ্রয়োজনীয় ডুপ্লিকেট রেকর্ড তৈরি হয় না।"</p>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3>❓ প্রশ্ন ৩: "যোগাযোগ পেজের বার্তাগুলো কি সত্যিই ডাটাবেসে জমা হচ্ছে?"</h3>
        <p><strong>উত্তর:</strong> "জি স্যার, সম্পূর্ণ আসলভাবে জমা হচ্ছে। ইউজার বার্তা পাঠানোর সাথে সাথে তা ইনপুট স্যানিটাইজ হয়ে আমাদের PostgreSQL ডাটাবেসের ContactMessages টেবিলে সেভ হয় এবং অ্যাডমিন প্যানেলে তাৎক্ষণিক আনরিড বার্তা হিসেবে শো করে।"</p>
      </div>

      <div class="card">
        <h3>❓ প্রশ্ন ৪: "ভবিষ্যতে এই প্ল্যাটফর্মের বিস্তার বা রোডম্যাপ কী?"</h3>
        <p><strong>উত্তর:</strong> "স্যার, পরবর্তী ধাপে আমরা স্বয়ংক্রিয় এসএমএস এলার্ট, মোবাইল অ্যাপ ভিউ (PWA) এবং প্রশিক্ষণার্থীদের এলাকাভিত্তিক সমাজসেবা কার্যক্রম ট্র্যাকিং মডিউল যুক্ত করার পরিকল্পনা রেখেছি।"</p>
      </div>
    </div>

    <div class="talking-box emerald">
      <h4>🎯 সমাপনী বার্তা (Closing Statement):</h4>
      <p>
        "স্যার, এই ওয়েবসাইটটি আধুনিক প্রযুক্তি, দৃষ্টিনন্দন ডিজাইন এবং সর্বোচ্চ সাইবার নিরাপত্তার সমন্বয়ে তৈরি করা হয়েছে। আশা করি এটি আস-সুন্নাহ ফাউন্ডেশনের সুনাম বৃদ্ধি ও প্রশাসনিক কাজে ব্যাপক গতি আনবে। আপনার মূল্যবান মতামত ও দিকনির্দেশনা পেলে আমরা অত্যন্ত কৃতজ্ঞ হব।"
      </p>
    </div>
  </div>

  <div class="slide-footer">
    <span>আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও প্রশিক্ষণার্থী প্ল্যাটফর্ম</span>
    <span class="team">পেজ ১০ / ১০</span>
  </div>
</div>

</body>
</html>
"""

with open("presentation.html", "w", encoding="utf-8") as f:
    f.write(html_content)

print("presentation.html written successfully. Generating PDF via Google Chrome...")
cmd = [
    "google-chrome",
    "--headless",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--print-to-pdf=Main_Website_Presentation.pdf",
    "presentation.html"
]

res = subprocess.run(cmd, capture_output=True, text=True)
print("Chrome exit code:", res.returncode)
if res.stdout:
    print("STDOUT:", res.stdout)
if res.stderr:
    print("STDERR:", res.stderr)

if os.path.exists("Main_Website_Presentation.pdf"):
    size = os.path.getsize("Main_Website_Presentation.pdf")
    print(f"SUCCESS: Main_Website_Presentation.pdf created! File size: {size} bytes ({size/1024/1024:.2f} MB)")
else:
    print("ERROR: PDF was not created.")
