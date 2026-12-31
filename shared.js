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

  function applySeasonalMode(mode) {
    const m = String(mode || localStorage.getItem(SEASON_KEY) || 'normal').toLowerCase().trim();
    const valid = (m && m !== 'normal' && YLH_SEASONS[m]) ? m : 'normal';
    document.documentElement.setAttribute('data-season', 'normal');
    document.getElementById('ylhSeasonDecor')?.remove();
    document.getElementById('ylhGarland')?.remove();
    document.getElementById('ylhCharm')?.remove();
    const oldBadge = document.getElementById('ylhSeasonStrip');
    if (oldBadge) oldBadge.remove();
    const cfg = YLH_SEASONS[valid];
    if (!cfg || valid === 'normal') {
      document.documentElement.style.removeProperty('--season-accent');
      return;
    }
    showSeasonDecor(valid);
  }

  // زينة المواسم: خلفية هادية + فوانيس من فوق + تعليقة على اللوجو
  const YLH_ART = {
    wrench: '<path d="M30 6a11 11 0 0 0-10 15L6 35a4.5 4.5 0 0 0 7 7l14-14a11 11 0 0 0 15-10l-7 6-7-2-2-7z"/>',
    crescent: '<path fill="currentColor" d="M24 3a21 21 0 1 0 16 33A17 17 0 0 1 24 3z"/><path fill="currentColor" stroke="none" d="M31 16q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7z" />',
    hilal: '<path fill="currentColor" d="M24 3a21 21 0 1 0 17 32A19 19 0 0 1 24 3z"/>',
    kahk: '<circle cx="24" cy="24" r="19" fill="currentColor" stroke-width="3" stroke-dasharray="4 3"/><g stroke="#5b3f12" stroke-width="1.5"><circle cx="24" cy="24" r="12" /><path d="M24 14v20M14 24h20M17 17l14 14M31 17L17 31" /></g>',
    star8: '<g fill="currentColor"><rect x="11" y="11" width="26" height="26"/><rect x="11" y="11" width="26" height="26" transform="rotate(45 24 24)"/></g><circle cx="24" cy="24" r="7" fill="#0d0f15" stroke="none"/><circle cx="24" cy="24" r="3" fill="currentColor"/>',
    doll: '<circle cx="24" cy="19" r="15" stroke-width="6" stroke-dasharray="3 2.9"/><path fill="#e94f6a" stroke="none" d="M24 22L12 46h24z" /><circle cx="24" cy="19" r="5" fill="#f3d2a8" stroke="none"/><path fill="#f5c451" stroke="none" d="M19 15l1-7 4 4 4-4 1 7z" />',
    tag: '<rect x="3" y="3" width="42" height="22" rx="11" fill="currentColor"/><text x="24" y="19" font-size="13" font-weight="800" font-family="Cairo,Arial" text-anchor="middle" fill="#0d0f15" stroke="none">%T</text>',
    flag: '<path fill="#ce1126" stroke="none" d="M11 10h26v9H11z" /><path fill="#fff" stroke="none" d="M11 19h26v9H11z" /><path fill="#111" stroke="none" d="M11 28h26v9H11z" /><path d="M24 2v8M9 10h30M11 10v27h26V10" /><circle cx="24" cy="23.5" r="3" fill="#c09300" stroke="none"/>',
    egg: '<path fill="#f472b6" stroke="none" d="M24 3c9 0 15 16 15 26a15 15 0 0 1-30 0C9 19 15 3 24 3z" /><path d="M11 23l6-4 7 4 7-4 6 4" stroke="#fff" stroke-width="2.5"/><path d="M10 33h28" stroke="#fde047" stroke-width="3"/>',
    cap: '<path fill="currentColor" d="M2 17L24 7l22 10-22 10z"/><path d="M12 23v10q12 9 24 0V23M40 20v15" /><circle cx="40" cy="37" r="3" fill="currentColor"/>',
    hourglass: '<path d="M12 5h24M12 43h24M14 5c0 12 8 15 8 19s-8 7-8 19M34 5c0 12-8 15-8 19s8 7 8 19" stroke-width="2.4"/><path fill="currentColor" stroke="none" d="M18 14h12l-6 8zM15 42q9-14 18 0z" />',
    sun: '<circle cx="24" cy="24" r="11" fill="currentColor"/><path d="M24 3v7M24 38v7M3 24h7M38 24h7M9 9l5 5M34 34l5 5M39 9l-5 5M14 34l-5 5" stroke-width="3"/>',
    gear: '<circle cx="24" cy="24" r="16" stroke-width="7" stroke-dasharray="6 6.55"/><circle cx="24" cy="24" r="11" stroke-width="5"/><circle cx="24" cy="24" r="3" fill="currentColor"/>',
    lantern: '<path d="M24 3v6M18 16q6-12 12 0zM15 17h18l-3 24H18zM24 17v24M18 42h12l-2 4h-8z" />',
    star: '<path d="M24 4Q24 24 42 24Q24 24 24 44Q24 24 6 24Q24 24 24 4Z" fill="currentColor"/>',
    burst: '<path d="M24 4v10M24 34v10M4 24h10M34 24h10M10 10l7 7M31 31l7 7M38 10l-7 7M17 31l-7 7" />',
    pennant: '<path fill="#ce1126" stroke="none" d="M8 5h32L24 44z" /><path d="M6 5h36" />',
    flower: '<circle cx="24" cy="13" r="7" /><circle cx="34" cy="21" r="7" /><circle cx="30" cy="33" r="7" /><circle cx="18" cy="33" r="7" /><circle cx="14" cy="21" r="7" /><circle cx="24" cy="24" r="4" fill="currentColor"/>',
    moon: '<path fill="currentColor" d="M30 5a20 20 0 1 0 13 32A17 17 0 0 1 30 5z"/>',
    balloons: '<ellipse cx="11" cy="17" rx="8" ry="10"/><path d="M11 27q-4 8 13 17" /><ellipse cx="25" cy="10" rx="8" ry="10"/><path d="M25 20q-4 8 -1 24" /><ellipse cx="38" cy="19" rx="8" ry="10"/><path d="M38 29q-4 8 -14 15" />',
    sheep: '<path d="M13 31a7 7 0 0 1 1-13 8 8 0 0 1 14-2 7 7 0 0 1 8 8 7 7 0 0 1-5 11 8 8 0 0 1-12 1 7 7 0 0 1-6-5zM17 36v8M28 36v8M35 19a5 6 0 1 1 5 9" />',
    dome: '<path d="M6 45h36M11 45V34h26v11M11 34C8 21 22 17 24 9c2 8 16 12 13 25M24 9V3M21 45v-6q3-4 6 0v6" />',
    camels: '<path d="M1 44q12-6 24-1t22-3" /><g transform="translate(0 19) scale(.5)"><path d="M6 40l3-13q0-9 8-7 4-10 10 0 6 3 8-2l1-9h7l2 4-5 1-2 12-6 5 1 11M27 31l-2 11M14 29l3 13" stroke-width="2.4"/></g><g transform="translate(23 17) scale(.5)"><path d="M6 40l3-13q0-9 8-7 4-10 10 0 6 3 8-2l1-9h7l2 4-5 1-2 12-6 5 1 11M27 31l-2 11M14 29l3 13" stroke-width="2.4"/></g>',
    pyramids: '<path d="M2 42h44M4 42l14-24 14 24M27 34l8-13 11 21M18 18l4 24" /><circle cx="38" cy="10" r="5" />',
    branch: '<path d="M4 46Q20 34 24 10M17 31q-9 1-12-7 9-2 12 7zM22 21q9 0 12-8-10-1-12 8z" /><circle cx="24" cy="8" r="3" /><circle cx="36" cy="30" r="3" /><circle cx="10" cy="13" r="3" />',
    book: '<path d="M24 12q-8-6-19-3v29q11-3 19 3 8-6 19-3V9q-11-3-19 3v29" />',
    clock: '<circle cx="24" cy="24" r="20" /><path d="M24 11v13l9 6M24 4v3M24 41v3M4 24h3M41 24h3" />',
    palm: '<path d="M24 40q-2-16 4-28M28 12q-12-6-18 4M28 12q-4-10-16-7M28 12q8-9 16-3M28 12q12-1 14 10M4 42q5-5 10 0t10 0 10 0 10 0" />',
    rocket: '<path d="M24 4q12 12 8 30H16Q12 16 24 4zM16 26l-7 12 9-3M32 26l7 12-9-3M21 39l3 7 3-7" /><circle cx="24" cy="19" r="4" />',
  };
  // [اللون، تعليقة اللوجو، رسمة الخلفية، المعلقات، الرسمة تحت]
  const YLH_DECOR = {
    ramadan: ['#e3b45c', 'crescent', 'moon', 'lantern', 0],
    eid_fitr: ['#e3b45c', 'kahk', 'balloons', 'star', 1],
    eid_adha: ['#e3b45c', 'star8', 'sheep', 'star', 1],
    mawlid: ['#4fbf98', 'doll', 'dome', 'lantern', 1],
    hijri_new_year: ['#c9ae6e', 'hilal', 'camels', 'star', 1],
    new_year: ['#e9c46a', 'tag', 'burst', 'burst', 0],
    national_day: ['#d4a84f', 'flag', 'pyramids', 'pennant', 1],
    sham_el_nessim: ['#6fbf78', 'egg', 'branch', 'flower', 1],
    new_semester: ['#5fa8d8', 'cap', 'book', 'star', 1],
    exams: ['#94a3b8', 'hourglass', 'clock', 'star', 0],
    summer_break: ['#eea542', 'sun', 'palm', 'star', 1],
    update: ['#ff5a6a', 'tag', 'rocket', 'star', 0],
    maintenance: ['#e0a93f', 'gear', 'wrench', 'gear', 0],
  };
  function showSeasonDecor(m) {
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', () => applySeasonalMode(m), { once: true }); return; }
    const d = YLH_DECOR[m]; if (!d) return;
    const [color, charm, big, hang, low] = d;
    const now = new Date();
    const tagText = m === 'update' ? (document.documentElement.lang === 'en' ? 'NEW' : 'جديد') : now.getFullYear() + (now.getMonth() > 5 ? 1 : 0);
    const svg = (n, cls, style) => '<svg class="' + (cls || '') + '" style="' + (style || '') + '" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + YLH_ART[n] + '</svg>';
    if (!document.getElementById('ylhDecorCss')) {
      const st = document.createElement('style'); st.id = 'ylhDecorCss';
      st.textContent = `
body{isolation:isolate}
#ylhSeasonDecor,#ylhGarland{position:fixed;inset:0;pointer-events:none;overflow:hidden}
#ylhSeasonDecor{z-index:-1}
#ylhGarland{z-index:121;opacity:.75}
#ylhGarland .big{position:absolute;inset-inline-end:60px;top:62px;width:130px;height:130px;margin:0;stroke-width:.5;fill:currentColor;fill-opacity:.08;opacity:.5}
#ylhGarland .big.low{top:auto;bottom:84px;width:170px;height:170px;inset-inline-end:20px;opacity:.32}
#ylhSeasonDecor .s{position:absolute;width:11px;height:11px;fill:currentColor;opacity:.55}
#ylhGarland .h{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;width:30px}
#ylhGarland i,#ylhCharm i{display:block;width:1px;background:currentColor;opacity:.6}
#ylhGarland svg{width:var(--s);height:var(--s);margin-top:-3px;fill:currentColor;fill-opacity:.15}
#ylhCharm{position:absolute;z-index:122;pointer-events:none;display:flex;flex-direction:column;align-items:center;width:42px;transform-origin:top center;animation:ylhSway 4s ease-in-out infinite alternate;filter:drop-shadow(0 0 5px currentColor)}
#ylhCharm i{height:10px}
#ylhCharm svg{width:42px;height:42px;margin-top:-6px}
@keyframes ylhSway{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
@media(max-width:700px){#ylhGarland .h{display:none}#ylhCharm svg{width:26px;height:26px;margin-top:-4px}#ylhCharm i{height:3px}#ylhGarland .big{inset-inline-end:14px;top:120px;width:84px;height:84px}#ylhGarland .big.low{top:auto;width:96px;height:96px}}
@media(prefers-reduced-motion:reduce){#ylhCharm{animation:none}}
@media print{#ylhSeasonDecor,#ylhGarland,#ylhCharm{display:none}}`;
      document.head.appendChild(st);
    }
    const layer = (id, html) => { const el = document.createElement('div'); el.id = id; el.dir = document.documentElement.dir || 'ltr'; el.setAttribute('aria-hidden', 'true'); el.style.color = color; el.innerHTML = html; document.body.appendChild(el); };
    const drop = (pos, len, size) => '<span class="h" style="' + pos + ';--s:' + size + 'px"><i style="height:' + len + 'px"></i>' + svg(hang) + '</span>';
    layer('ylhSeasonDecor', [[12,22],[30,9],[55,16],[72,7],[88,34],[6,62]].map(p => svg('star', 's', 'left:' + p[0] + '%;top:' + p[1] + '%')).join(''));
    layer('ylhGarland', svg(big, low ? 'big low' : 'big') + drop('inset-inline-end:6px', 90, 40) + drop('inset-inline-start:6px', 150, 34));
    const logo = document.querySelector('.brand-logo, .tb-brand > :first-child, .sb-logo');
    if (!logo) return;
    const host = logo.parentElement;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    const c = document.createElement('span'); c.id = 'ylhCharm'; c.setAttribute('aria-hidden', 'true'); c.style.color = color;
    c.style.left = (logo.offsetLeft + logo.offsetWidth / 2 - 21) + 'px';
    c.style.top = (logo.offsetTop + logo.offsetHeight - 3) + 'px';
    c.innerHTML = '<i></i>' + svg(charm).replace('%T', tagText);
    host.appendChild(c);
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
  // إعادة ضبط الزينة لو اللغة أو عرض الشاشة اتغير
  const redoSeason = () => applySeasonalMode(localStorage.getItem(SEASON_KEY));
  let seasonWidth = window.innerWidth;
  window.addEventListener('resize', () => { if (window.innerWidth !== seasonWidth) { seasonWidth = window.innerWidth; redoSeason(); } });
  new MutationObserver(redoSeason).observe(document.documentElement, { attributeFilter: ['dir', 'lang'] });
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