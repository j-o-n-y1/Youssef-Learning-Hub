/* Copyright (c) 2026 Almohamady Hub — Founded & Engineered by Youssef Almohamady. All Rights Reserved. */
// ============================================================================
// [AR] المحرك المشترك لمنصة Almohamady Hub + مساعد AI العالمي بمكتبة 16 مهارة
// [EN] Master Shared JS Engine + Global Scoped AI Assistant (16-Skill Library + Slash Commands)
// ============================================================================
(function () {
  const THEME_KEY = 'bis_portal_theme_v1';
  const AI_WORKER_URL = 'https://youssef-ai-proxy.jony-mohamed00000.workers.dev';
  const AI_HIST_KEY = 'bis_portal_ai_history_v1';

  // [AR] مكتبة المهارات الـ 16 المتخصصة (تعمل بضغطة واحدة أو بأمر /)
  // [EN] 16-Skill Specialized AI Library grouped into 4 practical categories
  const AI_SKILLS = [
    {
      cat: 'الفهم والمذاكرة',
      items: [
        { id: 'eli10', cmd: '/eli10', title: 'اشرحلي ببساطة', sub: 'بمثال من الحياة اليومية', prompt: 'اشرح لي أهم فكرة في القسم المفتوح حالياً بأبسط طريقة ممكنة مع مثال واقعي من الحياة اليومية.', sys: 'Act as a patient mentor. Explain clearly with an everyday Egyptian/business example. Avoid jargon; if you use a technical term, define it in English + Arabic.' },
        { id: 'ar', cmd: '/ar', title: 'ترجمة + قاموس', sub: 'مصطلحات إنجليزي ↔ عربي', prompt: 'استخرج أهم 8 مصطلحات إنجليزية في القسم ده مع معناها بالعربي ومثال عملي سريع لكل مصطلح.', sys: 'Produce a clean glossary table: Term (EN) | Meaning (AR) | Real-world usage example.' },
        { id: 'cheatsheet', cmd: '/cheatsheet', title: 'ملخص الزبدة', sub: 'ورقة مراجعة سريعة', prompt: 'اعمل لي Cheat Sheet مختصر جداً في نقاط للجزء المفتوح حالياً جاهز للمراجعة قبل أي تاسك أو إنترفيو.', sys: 'Output a high-density 1-page cheat sheet with rules, formulas, and quick decision thresholds.' },
        { id: 'error', cmd: '/error', title: 'تحليل خطأ / معادلة', sub: 'فكك الكود أو الخطأ', prompt: 'أهلاً! ده الخطأ أو المعادلة اللي واقفة معايا (هكتبها أو أصورها): ', sys: 'Diagnose the exact root cause step-by-step, show the corrected formula/code, and explain how to avoid it next time.', fillOnly: true }
      ]
    },
    {
      cat: 'التدريب والتطبيق العملي',
      items: [
        { id: 'quiz', cmd: '/quiz', title: 'اختبار سريع (5 أسئلة)', sub: 'سيناريوهات سوق عمل', prompt: 'اعمل لي كويز من 5 أسئلة سيناريو عملية في موضوع الصفحة دي (من غير ما تكتب الإجابات دلوقتي؛ استناني أجاوب وتصحح لي).', sys: 'Ask 5 realistic workplace scenario questions (MCQ or short task). Wait for user answers before revealing solutions.' },
        { id: 'lab', cmd: '/lab', title: 'تحدي عملي مصغّر', sub: 'تاسك تنفذه بإيدك', prompt: 'صمم لي مهمة عملية صغيرة (Mini Lab) أخلصها في 20 دقيقة مرتبطة بالقسم ده، مع المطلوب بالظبط والنتيجة المتوقعة.', sys: 'Create a hands-on 20-minute micro-lab with clear inputs, steps, and verifiable expected output.' },
        { id: 'excel', cmd: '/excel', title: 'صانع معادلات Excel/SQL', sub: 'يبني المعادلة ويشرحها', prompt: 'عاوز معادلة Excel أو كويري SQL للمهمة دي: ', sys: 'Write clean, production-grade Excel formula or SQL Server query, then explain each clause line-by-line.', fillOnly: true },
        { id: 'review', cmd: '/review', title: 'صحح حلي', sub: 'تقييم زي Senior', prompt: 'راجع الحل ده واديني ملاحظات صريحة زي Senior في شركة (الصحيح، الغلط، وإزاي أحسّنه): ', sys: 'Act as a strict but helpful Senior reviewer. Highlight what works, specific bugs/gaps, and an improved version.', fillOnly: true }
      ]
    },
    {
      cat: 'سوق العمل والبورتفوليو',
      items: [
        { id: 'cv', cmd: '/cv', title: 'صياغة CV Bullet', sub: 'Action + Tool + Result', prompt: 'اكتب لي 3 جمل CV احترافية بالإنجليزية (Action + Tool + Result) لمشروع مرتبط بالقسم المفتوح حالياً.', sys: 'Write ATS-friendly CV bullet points using strong action verbs, tools, and measurable outcomes (use placeholders only where user must insert real counts).' },
        { id: 'li', cmd: '/li', title: 'بوست LinkedIn', sub: 'جاهز للنشر عن مشروعك', prompt: 'اكتب لي بوست LinkedIn احترافي ومختصر (من غير مبالغة أو كلام كليشيه) أشارك فيه مشروعي في المسار ده.', sys: 'Write a crisp, authentic LinkedIn post showing problem, tool, takeaway, and call for feedback.' },
        { id: 'interview', cmd: '/interview', title: 'محاكاة Interview', sub: '5 أسئلة حقيقية', prompt: 'اعمل معايا محاكاة إنترفيو لوظيفة مبتدئ في المجال ده: اسألني سؤال واحد دلوقتي واستنى إجابتي قبل ما تقيم وتكمل.', sys: 'Conduct a realistic 1-question-at-a-time mock interview. Critique each answer honestly, give a stronger phrasing, then ask the next question.' },
        { id: 'readme', cmd: '/readme', title: 'ملف README لمشروع', sub: 'جاهز لـ GitHub', prompt: 'جهّز لي قالب ملف README.md احترافي لمشروع مرتبط بالمسار ده عشان أرفعه على GitHub.', sys: 'Generate a clean GitHub README.md with Title, Overview, Tools, Data Schema, Key Insights, How to Run, and Screenshots placeholder.' }
      ]
    },
    {
      cat: 'التخطيط والأدوات',
      items: [
        { id: 'plan', cmd: '/plan', title: 'خطة 7 أيام', sub: 'جدول عملي سريع', prompt: 'اعمل لي خطة عملية لـ 7 أيام (ساعة يومياً) عشان أتقن القسم المفتوح حالياً وأطلع منه بتاسك أو مشروع صغير.', sys: 'Output a realistic 7-day plan (Day 1 to Day 7), 1 concrete deliverable per day, max 60 min/day.' },
        { id: 'mistakes', cmd: '/mistakes', title: 'أغلاط المبتدئين', sub: 'فخاخ تتفاداها', prompt: 'إيه أشهر 5 غلطات بيقع فيها المبتدئين في موضوع الصفحة دي وإزاي أتجنب كل واحدة في الشغل؟', sys: 'List 5 real beginner mistakes with a clear "Do this instead" practical rule.' },
        { id: 'tools', cmd: '/tools', title: 'ترشيح أداة مجانية', sub: 'أفضل برنامج لمهمتك', prompt: 'رشّح لي أفضل 3 أدوات مجانية أبدأ بيها في المسار ده، وإمتى أختار كل واحدة؟', sys: 'Compare 3 free real-world tools concisely (Best for, Pros, Limitation, Official site name).' },
        { id: 'email', cmd: '/email', title: 'إيميل تقديم رسمي', sub: 'لتدريب أو شغل', prompt: 'اكتب لي إيميل تقديم قصير واحترافي بالإنجليزي لفرصة Internship أو Junior مرتبطة بالمسار ده.', sys: 'Draft one crisp, ready-to-send outreach/application email with Subject line and zero fluff.' }
      ]
    }
  ];
  const SKILL_BY_CMD = {};
  AI_SKILLS.forEach(c => c.items.forEach(it => { SKILL_BY_CMD[it.cmd] = it; }));

  // [AR] أدوات التخزين الآمن وتنسيق النصوص | [EN] Safe storage & HTML escaping helpers
  function safeGet(k, fb) { try { return localStorage.getItem(k) ?? fb; } catch (_) { return fb; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function formatAiText(txt) {
    let out = escHtml(txt);
    out = out.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    out = out.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    out = out.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    return out.replace(/\n/g, '<br/>');
  }

  // [AR] واجهة موحّدة لمسح التقدم ومزامنة الوضع الليلي وقائمة المهارات | [EN] Public shared helpers
  window.PortalShared = {
    themeKey: THEME_KEY,
    aiWorkerUrl: AI_WORKER_URL,
    skills: AI_SKILLS,
    applyTheme(t) { document.documentElement.classList.toggle('dark', t === 'dark'); },
    toggleTheme() {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      safeSet(THEME_KEY, next);
      this.applyTheme(next);
      return next;
    },
    resetCourseProgress(storageKey) {
      try { localStorage.removeItem(storageKey); } catch (_) {}
      document.querySelectorAll('.done, .is-done, .checked').forEach(el => el.classList.remove('done', 'is-done', 'checked'));
      document.querySelectorAll('.sb-check, .nav-check, .check-dot, .db-sb-chk').forEach(el => { el.textContent = ''; });
      document.querySelectorAll('#progressPct, #progPct, #sbProgPct, #mobilePct, #mobileProgressBadge').forEach(el => { el.textContent = '0%'; });
      document.querySelectorAll('#progressFill, #progFill, #sbProgFill').forEach(el => { el.style.width = '0%'; });
    },
    getPageContext(activeSkillSys) {
      const title = document.title || 'Almohamady Hub';
      const activeTab = document.querySelector('.tab-btn.active, .ylh-tab-btn.active');
      const tabName = activeTab ? activeTab.textContent.trim() : '';
      return [
        `Platform: Almohamady Hub (Practical Career Tracks — English-first with Arabic support).`,
        `Current Page: ${title}`,
        tabName ? `Active Section: ${tabName}` : '',
        activeSkillSys ? `Active Skill Mode: ${activeSkillSys}` : '',
        `Rules: Stay focused strictly on learning, career tracks, Excel, SQL, accounting, programming, CV, LinkedIn, interviews, and practical projects. Be concise, honest, and practical. If the user asks to generate a raster image, explain politely that live image generation requires a paid API endpoint not yet enabled on the free tier, and offer an SVG/diagram or step-by-step guide instead.`
      ].filter(Boolean).join('\n');
    }
  };

  window.PortalShared.applyTheme(safeGet(THEME_KEY, 'dark'));

  // [AR] حقن زر المساعد الذكي العائم + مكتبة الـ 16 مهارة تلقائياً في كل صفحة | [EN] Auto-mount global AI widget
  function mountGlobalAI() {
    if (document.getElementById('aiModal') || document.querySelector('.ai-fab')) {
      ['ylhAiFab', 'ylhAiDrawer', 'ylhAiBackdrop'].forEach(id => { const el = document.getElementById(id); if (el) el.remove(); });
      return;
    }
    if (document.getElementById('ylhAiDrawer')) return;

    let history = [];
    try { history = JSON.parse(safeGet(AI_HIST_KEY, '[]')) || []; } catch (_) { history = []; }
    if (!Array.isArray(history)) history = [];
    let pendingImg = null;
    let activeSkillSys = '';

    let fab = document.getElementById('ylhAiFab');
    let fabExisted = !!fab;
    if (!fab) {
      fab = document.createElement('button');
      fab.type = 'button';
      fab.id = 'ylhAiFab';
      fab.className = 'ylh-ai-fab';
    }
    fab.setAttribute('aria-label', 'Open AI Assistant');
    /* [AR] أيقونة المساعد الذكي الموحدة SVG | [EN] Unified SVG AI Assistant button icon */
    fab.innerHTML = '<svg class="ylh-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg><span>مساعد AI</span>';

    const skillsHtml = AI_SKILLS.map(cat => `
      <div class="ylh-skill-cat">${cat.cat}</div>
      <div class="ylh-skill-grid">
        ${cat.items.map(it => `
          <button type="button" class="ylh-skill-card" data-skill-id="${it.id}">
            ${it.title}
            <small>${it.sub} · ${it.cmd}</small>
          </button>
        `).join('')}
      </div>
    `).join('');

    const drawer = document.createElement('aside');
    drawer.id = 'ylhAiDrawer';
    drawer.className = 'ylh-ai-drawer';
    drawer.setAttribute('aria-label', 'Almohamady Hub AI Assistant');
    drawer.innerHTML = `
      <div class="ylh-ai-head">
        <div>
          <strong><svg class="ylh-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg> مساعد المنصة الذكي</strong>
          <small>16 مهارة جاهزة · نص + تحليل صور + /أوامر</small>
        </div>
        <div class="ylh-ai-head-actions">
          <button type="button" class="ylh-ai-skills-btn" id="ylhAiSitesToggle" title="مواقع مفيدة للمذاكرة والشغل"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> مواقع</button>
          <button type="button" class="ylh-ai-skills-btn" id="ylhAiSkillsToggle"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg> مهارات (16)</button>
          <button type="button" class="ylh-ai-icon-btn" id="ylhAiClear" title="مسح المحادثة" aria-label="مسح المحادثة"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg></button>
          <button type="button" class="ylh-ai-icon-btn" id="ylhAiClose" title="إغلاق" aria-label="إغلاق"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
        </div>
      </div>
      <div class="ylh-ai-skills-panel" id="ylhAiSkillsPanel">${skillsHtml}</div>
      <div id="ylhAiSitesPanel" style="display:none;max-height:260px;overflow-y:auto;padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.1);background:rgba(17,19,24,.96);"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong style="font-size:12.5px;">مواقع مفيدة للمذاكرة والتعلم والشغل</strong><a href="resources.html" style="font-size:11px;color:#ef233c;font-weight:700;text-decoration:none;">كل المصادر ↗</a></div><div style="margin-bottom:9px;"><div style="font-size:11px;font-weight:800;color:#ef233c;margin-bottom:5px;">مذاكرة وكورسات · Study</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;"><a href="https://scholar.google.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Google Scholar</b><small style="opacity:.72;">أبحاث ومصادر علمية</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://www.khanacademy.org/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Khan Academy</b><small style="opacity:.72;">رياضة وإحصاء واقتصاد مجاناً</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://www.coursera.org/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Coursera Audit</b><small style="opacity:.72;">كورسات جامعات عالمية</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://www.freecodecamp.org/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">freeCodeCamp</b><small style="opacity:.72;">تدريب برمجة وشهادات مجانية</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a></div></div><div style="margin-bottom:9px;"><div style="font-size:11px;font-weight:800;color:#ef233c;margin-bottom:5px;">تدريب عملي وكود · Practice</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;"><a href="https://sqlbolt.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">SQLBolt</b><small style="opacity:.72;">تطبيق SQL مباشرة في المتصفح</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://leetcode.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">LeetCode</b><small style="opacity:.72;">مسائل مقابلات وخوارزميات</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://developer.mozilla.org/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">MDN Web Docs</b><small style="opacity:.72;">المرجع الرسمي للويب</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://www.kaggle.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Kaggle</b><small style="opacity:.72;">Datasets ومشاريع داتا وAI</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a></div></div><div style="margin-bottom:9px;"><div style="font-size:11px;font-weight:800;color:#ef233c;margin-bottom:5px;">شغل وفريلانس · Jobs & Work</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;"><a href="https://www.linkedin.com/jobs/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">LinkedIn Jobs</b><small style="opacity:.72;">وظائف وتدريبات يومية</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://wuzzuf.net/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Wuzzuf</b><small style="opacity:.72;">وظائف مصر والشركات المحلية</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://www.upwork.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Upwork</b><small style="opacity:.72;">فريلانس عالمي</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://mostaql.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Mostaql · مستقل</b><small style="opacity:.72;">فريلانس عربي</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a></div></div><div style="margin-bottom:9px;"><div style="font-size:11px;font-weight:800;color:#ef233c;margin-bottom:5px;">تصميم وتوثيق · Design & Docs</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;"><a href="https://www.figma.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Figma</b><small style="opacity:.72;">تصميم واجهات UI/UX</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://www.canva.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Canva</b><small style="opacity:.72;">بوستات وعروض سريعة</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://excalidraw.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">Excalidraw</b><small style="opacity:.72;">رسم مخططات وأفكار</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a><a href="https://tinypng.com/" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:inherit;text-decoration:none;font-size:12px;"><span><b style="display:block;">TinyPNG</b><small style="opacity:.72;">ضغط صور قبل رفعها</small></span><span style="color:#ef233c;font-weight:800;">↗</span></a></div></div></div>
      <div class="ylh-ai-chips" id="ylhAiChips">
        <button type="button" class="ylh-ai-chip" data-cmd="/eli10"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></svg> اشرحلي</button>
        <button type="button" class="ylh-ai-chip" data-cmd="/quiz"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> كويز</button>
        <button type="button" class="ylh-ai-chip" data-cmd="/cv"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg> CV</button>
        <button type="button" class="ylh-ai-chip" data-cmd="/li"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg> LinkedIn</button>
        <button type="button" class="ylh-ai-chip" data-cmd="/plan"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg> خطة 7 أيام</button>
      </div>
      <div class="ylh-ai-msgs" id="ylhAiMsgs"></div>
      <div class="ylh-ai-preview" id="ylhAiPreview">
        <img id="ylhAiPreviewImg" alt="preview" src="" />
        <span id="ylhAiPreviewName" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></span>
        <button type="button" class="ylh-ai-icon-btn" id="ylhAiRemoveImg" title="إزالة الصورة" aria-label="إزالة الصورة"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <form class="ylh-ai-form" id="ylhAiForm">
        <input type="file" id="ylhAiFile" accept="image/*" capture="environment" style="display:none;" />
        <button type="button" class="ylh-ai-icon-btn" id="ylhAiAttach" title="صوّر أو ارفع صورة" aria-label="صوّر أو ارفع صورة"><svg class="ylh-ico ylh-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg></button>
        <input type="text" class="ylh-ai-input" id="ylhAiInput" placeholder="اكتب سؤالك أو /quiz أو /cv..." autocomplete="off" />
        <button type="submit" class="ylh-ai-send" id="ylhAiSend">إرسال</button>
      </form>
    `;

    if (!fabExisted) document.body.appendChild(fab);
    document.body.appendChild(drawer);

    const msgsEl = drawer.querySelector('#ylhAiMsgs');
    const formEl = drawer.querySelector('#ylhAiForm');
    const inpEl = drawer.querySelector('#ylhAiInput');
    const sendBtn = drawer.querySelector('#ylhAiSend');
    const fileEl = drawer.querySelector('#ylhAiFile');
    const previewEl = drawer.querySelector('#ylhAiPreview');
    const previewImg = drawer.querySelector('#ylhAiPreviewImg');
    const previewName = drawer.querySelector('#ylhAiPreviewName');
    const skillsToggle = drawer.querySelector('#ylhAiSkillsToggle');
    const skillsPanel = drawer.querySelector('#ylhAiSkillsPanel');
    const sitesToggle = drawer.querySelector('#ylhAiSitesToggle');
    const sitesPanel = drawer.querySelector('#ylhAiSitesPanel');
    if (sitesToggle && sitesPanel) {
      sitesToggle.addEventListener('click', () => {
        const open = sitesPanel.style.display === 'block';
        sitesPanel.style.display = open ? 'none' : 'block';
        if (!open && skillsPanel) skillsPanel.classList.remove('open');
      });
    }

    function saveHist() { safeSet(AI_HIST_KEY, JSON.stringify(history.slice(-40))); }
    function appendMsg(role, text, imgUrl) {
      const div = document.createElement('div');
      div.className = 'ylh-ai-msg ' + (role === 'user' ? 'user' : 'bot');
      let html = '';
      if (imgUrl) html += `<img class="ylh-ai-thumb" src="${imgUrl}" alt="attached" />`;
      html += formatAiText(text);
      div.innerHTML = html;
      msgsEl.appendChild(div);
      msgsEl.scrollTop = msgsEl.scrollHeight;
      return div;
    }

    function renderAll() {
      msgsEl.innerHTML = '';
      if (!history.length) {
        appendMsg('bot', 'أهلاً بيك! أنا مساعد Almohamady Hub وعندي **16 مهارة جاهزة** (دوس **مهارات** فوق أو اكتب أمر زي `/quiz`، `/cv`، `/plan`، `/ar`) وكمان تقدر تصوّر أي مسألة أو شاشة وتبعتها 📷');
        return;
      }
      history.slice(-20).forEach(m => appendMsg(m.role, m.text));
    }
    renderAll();

    fab.addEventListener('click', () => {
      drawer.classList.toggle('open');
      if (drawer.classList.contains('open')) inpEl.focus();
    });
    drawer.querySelector('#ylhAiClose').addEventListener('click', () => drawer.classList.remove('open'));
    drawer.querySelector('#ylhAiClear').addEventListener('click', () => {
      history = []; activeSkillSys = ''; saveHist(); renderAll();
    });
    skillsToggle.addEventListener('click', () => {
      const open = skillsPanel.classList.toggle('open');
      skillsToggle.classList.toggle('open', open);
    });

    function runSkill(skill) {
      if (!skill) return;
      activeSkillSys = skill.sys || '';
      skillsPanel.classList.remove('open');
      skillsToggle.classList.remove('open');
      if (skill.fillOnly) {
        inpEl.value = skill.prompt;
        inpEl.focus();
      } else {
        sendQuery(skill.prompt, skill.sys);
      }
    }

    drawer.querySelectorAll('.ylh-skill-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.skillId;
        let found = null;
        AI_SKILLS.forEach(c => c.items.forEach(it => { if (it.id === id) found = it; }));
        runSkill(found);
      });
    });

    drawer.querySelector('#ylhAiAttach').addEventListener('click', () => fileEl.click());
    drawer.querySelector('#ylhAiRemoveImg').addEventListener('click', () => {
      pendingImg = null; fileEl.value = ''; previewEl.classList.remove('show');
    });
    fileEl.addEventListener('change', () => {
      const file = fileEl.files && fileEl.files[0];
      if (!file) return;
      if (file.size > 4 * 1024 * 1024) {
        appendMsg('bot', 'الصورة أكبر من 4MB — صغّرها أو خُد لقطة شاشة وجرّب تاني.');
        fileEl.value = ''; return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
        pendingImg = { mimeType: file.type || 'image/jpeg', data: base64, dataUrl, name: file.name };
        previewImg.src = dataUrl;
        previewName.textContent = file.name;
        previewEl.classList.add('show');
      };
      reader.readAsDataURL(file);
    });

    async function sendQuery(text, overrideSys) {
      let q = (text || '').trim();
      let skillSys = overrideSys || activeSkillSys;
      // [AR] دعم أوامر السلاش السريعة مثل /quiz و /cv | [EN] Slash command router
      const firstWord = q.split(/\s+/)[0].toLowerCase();
      if (SKILL_BY_CMD[firstWord]) {
        const sk = SKILL_BY_CMD[firstWord];
        skillSys = sk.sys;
        const rest = q.slice(firstWord.length).trim();
        q = rest ? `${sk.prompt} ${rest}` : sk.prompt;
      }
      if (!q && !pendingImg) return;
      const sentImg = pendingImg;
      pendingImg = null; fileEl.value = ''; previewEl.classList.remove('show');

      const displayQ = q || 'حلّل الصورة دي واشرحلي اللي فيها ببساطة.';
      const prevHist = history.slice(-8);
      appendMsg('user', displayQ, sentImg ? sentImg.dataUrl : null);
      history.push({ role: 'user', text: displayQ });
      saveHist();
      inpEl.value = '';
      sendBtn.disabled = true;

      const waitEl = appendMsg('bot', 'جاري التفكير...');
      try {
        const payload = {
          message: displayQ,
          context: window.PortalShared.getPageContext(skillSys),
          history: prevHist
        };
        if (sentImg) payload.image = { mimeType: sentImg.mimeType, data: sentImg.data };

        const res = await fetch(AI_WORKER_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.reply) throw new Error(data.error || 'Proxy error');
        waitEl.remove();
        appendMsg('bot', data.reply);
        history.push({ role: 'assistant', text: data.reply });
        saveHist();
      } catch (err) {
        waitEl.remove();
        const reason = (err && err.message) ? `\n[السبب: ${err.message}]` : '';
        appendMsg('bot', 'معرفتش أتصل بالمساعد دلوقتي — تأكد إن النت شغال وإن Cloudflare Worker مفعّل.' + reason);
      } finally {
        activeSkillSys = '';
        sendBtn.disabled = false;
      }
    }

    drawer.querySelectorAll('.ylh-ai-chip').forEach(ch => {
      ch.addEventListener('click', () => runSkill(SKILL_BY_CMD[ch.dataset.cmd]));
    });
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      sendQuery(inpEl.value);
    });

    // [AR] مزامنة فورية للشات والثيم بين التابات | [EN] Instant cross-tab sync for AI chat & theme
    window.addEventListener('storage', (e) => {
      if (e.key === THEME_KEY) {
        window.PortalShared.applyTheme(e.newValue || 'dark');
      }
      if (e.key === AI_HIST_KEY) {
        try {
          history = JSON.parse(e.newValue || '[]') || [];
        } catch (_) {
          history = [];
        }
        renderAll();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountGlobalAI);
  } else {
    mountGlobalAI();
  }
})();

/* [AR] حقن أيقونة التاب (Favicon) تلقائياً في أي صفحة تستخدم shared.js | [EN] Auto-inject persistent brand favicon on every page */
(function ensureBrandFavicon() {
  if (!document.querySelector('link[rel="icon"]')) {
    const lnk = document.createElement('link');
    lnk.rel = 'icon';
    lnk.type = 'image/png';
    lnk.href = 'icon-512.png';
    document.head.appendChild(lnk);
  }
  if (!document.querySelector('link[rel="apple-touch-icon"]')) {
    const apl = document.createElement('link');
    apl.rel = 'apple-touch-icon';
    apl.href = 'icon-512.png';
    document.head.appendChild(apl);
  }
})();

/* [AR] زر تبديل اللغة المدور التفاعلي (عربي / EN) موحّد عبر كل الصفحات | [EN] Unified rounded AR/EN language pill switcher */
(function mountGlobalLangSwitch() {
  const LANG_KEY = 'ylh_ui_lang';

  function getSavedLang() {
    try {
      const v = localStorage.getItem(LANG_KEY);
      return (v === 'ar' || v === 'en') ? v : 'ar';
    } catch (_) { return 'ar'; }
  }

  function applyGlobalLang(lang, userClicked) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    // Update active state on the rounded pill
    document.querySelectorAll('.ylh-lang-opt').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-ylh-lang') === lang);
      btn.setAttribute('aria-pressed', btn.getAttribute('data-ylh-lang') === lang ? 'true' : 'false');
    });

    // Update unified floating AI button label cleanly
    const fabSpan = document.querySelector('#ylhAiFab span');
    if (fabSpan) fabSpan.textContent = (lang === 'en') ? 'AI Assistant' : 'مساعد AI';

    // Update unified Home pill text cleanly if present
    const homeSpan = document.querySelector('.tb-home span');
    if (homeSpan) homeSpan.textContent = (lang === 'en') ? 'Home' : 'الرئيسية';

    // Dispatch event so any page script can react immediately
    window.dispatchEvent(new CustomEvent('ylh:langchange', { detail: { lang, userClicked: !!userClicked } }));
  }

  function mount() {
    if (document.getElementById('ylhLangSwitch') || document.getElementById('indexLangLabel')) return;

    // Hide duplicate plain text #langBtn if a page already had one
    const oldBtn = document.getElementById('langBtn');
    if (oldBtn) oldBtn.style.display = 'none';

    const pill = document.createElement('div');
    pill.id = 'ylhLangSwitch';
    pill.className = 'ylh-lang-switch';
    pill.setAttribute('role', 'group');
    pill.setAttribute('aria-label', 'Language switcher');
    pill.innerHTML =
      '<button type="button" class="ylh-lang-opt" data-ylh-lang="ar">عربي</button>' +
      '<button type="button" class="ylh-lang-opt" data-ylh-lang="en">EN</button>';

    pill.querySelectorAll('.ylh-lang-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        applyGlobalLang(btn.getAttribute('data-ylh-lang'), true);
      });
    });

    // Place naturally inside the sticky top header actions bar if available
    const host =
      document.querySelector('.tb-right') ||
      document.querySelector('.topbar-actions') ||
      document.querySelector('.header-actions') ||
      document.querySelector('header .actions');

    if (host) {
      host.appendChild(pill);
    } else {
      pill.classList.add('ylh-lang-float');
      document.body.appendChild(pill);
    }

    // Auto-sync saved language across ALL pages immediately (especially when EN is chosen!)
    const cur = getSavedLang();
    pill.querySelectorAll('.ylh-lang-opt').forEach(btn => {
      const isAct = btn.getAttribute('data-ylh-lang') === cur;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    if (cur === 'en') {
      applyGlobalLang('en', false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();

/* =====================================================================
   [AR] محرك المزامنة العالمية المباشر مع لوحة الأدمن (يعمل في كل صفحات الموقع)
   [EN] Global Live Admin Sync Engine — runs on every page automatically
   ===================================================================== */
(function initGlobalAdminLiveSync() {
  if (/admin\.html$/i.test(window.location.pathname)) return;
  const API = 'https://youssefhub.tryasp.net/api/public/portal-state';
  const DISMISS_KEY = 'ylh_dismissed_anns_v1';
  const STATE_CACHE_KEY = 'ylh_portal_state_cache_v1';
  const SEASON_KEY = 'ylh_seasonal_mode_v1';

  /* [AR] نظام أوضاع المناسبات والمواسم الموحّد (Remote Config) — 14 مناسبة بأيقونات SVG نظيفة | [EN] Unified Occasions & Seasonal Modes */
  const YLH_SEASONS = {
    ramadan: {
      ar: 'رمضان كريم — نظّم وقت مذاكرتك بهدوء وثبات',
      en: 'Ramadan Mubarak — Stay calm, focused & consistent',
      accent: '#f59e0b', bg: 'rgba(245,158,11,0.13)', border: 'rgba(245,158,11,0.45)',
      icon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    },
    eid_fitr: {
      ar: 'عيد الفطر المبارك — كل عام وأنتم بخير وسعادة',
      en: 'Eid Al-Fitr Mubarak — Wishing you joy & success',
      accent: '#10b981', bg: 'rgba(16,185,129,0.13)', border: 'rgba(16,185,129,0.45)',
      icon: '<path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1L12 3z"/>'
    },
    eid_adha: {
      ar: 'عيد الأضحى المبارك — أعاده الله عليكم بالخير واليمن',
      en: 'Eid Al-Adha Mubarak — Warm wishes to you & your family',
      accent: '#d97706', bg: 'rgba(217,119,6,0.14)', border: 'rgba(217,119,6,0.48)',
      icon: '<path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8 5.8 21.3l2.4-7.4L2 9.4h7.6L12 2z"/>'
    },
    mawlid: {
      ar: 'المولد النبوي الشريف — كل عام والأمة بخير',
      en: 'Mawlid Al-Nabi — Blessed occasion to all',
      accent: '#14b8a6', bg: 'rgba(20,184,166,0.13)', border: 'rgba(20,184,166,0.45)',
      icon: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/>'
    },
    hijri_new_year: {
      ar: 'عام هجري سعيد — بداية جديدة مليئة بالتوفيق والإنجاز',
      en: 'Happy Hijri New Year — Wishing you a blessed year ahead',
      accent: '#818cf8', bg: 'rgba(129,140,248,0.14)', border: 'rgba(129,140,248,0.45)',
      icon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    },
    new_year: {
      ar: 'عام ميلادي جديد سعيد — خطوة جديدة نحو أهدافك',
      en: 'Happy New Year — Here is to new goals & breakthroughs',
      accent: '#eab308', bg: 'rgba(234,179,8,0.13)', border: 'rgba(234,179,8,0.48)',
      icon: '<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>'
    },
    national_day: {
      ar: 'يوم الفخر والمناسبات الوطنية — تحية لكل طموح يصنع المستقبل',
      en: 'National Pride Day — Celebrating strength & ambition',
      accent: '#ef233c', bg: 'rgba(239,35,60,0.15)', border: 'rgba(239,35,60,0.52)',
      icon: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>'
    },
    sham_el_nessim: {
      ar: 'ربيع سعيد — طاقة متجددة وبداية فصل جديد',
      en: 'Happy Spring Season — Fresh energy & bright days ahead',
      accent: '#22c55e', bg: 'rgba(34,197,94,0.13)', border: 'rgba(34,197,94,0.44)',
      icon: '<path d="M12 22V12"/><path d="M12 12C12 7 7 4 3 4c0 5 3 8 9 8z"/><path d="M12 12c0-5 5-8 9-8 0 5-3 8-9 8z"/>'
    },
    new_semester: {
      ar: 'أهلاً ببداية الترم الجديد — خطتك جاهزة من اليوم الأول',
      en: 'New Semester Live — Start strong from day one',
      accent: '#38bdf8', bg: 'rgba(56,189,248,0.13)', border: 'rgba(56,189,248,0.45)',
      icon: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'
    },
    exams: {
      ar: 'موسم الامتحانات شغال — ركّز وابدأ بخطة مراجعة يومية',
      en: 'Exams Season — Stay sharp with a daily review plan',
      accent: '#ef233c', bg: 'rgba(239,35,60,0.16)', border: 'rgba(239,35,60,0.52)',
      icon: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'
    },
    summer_break: {
      ar: 'إجازة الصيف — وقت مثالي لتطوير مهاراتك وبناء الـ CV',
      en: 'Summer Break — Perfect time to upskill & build projects',
      accent: '#f97316', bg: 'rgba(249,115,22,0.13)', border: 'rgba(249,115,22,0.45)',
      icon: '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
    },
    update: {
      ar: 'تحديث جديد متاح على Almohamady Hub — استكشف الإضافات الآن',
      en: 'New Update Live on Almohamady Hub — Explore what is new',
      accent: '#ef233c', bg: 'rgba(239,35,60,0.14)', border: 'rgba(239,35,60,0.48)',
      icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'
    },
    maintenance: {
      ar: 'تنبيه: يجري تحديث وصيانة سريعة — قد تتأخر بعض البيانات لحظياً',
      en: 'Notice: Quick maintenance in progress — some data may pause',
      accent: '#f59e0b', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.50)',
      icon: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
    }
  };
  window.YLH_SEASONS = YLH_SEASONS;

  const YLH_SEASON_ART = {
    ramadan: (c) => `
      <svg class="sa-tl" viewBox="0 0 180 180" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round">
        <path d="M98 22a52 52 0 1 0 38 86A42 42 0 0 1 98 22z" fill="${c}" fill-opacity="0.06"/>
        <path d="M138 30l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${c}" fill-opacity="0.35"/>
        <path d="M40 58l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
        <path d="M36 0v32M22 44h28l-4 28H26z" stroke-opacity="0.55"/>
      </svg>
      <svg class="sa-bl" viewBox="0 0 120 120" fill="none" stroke="${c}" stroke-width="1.5">
        <path d="M60 10v16M44 36h32l6 28-22 30-22-30z" fill="${c}" fill-opacity="0.06"/>
        <circle cx="60" cy="60" r="8" fill="${c}" fill-opacity="0.22"/>
      </svg>`,
    eid_fitr: (c) => `
      <svg class="sa-tr" viewBox="0 0 100 100" fill="none" stroke="#eab308" stroke-width="1.6">
        <circle cx="50" cy="50" r="28" fill="${c}" fill-opacity="0.14"/>
        <path d="M50 28l6 15 16 2-12 11 3 16-13-8-13 8 3-16-12-11 16-2z" fill="#eab308" fill-opacity="0.25"/>
      </svg>
      <svg class="sa-bl" viewBox="0 0 140 120" fill="none" stroke="#eab308" stroke-width="1.8">
        <path d="M70 102C42 82 22 64 22 42a22 22 0 0 1 42-8 6 6 0 0 0 12 0 22 22 0 0 1 42 8c0 22-20 40-48 60z" fill="#eab308" fill-opacity="0.07"/>
      </svg>`,
    eid_adha: (c) => `
      <svg class="sa-tr" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="1.6">
        <path d="M50 14l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3z" fill="${c}" fill-opacity="0.12"/>
        <circle cx="50" cy="48" r="14" stroke="#f59e0b"/>
      </svg>
      <svg class="sa-bl" viewBox="0 0 120 120" fill="none" stroke="${c}" stroke-width="1.5">
        <path d="M24 88h72M36 88V54a24 24 0 0 1 48 0v34" fill="${c}" fill-opacity="0.07"/>
        <path d="M60 16v14M52 24h16"/>
      </svg>`,
    mawlid: (c) => `
      <svg class="sa-tr" viewBox="0 0 100 120" fill="none" stroke="${c}" stroke-width="1.6">
        <path d="M50 0v20M34 32h32l8 26-24 28-24-28z" fill="${c}" fill-opacity="0.12"/>
        <circle cx="50" cy="54" r="9" fill="#f8fafc" fill-opacity="0.22"/>
      </svg>
      <svg class="sa-bl" viewBox="0 0 120 120" fill="none" stroke="${c}" stroke-width="1.5">
        <path d="M62 20a38 38 0 1 0 32 62A30 30 0 0 1 62 20z" fill="${c}" fill-opacity="0.08"/>
      </svg>`,
    hijri_new_year: (c) => `
      <svg class="sa-tl" viewBox="0 0 160 160" fill="none" stroke="#eab308" stroke-width="1.6">
        <path d="M74 22a42 42 0 1 0 36 68A34 34 0 0 1 74 22z" fill="#eab308" fill-opacity="0.1"/>
        <path d="M122 40l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="${c}" fill-opacity="0.5"/>
      </svg>
      <svg class="sa-bl" viewBox="0 0 140 120" fill="none" stroke="#eab308" stroke-width="1.5">
        <path d="M22 92h96M38 92V66a22 22 0 0 1 44 0v26M92 92V48h12v44" fill="${c}" fill-opacity="0.08"/>
      </svg>`,
    new_year: (c) => `
      <svg class="sa-tl" viewBox="0 0 160 160" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round">
        <path d="M80 18v26M80 116v26M18 80h26M116 80h26M36 36l18 18M106 106l18 18M124 36l-18 18M54 106l-18 18"/>
        <circle cx="80" cy="80" r="10" fill="${c}" fill-opacity="0.18"/>
      </svg>
      <svg class="sa-tr" viewBox="0 0 100 80" fill="none">
        <rect x="8" y="18" width="84" height="40" rx="12" fill="${c}" fill-opacity="0.14" stroke="${c}" stroke-width="1.5"/>
        <text x="50" y="45" text-anchor="middle" fill="${c}" font-family="Inter,sans-serif" font-size="22" font-weight="900">2027</text>
      </svg>`,
    national_day: (c) => `
      <svg class="sa-tr" viewBox="0 0 100 100" fill="none" stroke="#eab308" stroke-width="1.7">
        <rect x="20" y="16" width="60" height="16" fill="#ef233c" fill-opacity="0.35"/>
        <rect x="20" y="32" width="60" height="16" fill="#f8fafc" fill-opacity="0.18"/>
        <rect x="20" y="48" width="60" height="16" fill="#000000" fill-opacity="0.45"/>
        <circle cx="50" cy="40" r="5" fill="#eab308"/>
      </svg>
      <svg class="sa-bl" viewBox="0 0 140 120" fill="none" stroke="${c}" stroke-width="1.8">
        <path d="M18 92c28-24 56-48 104-60M28 104c28-20 52-40 94-50" stroke-opacity="0.5"/>
      </svg>`,
    sham_el_nessim: (c) => `
      <svg class="sa-tr" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="1.7">
        <path d="M50 14c18 0 30 28 30 44a30 30 0 0 1-60 0c0-16 12-44 30-44z" fill="${c}" fill-opacity="0.14"/>
        <path d="M23 58h54M29 44q21 10 42 0" stroke="#ec4899" stroke-opacity="0.75"/>
      </svg>
      <svg class="sa-bl" viewBox="0 0 120 120" fill="none" stroke="${c}" stroke-width="1.6">
        <path d="M60 104V48M60 72c-18 0-28-14-28-28 16 0 28 10 28 28zM60 62c18 0 28-14 28-28-16 0-28 10-28 28z" fill="${c}" fill-opacity="0.1"/>
      </svg>`,
    new_semester: (c) => `
      <svg class="sa-tr" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="1.7">
        <path d="M14 42l36-18 36 18-36 18z" fill="${c}" fill-opacity="0.18"/>
        <path d="M28 50v18c0 6 10 10 22 10s22-4 22-10V50"/>
      </svg>
      <svg class="sa-bl" viewBox="0 0 140 120" fill="none" stroke="${c}" stroke-width="1.5">
        <path d="M20 40c18-6 36-4 50 6 14-10 32-12 50-6v52c-18-6-36-4-50 6-14-10-32-12-50-6z" fill="${c}" fill-opacity="0.08"/>
        <path d="M70 46v52"/>
      </svg>`,
    exams: (c) => `
      <svg class="sa-tl" viewBox="0 0 150 150" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.6">
        <circle cx="72" cy="72" r="46"/>
        <path d="M72 40v34l22 14"/>
      </svg>
      <svg class="sa-tr" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="1.7">
        <path d="M30 20h40M30 80h40M34 20c0 22 16 26 16 30s-16 8-16 30M66 20c0 22-16 26-16 30s16 8 16 30" fill="${c}" fill-opacity="0.12"/>
      </svg>`,
    summer_break: (c) => `
      <svg class="sa-tr" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="1.8">
        <circle cx="50" cy="50" r="20" fill="${c}" fill-opacity="0.24"/>
        <path d="M50 14v10M50 76v10M14 50h10M76 50h10M24 24l8 8M68 68l8 8M76 24l-8 8M32 68l-8 8"/>
      </svg>
      <svg class="sa-bl" viewBox="0 0 140 100" fill="none" stroke="${c}" stroke-width="1.7">
        <path d="M12 64c18-16 36-16 54 0s36 16 62 0M12 80c18-16 36-16 54 0s36 16 62 0" stroke-opacity="0.55"/>
      </svg>`,
    update: (c) => `
      <svg class="sa-tl" viewBox="0 0 140 150" fill="none" stroke="${c}" stroke-width="1.5">
        <path d="M70 18c18 16 26 42 26 68H44c0-26 8-52 26-68z" fill="${c}" fill-opacity="0.08"/>
        <circle cx="70" cy="56" r="8"/>
        <path d="M44 74l-14 18h18M96 74l14 18H92"/>
      </svg>
      <svg class="sa-tr" viewBox="0 0 100 70" fill="none">
        <rect x="10" y="16" width="80" height="36" rx="10" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="1.5"/>
        <text x="50" y="40" text-anchor="middle" fill="#fff" font-family="Cairo,Inter,sans-serif" font-size="16" font-weight="900">NEW</text>
      </svg>`,
    maintenance: (c) => `
      <svg class="sa-tl" viewBox="0 0 140 140" fill="none" stroke="${c}" stroke-width="1.6">
        <circle cx="56" cy="56" r="24" fill="${c}" fill-opacity="0.1"/>
        <circle cx="56" cy="56" r="9"/>
        <circle cx="98" cy="86" r="15" stroke-opacity="0.65"/>
      </svg>
      <svg class="sa-tr" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="1.7">
        <circle cx="50" cy="50" r="24" fill="${c}" fill-opacity="0.16"/>
        <path d="M50 34v18l12 8"/>
      </svg>`
  };

  function applySeasonalMode(mode) {
    const m = String(mode || localStorage.getItem(SEASON_KEY) || 'normal').toLowerCase().trim();
    const valid = (m && m !== 'normal' && YLH_SEASONS[m]) ? m : 'normal';
    document.documentElement.setAttribute('data-season', valid);
    const oldBadge = document.getElementById('ylhSeasonStrip');
    if (oldBadge) oldBadge.remove();
    let artEl = document.getElementById('ylhSeasonArt');
    const cfg = YLH_SEASONS[valid];
    if (!cfg || valid === 'normal') {
      document.documentElement.style.removeProperty('--season-accent');
      if (artEl) artEl.remove();
      return;
    }
    document.documentElement.style.setProperty('--season-accent', cfg.accent);
    const renderFn = YLH_SEASON_ART[valid];
    if (renderFn && document.body) {
      if (!artEl) {
        artEl = document.createElement('div');
        artEl.id = 'ylhSeasonArt';
        artEl.setAttribute('aria-hidden', 'true');
        document.body.insertBefore(artEl, document.body.firstChild);
      }
      artEl.innerHTML = renderFn(cfg.accent);
    }
  }

  function applyPortalStateObject(d) {
    if (!d || typeof d !== 'object') return;
    window.__YLH_LIVE_STATE__ = d;
    applyHiddenCourses(d.hiddenCourses || []);
    renderLiveAnnouncementBanner(d.announcements || []);
    if (d.seasonalMode) {
      try { localStorage.setItem(SEASON_KEY, d.seasonalMode); } catch (_) {}
    }
    applySeasonalMode(d.seasonalMode || localStorage.getItem(SEASON_KEY) || 'normal');
    if (typeof window.tickClock === 'function') { try { window.tickClock(); } catch (_) {} }
    if (typeof window.renderCourses === 'function') { try { window.renderCourses(); } catch (_) {} }
    if (typeof window.onYlhLiveState === 'function') { try { window.onYlhLiveState(d); } catch (_) {} }
  }

  function getDismissed() {
    try { return JSON.parse(localStorage.getItem(DISMISS_KEY) || '[]'); } catch (_) { return []; }
  }
  function saveDismissed(list) {
    try { localStorage.setItem(DISMISS_KEY, JSON.stringify(list.slice(-30))); } catch (_) {}
  }

  function applyHiddenCourses(hiddenKeys) {
    if (!Array.isArray(hiddenKeys)) return;
    const set = new Set(hiddenKeys.map(k => String(k || '').toLowerCase().trim()).filter(Boolean));
    document.querySelectorAll('[data-course-key]').forEach(el => {
      const k = String(el.getAttribute('data-course-key') || '').toLowerCase().trim();
      el.style.display = set.has(k) ? 'none' : '';
    });
    document.querySelectorAll('a.card, .course-card').forEach(el => {
      const href = String(el.getAttribute('href') || '').toLowerCase().replace(/\.html.*$/, '').replace(/^.*\//, '');
      if (href && set.has(href)) el.style.display = 'none';
    });
  }

  function renderLiveAnnouncementBanner(anns) {
    const existing = document.getElementById('ylhLiveAnnBanner');
    if (!Array.isArray(anns) || !anns.length) {
      if (existing) existing.remove();
      return;
    }
    const dismissed = new Set(getDismissed());
    const top = anns.find(a => !dismissed.has(String(a.AnnouncementId ?? a.announcementId)));
    if (!top) {
      if (existing) existing.remove();
      return;
    }
    const id = String(top.AnnouncementId ?? top.announcementId);
    const title = String(top.TitleAr ?? top.titleAr ?? '').trim();
    const body = String(top.BodyAr ?? top.bodyAr ?? '').trim();
    if (!title && !body) { if (existing) existing.remove(); return; }

    // Extract optional URL from body
    const urlMatch = body.match(/https?:\/\/\S+/i);
    const cleanBody = urlMatch ? body.replace(urlMatch[0], '').trim() : body;

    let bar = existing;
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'ylhLiveAnnBanner';
      bar.setAttribute('dir', 'rtl');
      bar.style.cssText = 'position:relative;z-index:45;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:9px 44px 9px 16px;background:linear-gradient(90deg,#111318,#1f0d12,#111318);border-bottom:1.5px solid #ef233c;color:#f8fafc;font-family:Cairo,Inter,sans-serif;font-size:0.84rem;font-weight:700;text-align:center;';
      document.body.insertBefore(bar, document.body.firstChild);
    }
    bar.innerHTML = '';
    const dot = document.createElement('span');
    dot.style.cssText = 'width:8px;height:8px;border-radius:999px;background:#ef233c;flex-shrink:0;';
    const txt = document.createElement('span');
    txt.textContent = title + (cleanBody ? ' — ' + cleanBody : '');
    bar.append(dot, txt);
    if (urlMatch) {
      const lnk = document.createElement('a');
      lnk.href = urlMatch[0];
      lnk.target = '_blank';
      lnk.rel = 'noopener noreferrer';
      lnk.textContent = 'اعرف أكتر';
      lnk.style.cssText = 'background:#ef233c;color:#fff;padding:3px 10px;border-radius:999px;text-decoration:none;font-size:0.76rem;font-weight:800;';
      bar.appendChild(lnk);
    }
    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.textContent = '×';
    close.style.cssText = 'position:absolute;left:12px;top:50%;transform:translateY(-50%);background:transparent;border:none;color:#f8fafc;font-size:1.2rem;cursor:pointer;opacity:0.8;padding:0 4px;';
    close.onclick = () => {
      const d = getDismissed();
      d.push(id);
      saveDismissed(d);
      bar.remove();
    };
    bar.appendChild(close);
  }

  let busy = false;
  async function syncGlobalState() {
    if (busy) return;
    busy = true;
    try {
      const r = await fetch(API + '?_t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return;
      const d = await r.json();
      try { localStorage.setItem(STATE_CACHE_KEY, JSON.stringify(d)); } catch (_) {}
      applyPortalStateObject(d);
    } catch (_) {
    } finally {
      busy = false;
    }
  }

  window.ylhSyncGlobalState = syncGlobalState;
  window.ylhApplySeasonalMode = applySeasonalMode;
  function bootWithCache() {
    try {
      const cached = JSON.parse(localStorage.getItem(STATE_CACHE_KEY) || 'null');
      if (cached) applyPortalStateObject(cached);
      else applySeasonalMode(localStorage.getItem(SEASON_KEY) || 'normal');
    } catch (_) {}
    syncGlobalState();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootWithCache);
  } else {
    bootWithCache();
  }
  window.addEventListener('storage', (e) => {
    if (e.key === 'ylh_admin_sync_v1') syncGlobalState();
    if (e.key === SEASON_KEY) applySeasonalMode(e.newValue || 'normal');
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncGlobalState();
  });
})();


/* [AR] جرس إشعارات الفرص والمنح الموحّد (يعمل في كل الصفحات ويتحدث تلقائي كل دقيقة)
   [EN] Unified Global Opportunities Notification Bell & Web Push Poller */
(function initGlobalOpportunitiesBell() {
  if (/admin\.html/i.test(location.pathname)) return;
  const API_URL = 'https://youssefhub.tryasp.net/api/public/opportunities';
  const SEEN_KEY = 'ylh_seen_opps_v1';
  const NOTIFIED_KEY = 'ylh_notified_opps_v1';
  let latestItems = [];

  function escH(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function getSeen() { try { return new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || '[]')); } catch { return new Set(); } }
  function getNotified() { try { return new Set(JSON.parse(localStorage.getItem(NOTIFIED_KEY) || '[]')); } catch { return new Set(); } }

  function ensureBellUi() {
    if (document.getElementById('ylhNotifBell')) return;
    const style = document.createElement('style');
    style.textContent = `
      #ylhNotifBell {
        position: fixed; bottom: 20px; right: 20px; z-index: 9990;
        width: 46px; height: 46px; border-radius: 50%;
        background: #111318; color: #f8fafc;
        border: 1.5px solid rgba(239, 35, 60, 0.55);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
        display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; transition: transform .16s ease, border-color .16s ease;
      }
      #ylhNotifBell:hover { transform: translateY(-2px); border-color: #ef233c; }
      #ylhNotifBadge {
        position: absolute; top: -4px; right: -4px;
        min-width: 20px; height: 20px; padding: 0 5px; border-radius: 999px;
        background: #ef233c; color: #fff; font-size: 11px; font-weight: 800;
        display: none; align-items: center; justify-content: center;
        box-shadow: 0 0 10px rgba(239,35,60,0.6);
      }
      #ylhNotifPanel {
        position: fixed; bottom: 76px; right: 20px; z-index: 9991;
        width: min(330px, calc(100vw - 32px)); max-height: 410px;
        background: #111318; color: #f8fafc;
        border: 1px solid rgba(239, 35, 60, 0.42); border-radius: 16px;
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6);
        display: none; flex-direction: column; overflow: hidden;
        font-family: 'Cairo', 'Inter', system-ui, sans-serif; direction: rtl;
      }
      #ylhNotifPanel.open { display: flex; }
      .ynp-head {
        padding: 12px 14px; border-bottom: 1px solid rgba(255,255,255,0.09);
        display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 800;
      }
      .ynp-list { overflow-y: auto; max-height: 280px; padding: 8px; display: flex; flex-direction: column; gap: 6px; }
      .ynp-item {
        display: block; padding: 9px 11px; border-radius: 11px;
        background: #171a21; border: 1px solid rgba(255,255,255,0.07);
        color: #f8fafc; text-decoration: none; font-size: 12px;
      }
      .ynp-item:hover { border-color: rgba(239,35,60,0.5); }
      .ynp-item b { display: block; margin-bottom: 2px; font-size: 12.5px; }
      .ynp-item span { color: #9ca3af; font-size: 11px; }
      .ynp-foot {
        padding: 10px 12px; border-top: 1px solid rgba(255,255,255,0.09);
        display: flex; gap: 6px;
      }
      .ynp-btn {
        flex: 1; text-align: center; padding: 7px 10px; border-radius: 999px;
        font-size: 11.5px; font-weight: 800; cursor: pointer; text-decoration: none;
        border: 1px solid rgba(239,35,60,0.45); background: rgba(239,35,60,0.14); color: #ef233c;
        font-family: inherit;
      }
      .ynp-btn.solid { background: #ef233c; color: #fff; border-color: #ef233c; }
      @media print { #ylhNotifBell, #ylhNotifPanel { display: none !important; } }
    `;
    document.head.appendChild(style);

    const bell = document.createElement('button');
    bell.id = 'ylhNotifBell';
    bell.type = 'button';
    bell.setAttribute('aria-label', 'Opportunities Notifications');
    bell.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><span id="ylhNotifBadge">0</span>`;

    const panel = document.createElement('div');
    panel.id = 'ylhNotifPanel';
    panel.innerHTML = `
      <div class="ynp-head"><span>الفرص والمنح الجديدة</span><span style="color:#ef233c;font-size:11px;">تحديث حي</span></div>
      <div class="ynp-list" id="ylhNotifList"><div style="color:#9ca3af;font-size:12px;text-align:center;padding:12px;">جاري تحميل أحدث الفرص...</div></div>
      <div class="ynp-foot">
        <a href="opportunities.html" class="ynp-btn solid">كل الفرص</a>
        <button type="button" class="ynp-btn" id="ylhEnablePushBtn">تفعيل التنبيهات</button>
      </div>
    `;

    document.body.appendChild(bell);
    document.body.appendChild(panel);

    bell.addEventListener('click', () => {
      const open = panel.classList.toggle('open');
      if (open && latestItems.length) {
        try { localStorage.setItem(SEEN_KEY, JSON.stringify(latestItems.map(x => x.OpportunityId || x.opportunityId))); } catch {}
        const b = document.getElementById('ylhNotifBadge');
        if (b) b.style.display = 'none';
      }
    });

    panel.querySelector('#ylhEnablePushBtn').addEventListener('click', async () => {
      if (!('Notification' in window)) return;
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        new Notification('Almohamady Hub', { body: 'تم تفعيل إشعارات المنح والكورسات الجديدة!' });
      }
    });
  }

  async function pollOpportunities() {
    try {
      const r = await fetch(API_URL + '?_t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return;
      const d = await r.json();
      if (!Array.isArray(d.items) || !d.items.length) return;
      latestItems = d.items;
      const seen = getSeen();
      const notified = getNotified();
      const unread = latestItems.filter(x => !seen.has(x.OpportunityId || x.opportunityId));

      const badge = document.getElementById('ylhNotifBadge');
      if (badge) {
        if (unread.length > 0 && seen.size > 0) {
          badge.textContent = unread.length > 9 ? '9+' : String(unread.length);
          badge.style.display = 'inline-flex';
        } else if (seen.size === 0) {
          badge.style.display = 'none';
          try { localStorage.setItem(SEEN_KEY, JSON.stringify(latestItems.map(x => x.OpportunityId || x.opportunityId))); } catch {}
        }
      }

      const list = document.getElementById('ylhNotifList');
      if (list) {
        list.innerHTML = latestItems.slice(0, 6).map(x => {
          const title = x.TitleAr || x.titleAr || x.TitleEn || x.titleEn || '';
          const org = x.Organization || x.organization || '';
          const url = x.ApplyUrl || x.applyUrl || 'opportunities.html';
          return `<a class="ynp-item" href="${escH(url)}" target="_blank" rel="noopener"><b>${escH(title)}</b><span>${escH(org)}</span></a>`;
        }).join('');
      }

      // Browser native notification for genuinely new opportunities
      if ('Notification' in window && Notification.permission === 'granted' && seen.size > 0) {
        const fresh = unread.filter(x => !notified.has(x.OpportunityId || x.opportunityId));
        if (fresh.length) {
          const first = fresh[0];
          new Notification('فرصة جديدة — Almohamady Hub', {
            body: `${first.TitleAr || first.titleAr} (${first.Organization || first.organization})`
          });
          fresh.forEach(x => notified.add(x.OpportunityId || x.opportunityId));
          try { localStorage.setItem(NOTIFIED_KEY, JSON.stringify([...notified].slice(-80))); } catch {}
        }
      }
    } catch {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { ensureBellUi(); pollOpportunities(); });
  } else {
    ensureBellUi(); pollOpportunities();
  }
  setInterval(pollOpportunities, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) pollOpportunities(); });
})();


/* =====================================================================
   [AR] نافذة الشكاوى والملاحظات الموحّدة | [EN] Global Complaints & Feedback Modal
   ===================================================================== */
(function initGlobalFeedbackModal() {
  const FB_API = 'https://youssefhub.tryasp.net/api/public/feedback';

  function ensureModal() {
    let wrap = document.getElementById('ylhFeedbackModal');
    if (wrap) return wrap;
    wrap = document.createElement('div');
    wrap.id = 'ylhFeedbackModal';
    wrap.setAttribute('dir', 'rtl');
    wrap.style.cssText = 'display:none;position:fixed;inset:0;z-index:99998;background:rgba(4,6,10,0.78);backdrop-filter:blur(6px);align-items:center;justify-content:center;padding:16px;';
    wrap.innerHTML = `
      <div style="width:100%;max-width:490px;background:#111318;border:1px solid rgba(255,255,255,0.12);border-top:3px solid #ef233c;border-radius:18px;padding:20px 18px;color:#f4f5f7;font-family:Cairo,Inter,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,0.55);max-height:92vh;overflow-y:auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
          <strong style="font-size:1.05rem;">شكوى أو اقتراح · Feedback</strong>
          <button type="button" id="ylhFbClose" aria-label="إغلاق" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:#f4f5f7;width:32px;height:32px;border-radius:10px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <form id="ylhFbForm" style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <input id="ylhFbName" type="text" placeholder="اسمك (اختياري)" maxlength="120" style="background:#171a21;border:1px solid rgba(255,255,255,0.12);color:#f4f5f7;border-radius:10px;padding:9px 11px;font-family:inherit;font-size:0.86rem;" />
            <input id="ylhFbEmail" type="email" placeholder="إيميل للرد (اختياري)" maxlength="180" style="background:#171a21;border:1px solid rgba(255,255,255,0.12);color:#f4f5f7;border-radius:10px;padding:9px 11px;font-family:inherit;font-size:0.86rem;" />
          </div>
          <select id="ylhFbCategory" style="background:#171a21;border:1px solid rgba(255,255,255,0.12);color:#f4f5f7;border-radius:10px;padding:9px 11px;font-family:inherit;font-size:0.88rem;">
            <option value="شكوى">شكوى</option>
            <option value="عطل تقني">عطل تقني</option>
            <option value="اقتراح ميزة">اقتراح ميزة</option>
            <option value="محتوى">ملاحظة على المحتوى</option>
            <option value="حذف حساب">طلب حذف حساب/بيانات</option>
          </select>
          <input id="ylhFbSubject" type="text" required maxlength="180" placeholder="عنوان مختصر" style="background:#171a21;border:1px solid rgba(255,255,255,0.12);color:#f4f5f7;border-radius:10px;padding:9px 11px;font-family:inherit;font-size:0.88rem;" />
          <textarea id="ylhFbMessage" required maxlength="2000" rows="4" placeholder="اكتب التفاصيل بوضوح..." style="background:#171a21;border:1px solid rgba(255,255,255,0.12);color:#f4f5f7;border-radius:10px;padding:9px 11px;font-family:inherit;font-size:0.88rem;resize:vertical;"></textarea>
          <div id="ylhFbStatus" style="font-size:0.82rem;color:#9aa3b2;min-height:18px;"></div>
          <button type="submit" id="ylhFbSubmit" style="background:#ef233c;color:#fff;border:none;border-radius:12px;padding:11px;font-family:inherit;font-size:0.92rem;font-weight:800;cursor:pointer;">إرسال الآن</button>
        </form>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.style.display = 'none'; });
    wrap.querySelector('#ylhFbClose').addEventListener('click', () => { wrap.style.display = 'none'; });
    wrap.querySelector('#ylhFbForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = wrap.querySelector('#ylhFbStatus');
      const btn = wrap.querySelector('#ylhFbSubmit');
      btn.disabled = true;
      status.style.color = '#9aa3b2';
      status.textContent = 'جاري الإرسال...';
      try {
        const token = (function(){ try { var a = JSON.parse(localStorage.getItem('bis_portal_auth_v1') || 'null'); if (a && a.token) return a.token; } catch(_) {} return localStorage.getItem('ylh_auth_token') || localStorage.getItem('ylh_token') || ''; })();
        const headers = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = 'Bearer ' + token;
        const r = await fetch(FB_API, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            senderName: wrap.querySelector('#ylhFbName').value.trim(),
            senderEmail: wrap.querySelector('#ylhFbEmail').value.trim(),
            category: wrap.querySelector('#ylhFbCategory').value,
            subject: wrap.querySelector('#ylhFbSubject').value.trim(),
            message: wrap.querySelector('#ylhFbMessage').value.trim(),
            pageUrl: window.location.href
          })
        });
        const data = await r.json().catch(() => ({}));
        if (!r.ok) {
          status.style.color = '#fb7185';
          status.textContent = data.error || 'حصل خطأ في الإرسال — جرّب بعد شوية.';
        } else {
          status.style.color = '#34d399';
          status.textContent = 'وصلت رسالتك بنجاح — شكراً لملاحظتك.';
          wrap.querySelector('#ylhFbForm').reset();
          setTimeout(() => { wrap.style.display = 'none'; }, 1400);
        }
      } catch (_) {
        status.style.color = '#fb7185';
        status.textContent = 'السيرفر غير متاح حالياً — تأكد من رفع Program.cs وfeedback_setup.sql.';
      } finally {
        btn.disabled = false;
      }
    });
    return wrap;
  }

  window.ylhOpenFeedbackModal = function () {
    const w = ensureModal();
    w.style.display = 'flex';
  };
})();


  /* [AR] دمج العناصر المضافة حياً من لوحة الأدمن مع الكتالوج الأساسي | [EN] Merge live admin-added catalog items */
  window.ylhMergeCustomCatalog = function(kind, baseArr) {
    try {
      const state = window.__YLH_LIVE_STATE__ || JSON.parse(localStorage.getItem('ylh_portal_state_cache_v1') || 'null');
      const extras = state && state.customCatalog && Array.isArray(state.customCatalog[kind]) ? state.customCatalog[kind] : [];
      if (!extras.length) return 0;
      const seen = new Set(baseArr.map(x => String(x && x.id || '').toLowerCase()));
      let added = 0;
      extras.forEach(item => {
        if (!item || !item.id || seen.has(String(item.id).toLowerCase())) return;
        baseArr.push(item);
        seen.add(String(item.id).toLowerCase());
        added++;
      });
      return added;
    } catch (_) { return 0; }
  };

/* =====================================================================
   [AR] محرك الإشعارات الموحّد (Toasts) لكل صفحات المنصة
   [EN] Unified Global Toast Engine — offline/online, copy, lang, API errors
   ===================================================================== */
(function () {
  if (window.ylhToast) return;

  const isAr = () => (document.documentElement.lang === 'ar') || (localStorage.getItem('ylh_lang_v1') === 'ar');

  function ensureStack() {
    let stack = document.getElementById('ylhToastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'ylhToastStack';
      stack.setAttribute('role', 'status');
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    return stack;
  }

  let lastMsg = '';
  let lastTs = 0;

  window.ylhToast = function (msg, type = 'info', ms = 3200) {
    if (!msg || !document.body) return;
    const now = Date.now();
    if (msg === lastMsg && now - lastTs < 900) return; // dedupe rapid repeats
    lastMsg = msg;
    lastTs = now;

    const stack = ensureStack();
    const el = document.createElement('div');
    el.className = 'ylh-toast ' + type;
    el.textContent = String(msg);
    const dismiss = () => {
      el.classList.add('out');
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    };
    el.addEventListener('click', dismiss);
    stack.appendChild(el);
    // keep max 3 toasts visible cleanly
    while (stack.children.length > 3) stack.removeChild(stack.firstChild);
    setTimeout(dismiss, ms);
  };

  // Mark global language toggle active so duplicate per-page EN/AR buttons stay hidden
  document.addEventListener('DOMContentLoaded', () => {
    const hasGlobalLang = Boolean(
      document.getElementById('ylhLangToggle') ||
      document.querySelector('.ylh-lang-switch, .ylh-lang-toggle, [data-ylh-lang]')
    );
    if (hasGlobalLang) {
      document.documentElement.setAttribute('data-ylh-global-lang', '1');
    }
  });

  // 1) Offline / Online notifications
  window.addEventListener('offline', () => {
    window.ylhToast(isAr() ? 'انقطع الاتصال بالإنترنت — شغّال محلياً' : 'You are offline — working locally', 'warn', 4200);
  });
  window.addEventListener('online', () => {
    window.ylhToast(isAr() ? 'رجع الاتصال بالإنترنت ✓' : 'Back online ✓', 'success', 2800);
  });

  // 2) Language switch notification
  let langInitDone = false;
  setTimeout(() => { langInitDone = true; }, 600);
  window.addEventListener('ylh:langchange', (ev) => {
    if (!langInitDone) return;
    const l = (ev && ev.detail && (ev.detail.lang || ev.detail)) || 'ar';
    window.ylhToast(l === 'ar' ? 'تم التبديل للعربية' : 'Switched to English', 'info', 2000);
  });

  // 3) Clipboard copy confirmation toast (wraps writeText cleanly)
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    const origWrite = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = async function (text) {
      const res = await origWrite(text);
      window.ylhToast(isAr() ? 'تم النسخ للحافظة ✓' : 'Copied to clipboard ✓', 'success', 1900);
      return res;
    };
  }

  // 4) Friendly API error toast for youssefhub.tryasp.net only (never exposes raw traces)
  if (typeof window.fetch === 'function') {
    const origFetch = window.fetch.bind(window);
    let lastNetToast = 0;
    window.fetch = async function (...args) {
      const url = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url) || '';
      const isApi = url.includes('youssefhub.tryasp.net');
      try {
        const resp = await origFetch(...args);
        if (isApi && resp.status >= 500) {
          const now = Date.now();
          if (now - lastNetToast > 6000) {
            lastNetToast = now;
            window.ylhToast(isAr() ? 'السيرفر بياخد نفسه — جرّب بعد لحظة' : 'Server is warming up — try again shortly', 'warn', 4000);
          }
        }
        return resp;
      } catch (err) {
        if (isApi) {
          const now = Date.now();
          if (now - lastNetToast > 6000) {
            lastNetToast = now;
            window.ylhToast(isAr() ? 'تعذّر الاتصال بالسيرفر — شغّال أوفلاين مؤقتاً' : 'Cannot reach server — offline mode', 'error', 4200);
          }
        }
        throw err;
      }
    };
  }
})();

/* =====================================================================
   [AR] محرك الـ Micro-interactions الموحّد (موجة ضغط + نسخ بصح + هزّة خطأ + لف العداد)
   [EN] Unified v12 Micro-interactions Engine (Ripple, Copy Check, Shake, Counter Roll)
   ===================================================================== */
(function initYlhMicroInteractions() {
  if (window.__YLH_MICRO_V12__) return;
  window.__YLH_MICRO_V12__ = true;

  // 1. Ripple click feedback on tactile controls
  const RIPPLE_SEL = 'button, .tb-pill, .tb-back, .btn, .btn-red, .pill-btn, .ylh-tab-btn, .ylh-qs-card, .suite-card, .ylh-ai-fab';
  document.addEventListener('pointerdown', (e) => {
    const el = e.target && e.target.closest ? e.target.closest(RIPPLE_SEL) : null;
    if (!el || el.disabled) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.classList.add('ylh-ripple-host');
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.45;
    const dot = document.createElement('span');
    dot.className = 'ylh-ripple-dot';
    dot.style.width = dot.style.height = size + 'px';
    dot.style.left = (e.clientX - rect.left - size / 2) + 'px';
    dot.style.top = (e.clientY - rect.top - size / 2) + 'px';
    el.appendChild(dot);
    setTimeout(() => dot.remove(), 520);
  }, { passive: true });

  // 2. Public helpers: Copy check flash, Shake on error, Counter Roll
  window.ylhFlashCopy = function (el, doneLabel) {
    if (!el) return;
    const oldTxt = el.textContent;
    el.classList.add('ylh-copied', 'ylh-pop');
    if (doneLabel) el.textContent = doneLabel;
    setTimeout(() => {
      el.classList.remove('ylh-copied', 'ylh-pop');
      if (doneLabel) el.textContent = oldTxt;
    }, 1500);
  };

  window.ylhShakeError = function (el) {
    if (!el) return;
    el.classList.remove('ylh-shake');
    void el.offsetWidth;
    el.classList.add('ylh-shake');
    setTimeout(() => el.classList.remove('ylh-shake'), 420);
  };

  window.ylhRollNumber = function (el, target, suffix = '', duration = 650) {
    if (!el) return;
    const end = Number(target) || 0;
    const start = Math.max(0, parseInt(el.textContent, 10) || 0);
    if (start === end) { el.textContent = end + suffix; return; }
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(start + (end - start) * ease) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };
})();


/* [AR] v12 — توحيد أيقونة الوضع الليلي/النهاري SVG مودرن بدون إيموجي في كل الصفحات
   [EN] v12 — Unified Modern SVG Sun/Moon Theme Icon Sync (Zero Emojis) */
(function initYlhModernThemeIcons() {
  if (window.__YLH_THEME_ICON_V12__) return;
  window.__YLH_THEME_ICON_V12__ = true;

  const SUN_SVG = '<svg class="ylh-ico ylh-theme-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const MOON_SVG = '<svg class="ylh-ico ylh-theme-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function isDarkNow() {
    const html = document.documentElement;
    if (html.getAttribute('data-theme') === 'light') return false;
    if (html.getAttribute('data-theme') === 'dark') return true;
    return html.classList.contains('dark');
  }

  function syncButtons() {
    const dark = isDarkNow();
    const btns = document.querySelectorAll('#themeBtn, #themeToggle, .ylh-theme-btn');
    btns.forEach(btn => {
      if (btn.id === 'themeToggle' && btn.querySelector('#themeIcon')) {
        const ic = btn.querySelector('#themeIcon');
        ic.innerHTML = dark ? SUN_SVG : MOON_SVG;
        return;
      }
      btn.classList.add('ylh-theme-btn');
      btn.innerHTML = dark ? SUN_SVG : MOON_SVG;
      btn.setAttribute('title', dark ? 'Switch to Light Mode · الوضع النهاري' : 'Switch to Dark Mode · الوضع الليلي');
      btn.setAttribute('aria-label', dark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      syncButtons();
      document.addEventListener('click', (e) => {
        if (e.target && e.target.closest('#themeBtn, #themeToggle, .ylh-theme-btn')) {
          setTimeout(syncButtons, 20);
        }
      });
    });
  } else {
    syncButtons();
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest('#themeBtn, #themeToggle, .ylh-theme-btn')) {
        setTimeout(syncButtons, 20);
      }
    });
  }
  const mo = new MutationObserver(syncButtons);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
})();


/* =====================================================================
   [AR] v13 — محرك اللوجوهات الحقيقية + مصغرات يوتيوب + معاينة الشهادات التفاعلية
   [EN] v13 — Automatic Official Logos, YouTube Thumbnails & Live Cert Mockup
   ===================================================================== */
(function initYlhVisualCards() {
  if (window.__YLH_VISUAL_V13__) return;
  window.__YLH_VISUAL_V13__ = true;

  function getHost(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch (_) { return ''; }
  }
  function getYtId(url) {
    try {
      const m = String(url || '').match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
      return m ? m[1] : '';
    } catch (_) { return ''; }
  }
  function makeLogoNode(url, label) {
    const host = getHost(url);
    const wrap = document.createElement('span');
    wrap.className = 'ylh-logo-wrap';
    wrap.setAttribute('aria-hidden', 'true');
    const initials = String(label || host || '•').trim().slice(0, 2).toUpperCase();
    if (!host) {
      wrap.innerHTML = '<span class="ylh-logo-fallback"></span>';
      wrap.firstChild.textContent = initials;
      return wrap;
    }
    const img = document.createElement('img');
    img.className = 'ylh-logo-img';
    img.loading = 'lazy';
    img.alt = '';
    img.src = 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(host) + '&sz=64';
    img.onerror = function () {
      const fb = document.createElement('span');
      fb.className = 'ylh-logo-fallback';
      fb.textContent = initials;
      wrap.innerHTML = '';
      wrap.appendChild(fb);
    };
    wrap.appendChild(img);
    return wrap;
  }

  function ensureCertModal() {
    let m = document.getElementById('ylhCertModal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'ylhCertModal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML =
      '<div class="ylh-cert-dialog">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">' +
          '<strong style="font-size:0.98rem;">معاينة شكل الشهادة (تجريبي)</strong>' +
          '<button type="button" id="ylhCertClose" style="background:var(--card-2,#171a21);border:1px solid var(--border,rgba(255,255,255,0.14));color:inherit;width:32px;height:32px;border-radius:999px;cursor:pointer;font-size:1.1rem;">×</button>' +
        '</div>' +
        '<label style="display:block;font-size:0.78rem;color:var(--muted,#9ca3af);margin-bottom:5px;font-weight:700;">اكتب اسمك وشوفه على الشهادة:</label>' +
        '<input id="ylhCertNameInp" type="text" placeholder="Your Full Name" value="Your Name Here" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--border,rgba(255,255,255,0.15));background:var(--card-2,#171a21);color:inherit;font-family:inherit;font-size:0.9rem;font-weight:700;" />' +
        '<div class="ylh-cert-paper">' +
          '<div class="ylh-cert-issuer-row" id="ylhCertIssuerRow"></div>' +
          '<div style="font-size:0.76rem;letter-spacing:0.14em;text-transform:uppercase;color:#64748b;font-weight:800;">Certificate of Completion</div>' +
          '<div style="font-size:0.84rem;color:#475569;margin-top:8px;">This certifies that</div>' +
          '<div class="ylh-cert-name-preview" id="ylhCertNameOut">Your Name Here</div>' +
          '<div style="font-size:0.82rem;color:#475569;">has completed the official program</div>' +
          '<div class="ylh-cert-title-preview" id="ylhCertTitleOut"></div>' +
          '<div class="ylh-cert-meta-row">' +
            '<span id="ylhCertDateOut"></span>' +
            '<span id="ylhCertIdOut"></span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px;">' +
          '<a id="ylhCertGoBtn" target="_blank" rel="noopener noreferrer" style="background:#ef233c;color:#fff;padding:8px 16px;border-radius:999px;text-decoration:none;font-size:0.82rem;font-weight:800;">افتح رابط الشهادة الرسمي ↗</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
    m.addEventListener('click', (e) => { if (e.target === m) m.classList.remove('open'); });
    m.querySelector('#ylhCertClose').addEventListener('click', () => m.classList.remove('open'));
    m.querySelector('#ylhCertNameInp').addEventListener('input', (e) => {
      m.querySelector('#ylhCertNameOut').textContent = e.target.value.trim() || 'Your Name Here';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && m.classList.contains('open')) m.classList.remove('open');
    });
    return m;
  }

  function openCertPreview(title, org, url) {
    const m = ensureCertModal();
    const issuerRow = m.querySelector('#ylhCertIssuerRow');
    issuerRow.innerHTML = '';
    issuerRow.appendChild(makeLogoNode(url, org));
    const span = document.createElement('span');
    span.textContent = org || getHost(url) || 'Official Issuer';
    issuerRow.appendChild(span);
    m.querySelector('#ylhCertTitleOut').textContent = title || 'Professional Certificate';
    const d = new Date();
    m.querySelector('#ylhCertDateOut').textContent = 'Sample Preview · ' + d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    const code = 'ALMH-' + Math.abs((title || 'X').split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)).toString(36).toUpperCase().slice(0, 6);
    m.querySelector('#ylhCertIdOut').textContent = 'ID: ' + code;
    const go = m.querySelector('#ylhCertGoBtn');
    if (url) { go.href = url; go.style.display = 'inline-flex'; } else { go.style.display = 'none'; }
    m.classList.add('open');
  }
  window.ylhOpenCertPreview = openCertPreview;

  function enhanceAllCards() {
    const path = (location.pathname || '').toLowerCase();

    // 1. tools.html & websites.html — add official logo + domain trust pill
    if (path.includes('tools.html') || path.includes('websites.html')) {
      document.querySelectorAll('.card').forEach(card => {
        if (card.dataset.ylhVis === '1') return;
        const link = card.querySelector('a[href^="http"]');
        const top = card.querySelector('.c-top');
        const nameEl = card.querySelector('.c-name');
        if (!link || !top || !nameEl) return;
        card.dataset.ylhVis = '1';
        const url = link.getAttribute('href');
        const host = getHost(url);
        const titleBlock = nameEl.parentElement;
        if (titleBlock && !titleBlock.classList.contains('ylh-brand-head')) {
          const wrap = document.createElement('div');
          wrap.className = 'ylh-brand-head';
          wrap.appendChild(makeLogoNode(url, nameEl.textContent));
          titleBlock.parentNode.insertBefore(wrap, titleBlock);
          wrap.appendChild(titleBlock);
        }
        if (host && titleBlock && !titleBlock.querySelector('.ylh-domain-pill')) {
          const dp = document.createElement('div');
          dp.className = 'ylh-domain-pill';
          dp.textContent = host;
          titleBlock.appendChild(dp);
        }
      });
    }

    // 2. opportunities.html — add real organization logo next to org-badge
    if (path.includes('opportunities.html')) {
      document.querySelectorAll('.opp-card').forEach(card => {
        if (card.dataset.ylhVis === '1') return;
        const link = card.querySelector('a[href^="http"]');
        const badge = card.querySelector('.org-badge');
        if (!link || !badge) return;
        card.dataset.ylhVis = '1';
        const logo = makeLogoNode(link.getAttribute('href'), badge.textContent);
        logo.style.width = '24px'; logo.style.height = '24px'; logo.style.minWidth = '24px';
        logo.style.marginInlineEnd = '6px';
        badge.style.display = 'inline-flex';
        badge.style.alignItems = 'center';
        badge.style.gap = '6px';
        badge.prepend(logo);
      });
    }

    // 3. certificates.html — add issuer logo + "معاينة الشهادة" live mockup button
    if (path.includes('certificates.html')) {
      document.querySelectorAll('#certGrid article, #certGrid .card, #certGrid .cert-card').forEach(card => {
        if (card.dataset.ylhVis === '1') return;
        const link = card.querySelector('a[href^="http"]');
        const h = card.querySelector('h3, h4, .c-title');
        if (!link || !h) return;
        card.dataset.ylhVis = '1';
        const url = link.getAttribute('href');
        const orgEl = card.querySelector('.org, .c-org, .muted, small');
        const orgName = orgEl ? orgEl.textContent.trim() : getHost(url);
        const head = document.createElement('div');
        head.className = 'ylh-brand-head';
        head.style.marginBottom = '6px';
        head.appendChild(makeLogoNode(url, orgName));
        h.parentNode.insertBefore(head, h);
        head.appendChild(h);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ylh-cert-preview-btn';
        btn.textContent = 'معاينة الشهادة';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          openCertPreview(h.textContent.trim(), orgName, url);
        });
        link.parentNode.insertBefore(btn, link);
      });
    }

    // 4. resources.html — add real YouTube 16:9 thumbnail or platform logo
    if (path.includes('resources.html')) {
      document.querySelectorAll('.card, .res-card, article').forEach(card => {
        if (card.dataset.ylhVis === '1') return;
        const link = card.querySelector('a[href^="http"]');
        if (!link) return;
        card.dataset.ylhVis = '1';
        const url = link.getAttribute('href');
        const ytId = getYtId(url);
        if (ytId) {
          const tw = document.createElement('div');
          tw.className = 'ylh-yt-thumb-wrap';
          tw.innerHTML = '<img loading="lazy" alt="YouTube video preview" src="https://i.ytimg.com/vi/' + ytId + '/mqdefault.jpg" /><div class="ylh-yt-play"><span>▶</span></div>';
          card.prepend(tw);
        } else {
          const titleEl = card.querySelector('h3, h4, .r-name, .c-name, strong');
          if (titleEl && !titleEl.parentElement.classList.contains('ylh-brand-head')) {
            const head = document.createElement('div');
            head.className = 'ylh-brand-head';
            head.style.marginBottom = '6px';
            head.appendChild(makeLogoNode(url, titleEl.textContent));
            titleEl.parentNode.insertBefore(head, titleEl);
            head.appendChild(titleEl);
          }
        }
      });
    }
  }

  let timer = null;
  function scheduleEnhance() {
    clearTimeout(timer);
    timer = setTimeout(enhanceAllCards, 120);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      scheduleEnhance();
      const mo = new MutationObserver(scheduleEnhance);
      mo.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    scheduleEnhance();
    const mo = new MutationObserver(scheduleEnhance);
    mo.observe(document.body, { childList: true, subtree: true });
  }
})();
