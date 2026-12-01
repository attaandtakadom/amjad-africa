 // =========================================================================
    // 1. الدروس الأساسية (الدروس 1 إلى 4)
    // =========================================================================
    const baseLessons = [
        {
        id: "cover",
        tabLabel: "الغلاف",
        isCover: true,
        school: "مدرسة أمجاد أفريقيا - ليبيا - البيضاء",
        subject: "الميكانيكا",
        grade: "الصف الثالث الثانوي",
        bookletTitle: "الباب الأول - كراسة الحلول النموذجية",
        subtitle: "تحليل القوى والحركة والسطوح المائلة - العام الدراسي 2026 - 2027",
        dedication: "إهداء إلى طلبتنا المتميزين",
        botUrl: "https://t.me/amjad_africa2027bot",
        botLabel: "t.me/amjad_africa2027bot",
        footerText: "هذه المذكرة خاصة بطلبة مدرسة أمجاد أفريقيا"
      },
      {
        id: "lesson1",
        tabLabel: "الدرس 1: أساسيات الميكانيكا",
        headerClass: "",
        isCover: true,
        school: "مدرسة أمجاد أفريقيا للتعليم الخاص - ليبيا - البيضاء",
        subject: "الميكانيكا",
        grade: "الصف الثالث الثانوي",
        bookletTitle: "الباب الأول - كراسة الحلول النموذجية",
        dedication: "إهداء إلى طلبتنا المتميزين",
        botUrl: "https://t.me/amjad_africa2027bot",
        botLabel: "t.me/amjad_africa2027bot",
        title: "الدرس الأول: أساسيات الميكانيكا وأنواع القوى",
        subtitle: "شرح مبسط للمفاهيم والقانون الأساسي مع رسم توضيحي ومثال لكل نوع من القوى",
        introSections: [
          {
            badge: "1",
            title: "مفهوم الميكانيكا والقوة",
            blocks: [
              `<div class="concept-box"><strong>الميكانيكا (Mechanics):</strong> فرع من فروع الفيزياء يدرس حركة الأجسام واتزانها والقوى المؤثرة فيها.</div>`,
              `<ul><li><strong>القوة (<span class="math-ltr">F</span>):</strong> مؤثر خارجي يغيّر أو يحاول تغيير حالة الجسم الحركية أو شكله أو اتجاه حركته، وتُقاس بوحدة <strong>النيوتن (<span class="math-ltr">N</span>)</strong>.</li></ul>`,
              `<div class="equation-block">F = m × a &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; 1 N = 1 kg · m/s²</div>`
            ]
          }
        ],
        cardsSection: {
          badge: "2",
          title: "شرح أنواع القوى الأساسية بالرسم والمثال",
          items: [
            {
              title: "أولاً: قوة الوزن (الجاذبية الأرضية)",
              symbolHTML: `<span class="math-ltr">W = m · g</span>`,
              cardClass: "",
              descriptionHTML: `هي قوة جذب الأرض للجسم، وتؤثر دائماً <strong>رأسياً نحو الأسفل</strong> باتجاه مركز الأرض، حيث <span class="math-ltr">m</span> الكتلة (<span class="math-ltr">kg</span>) و <span class="math-ltr">g</span> عجلة الجاذبية الأرضية (<span class="math-ltr">m/s²</span>).`,
              svgHTML: `
                <svg width="215" height="115" viewBox="0 0 215 115" xmlns="http://www.w3.org/2000/svg">
                  <rect x="84" y="18" width="46" height="34" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" />
                  <text x="107" y="40" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e3a8a">m</text>
                  <line x1="107" y1="52" x2="107" y2="96" stroke="#dc2626" stroke-width="2.5" />
                  <polygon points="107,98 101,88 113,88" fill="#dc2626" />
                  <text x="118" y="82" font-size="12" font-weight="bold" fill="#dc2626">W = m·g</text>
                </svg>
              `,
              exampleProblemHTML: `احسب وزن جسم كتلته <span class="math-ltr">m = 5 kg</span> إذا علمت أن عجلة الجاذبية <span class="math-ltr">g = 10 m/s²</span>.`,
              exampleSolutionHTML: `<span class="math-ltr">W = m × g = 5 × 10 = 50 N</span> رأسياً إلى أسفل.`
            },
            {
              title: "ثانياً: قوة الاتصال العمودية",
              symbolHTML: `<span class="math-ltr">R</span> أو <span class="math-ltr">N</span>`,
              cardClass: "",
              descriptionHTML: `هي قوة رد فعل السطح على الجسم الملامس له، وتكون دائماً <strong>عمودية على السطح</strong> نحو الخارج. على سطح أفقي مستوٍ دون قوى رأسية أخرى تساوي <span class="math-ltr">W</span>.`,
              svgHTML: `
                <svg width="215" height="115" viewBox="0 0 215 115" xmlns="http://www.w3.org/2000/svg">
                  <line x1="35" y1="86" x2="180" y2="86" stroke="#334155" stroke-width="3" />
                  <rect x="84" y="52" width="46" height="34" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" />
                  <line x1="107" y1="52" x2="107" y2="16" stroke="#16a34a" stroke-width="2.5" />
                  <polygon points="107,14 101,24 113,24" fill="#16a34a" />
                  <text x="118" y="32" font-size="12" font-weight="bold" fill="#16a34a">R</text>
                </svg>
              `,
              exampleProblemHTML: `صندوق موضوع على طاولة أفقية ووزنه <span class="math-ltr">80 N</span>؛ فما مقدار قوة الاتصال العمودية المؤثرة عليه؟`,
              exampleSolutionHTML: `<span class="math-ltr">R = W = 80 N</span> عمودياً إلى أعلى.`
            },
            {
              title: "ثالثاً: قوة الشد",
              symbolHTML: `<span class="math-ltr">T</span>`,
              cardClass: "",
              descriptionHTML: `هي القوة التي ينقلها خيط أو حبل أو سلك مشدود إلى الجسم المتصل به، وتكون دائماً <strong>في اتجاه سحب الحبل</strong> بعيداً عن الجسم.`,
              svgHTML: `
                <svg width="215" height="115" viewBox="0 0 215 115" xmlns="http://www.w3.org/2000/svg">
                  <rect x="42" y="42" width="44" height="32" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" />
                  <line x1="86" y1="58" x2="170" y2="58" stroke="#7c3aed" stroke-width="2.5" />
                  <polygon points="174,58 164,52 164,64" fill="#7c3aed" />
                  <text x="130" y="46" font-size="12" font-weight="bold" text-anchor="middle" fill="#7c3aed">T (شد)</text>
                </svg>
              `,
              exampleProblemHTML: `يسحب طفل عربة صغيرة بحبل أفقي بقوة شد <span class="math-ltr">T = 25 N</span>؛ ما مقدار القوة المنقولة للعربة عبر الخيط؟`,
              exampleSolutionHTML: `القوة المؤثرة في العربة تساوي <span class="math-ltr">25 N</span> في اتجاه سحب الحبل.`
            },
            {
              title: "رابعاً: قوة الاحتكاك",
              symbolHTML: `<span class="math-ltr">f</span>`,
              cardClass: "",
              descriptionHTML: `هي قوة مقاومة تظهر بين سطحين متلامسين، وتعمل دائماً <strong>في عكس اتجاه الحركة</strong> أو محاولة الحركة، وتُقاس بوحدة <strong>النيوتن (<span class="math-ltr">N</span>)</strong>.`,
              svgHTML: `
                <svg width="215" height="115" viewBox="0 0 215 115" xmlns="http://www.w3.org/2000/svg">
                  <line x1="25" y1="82" x2="190" y2="82" stroke="#334155" stroke-width="3" />
                  <rect x="84" y="48" width="46" height="34" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" />
                  <line x1="130" y1="65" x2="176" y2="65" stroke="#16a34a" stroke-width="2.2" />
                  <polygon points="178,65 169,60 169,70" fill="#16a34a" />
                  <text x="157" y="54" font-size="11" font-weight="bold" fill="#16a34a">حركة</text>
                  <line x1="84" y1="74" x2="34" y2="74" stroke="#d97706" stroke-width="2.4" />
                  <polygon points="32,74 41,69 41,79" fill="#d97706" />
                  <text x="56" y="64" font-size="11" font-weight="bold" text-anchor="middle" fill="#d97706">f</text>
                </svg>
              `,
              exampleProblemHTML: `سُحب صندوق نحو اليمين بقوة <span class="math-ltr">F = 50 N</span> فكانت القوة المحصلة المؤثرة فيه <span class="math-ltr">30 N</span> نحو اليمين؛ ما مقدار قوة الاحتكاك <span class="math-ltr">f</span>؟`,
              exampleSolutionHTML: `بما أن الاحتكاك عكس اتجاه السحب: <span class="math-ltr">f = 50 - 30 = 20 N</span> في اتجاه اليسار.`
            },
            {
              title: "خامساً: قوة الدفع أو السحب",
              symbolHTML: `<span class="math-ltr">F</span>`,
              cardClass: "",
              descriptionHTML: `هي قوة خارجية مباشرة تُؤثَّر على الجسم لدفعه أو جذبه فتُكسبه عجلة أو تغيّر سرعته أو اتجاهه.`,
              svgHTML: `
                <svg width="215" height="115" viewBox="0 0 215 115" xmlns="http://www.w3.org/2000/svg">
                  <line x1="25" y1="88" x2="190" y2="88" stroke="#334155" stroke-width="3" />
                  <rect x="65" y="54" width="46" height="34" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" />
                  <line x1="25" y1="71" x2="62" y2="71" stroke="#0284c7" stroke-width="2.5" />
                  <polygon points="64,71 55,66 55,76" fill="#0284c7" />
                  <text x="44" y="60" font-size="12" font-weight="bold" text-anchor="middle" fill="#0284c7">F (دفع)</text>
                </svg>
              `,
              exampleProblemHTML: `دفع عامل عربة كتلتها <span class="math-ltr">m = 20 kg</span> بقوة أفقية صافية <span class="math-ltr">F = 60 N</span>؛ احسب عجلة العربة.`,
              exampleSolutionHTML: `<span class="math-ltr">a = F / m = 60 / 20 = 3 m/s²</span> في اتجاه الدفع.`
            }
          ]
        },
        footerText: "الدرس الأول: أساسيات الميكانيكا وأنواع القوى"
      },{
        id: "lesson2",
        tabLabel: "الدرس 2: القوى الأفقية والرأسية والمائلة",
        headerClass: "lesson-two-header",
        title: "الدرس الثاني: القوى الأفقية والرأسية والمائلة وتحليلها",
        subtitle: "تصنيف القوى على السطح الأفقي وتحديد القوة التي تحتاج إلى تحليل وشرح طريقة تحليلها بالأمثلة",
        introSections: [
          {
            badge: "1",
            title: "أنواع القوى على السطح الأفقي وأيّها يحتاج إلى تحليل؟",
            blocks: [
              `<div class="concept-box">
                عند دراسة حركة جسم على <strong>سطح أفقي</strong>، نعتمد محورين متعامدين: <strong>محور أفقي (<span class="math-ltr">X</span>)</strong> موازٍ للسطح، و<strong>محور رأسي (<span class="math-ltr">Y</span>)</strong> عمودي على السطح.
              </div>`,
              `<ul>
                <li><strong>1. القوى الأفقية:</strong> تعمل موازية للسطح تماماً (مثل قوة سحب أفقية أو قوة الاحتكاك <span class="math-ltr">f</span>) — <strong>لا تحتاج إلى تحليل</strong> لأنها تقع بالكامل على المحور الأفقي (<span class="math-ltr">X</span>).</li>
                <li><strong>2. القوى الرأسية:</strong> تعمل عمودية على السطح تماماً (مثل قوة الوزن <span class="math-ltr">W</span> وقوة الاتصال العمودية <span class="math-ltr">R</span>) — <strong>لا تحتاج إلى تحليل</strong> لأنها تقع بالكامل على المحور الرأسي (<span class="math-ltr">Y</span>).</li>
                <li><strong>3. القوى المائلة:</strong> تصنع زاوية <span class="math-ltr">θ</span> مع السطح الأفقي أو الرأسي — <strong>هي القوة الوحيدة التي تحتاج إلى تحليل</strong>.</li>
              </ul>`,
              `<div class="highlight-rule">
                <strong>قاعدة ذهبية:</strong> <strong>القوة المائلة</strong> لا تقع على المحور الأفقي ولا الرأسي؛ لذلك <strong>يجب تحليلها</strong> إلى مركبتين متعامدتين (أفقية ورأسية) قبل تطبيق معادلات الحركة أو الاتزان.
              </div>`
            ]
          },
          {
            badge: "2",
            title: "شرح طريقة تحليل القوة المائلة (F)",
            blocks: [
              `<div class="concept-box">
                عند تحليل قوة مائلة مقدارها <span class="math-ltr">F</span> وتميل بزاوية <span class="math-ltr">θ</span> مع الأفقي:
                <br />• <strong>المركبة القريبة (المجاورة للزاوية <span class="math-ltr">θ</span>):</strong> تأخذ جيب التمام <span class="math-ltr">F · cos(θ)</span>.
                <br />• <strong>المركبة البعيدة عن الزاوية <span class="math-ltr">θ</span>:</strong> تأخذ الجيب <span class="math-ltr">F · sin(θ)</span>.
              </div>`,
              `<div class="equation-block">
                F<sub>x</sub> = F · cos(θ) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; F<sub>y</sub> = F · sin(θ)
              </div>`
            ]
          }
        ],
        cardsSection: {
          badge: "3",
          title: "أشكال القوى على السطح الأفقي وأمثلة محلولة على التحليل",
          items: [
            {
              title: "أولاً: القوى الأفقية والرأسية (لا تُحلَّل)",
              symbolHTML: `<span class="math-ltr">θ = 0°</span> أو <span class="math-ltr">90°</span>`,
              cardClass: "",
              descriptionHTML: `تؤثر القوى مباشرة على طول المحور الأفقي (<span class="math-ltr">F , f</span>) أو المحور الرأسي (<span class="math-ltr">R , W</span>)، فتُجمع أو تُطرح مباشرة دون استخدام <span class="math-ltr">sin</span> أو <span class="math-ltr">cos</span>.`,
              svgHTML: `
                <svg width="225" height="125" viewBox="0 0 225 125" xmlns="http://www.w3.org/2000/svg">
                  <line x1="35" y1="84" x2="190" y2="84" stroke="#334155" stroke-width="2.5" />
                  <rect x="88" y="48" width="48" height="36" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" />
                  <line x1="112" y1="48" x2="112" y2="14" stroke="#16a34a" stroke-width="2.2" />
                  <polygon points="112,12 107,21 117,21" fill="#16a34a" />
                  <text x="122" y="23" font-size="11" font-weight="bold" fill="#16a34a">R (رأسية)</text>
                  <line x1="112" y1="84" x2="112" y2="116" stroke="#7c3aed" stroke-width="2.2" />
                  <polygon points="112,118 107,109 117,109" fill="#7c3aed" />
                  <text x="122" y="114" font-size="11" font-weight="bold" fill="#7c3aed">W (رأسية)</text>
                  <line x1="136" y1="66" x2="184" y2="66" stroke="#dc2626" stroke-width="2.2" />
                  <polygon points="186,66 177,61 177,71" fill="#dc2626" />
                  <text x="163" y="57" font-size="11" font-weight="bold" text-anchor="middle" fill="#dc2626">F (أفقية)</text>
                </svg>
              `,
              exampleProblemHTML: `جسم وزنه <span class="math-ltr">W = 60 N</span> موضوع على سطح أفقي أملس، سُحب بقوة أفقية <span class="math-ltr">F = 24 N</span>. هل تحتاج القوى إلى تحليل؟ وما قيمة <span class="math-ltr">R</span>؟`,
              exampleSolutionHTML: `لا تحتاج إلى تحليل لأنها أفقية ورأسية تماماً؛ ويكون <span class="math-ltr">R = W = 60 N</span>، والقوة المسببة للحركة الأفقية <span class="math-ltr">24 N</span>.`
            },
            {
              title: "ثانياً: قوة سحب مائلة لأعلى بزاوية θ (تحتاج إلى تحليل)",
              symbolHTML: `<span class="math-ltr">F<sub>x</sub> = F cosθ , F<sub>y</sub> = F sinθ</span>`,
              cardClass: "alert-card",
              descriptionHTML: `عند سحب جسم بحبل مائل لأعلى بزاوية <span class="math-ltr">θ</span> مع الأفقي، تُحلل القوة إلى مركبة أفقية <span class="math-ltr">F cosθ</span> تحرّك الجسم للأمام، ومركبة رأسية لأعلى <span class="math-ltr">F sinθ</span> تخفف الضغط على السطح فيقل رد الفعل (<span class="math-ltr">R = W - F sinθ</span>).`,
              svgHTML: `
                <svg width="235" height="130" viewBox="0 0 235 130" xmlns="http://www.w3.org/2000/svg">
                  <line x1="20" y1="98" x2="215" y2="98" stroke="#334155" stroke-width="2.5" />
                  <rect x="45" y="64" width="44" height="34" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" />
                  <line x1="89" y1="80" x2="178" y2="80" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="4,3" />
                  <polygon points="180,80 171,76 171,84" fill="#0284c7" />
                  <text x="155" y="93" font-size="11" font-weight="bold" text-anchor="middle" fill="#0284c7">F cosθ</text>
                  <line x1="89" y1="80" x2="89" y2="20" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="4,3" />
                  <polygon points="89,18 85,27 93,27" fill="#16a34a" />
                  <text x="64" y="28" font-size="11" font-weight="bold" text-anchor="middle" fill="#16a34a">F sinθ</text>
                  <line x1="89" y1="80" x2="165" y2="30" stroke="#dc2626" stroke-width="2.6" />
                  <polygon points="168,28 157,30 163,37" fill="#dc2626" />
                  <text x="142" y="25" font-size="12" font-weight="bold" fill="#dc2626">F</text>
                  <path d="M 114 80 A 25 25 0 0 0 110 66" fill="none" stroke="#d97706" stroke-width="1.8" />
                  <text x="122" y="74" font-size="11" font-weight="bold" fill="#d97706">θ</text>
                </svg>
              `,
              exampleProblemHTML: `يُسحب صندوق وزنه <span class="math-ltr">W = 100 N</span> بقوة مائلة لأعلى مقدارها <span class="math-ltr">F = 50 N</span> وتصنع زاوية <span class="math-ltr">θ = 37°</span> مع الأفقي (<span class="math-ltr">cos 37° = 0.8 , sin 37° = 0.6</span>). أوجد المركبتين وقوة الاتصال العمودية <span class="math-ltr">R</span>.`,
              exampleSolutionHTML: `
                المركبة الأفقية: <span class="math-ltr">F<sub>x</sub> = 50 × 0.8 = 40 N</span> (يميناً).
                <br />
                المركبة الرأسية: <span class="math-ltr">F<sub>y</sub> = 50 × 0.6 = 30 N</span> (لأعلى).
                <br />
                للاتزان الرأسي: <span class="math-ltr">R + 30 = 100 &nbsp;⇒&nbsp; R = 70 N</span>.
              `
            },
            {
              title: "ثالثاً: قوة دفع مائلة لأسفل بزاوية θ (تحتاج إلى تحليل)",
              symbolHTML: `<span class="math-ltr">R = W + F sinθ</span>`,
              cardClass: "alert-card",
              descriptionHTML: `عند دفع جسم بقوة مائلة لأسفل بزاوية <span class="math-ltr">θ</span> مع الأفقي، تتجه المركبة الأفقية <span class="math-ltr">F cosθ</span> في اتجاه الحركة، بينما تتجه المركبة الرأسية <span class="math-ltr">F sinθ</span> <strong>لأسفل</strong> فتزيد الضغط على السطح (<span class="math-ltr">R = W + F sinθ</span>).`,
              svgHTML: `
                <svg width="235" height="130" viewBox="0 0 235 130" xmlns="http://www.w3.org/2000/svg">
                  <line x1="20" y1="98" x2="215" y2="98" stroke="#334155" stroke-width="2.5" />
                  <rect x="98" y="64" width="46" height="34" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" />
                  <line x1="34" y1="24" x2="96" y2="63" stroke="#dc2626" stroke-width="2.6" />
                  <polygon points="98,64 92,55 87,62" fill="#dc2626" />
                  <text x="58" y="32" font-size="12" font-weight="bold" fill="#dc2626">F (دفع مائل)</text>
                  <line x1="34" y1="64" x2="96" y2="64" stroke="#0284c7" stroke-width="2" stroke-dasharray="4,3" />
                  <text x="58" y="77" font-size="11" font-weight="bold" fill="#0284c7">F cosθ</text>
                  <line x1="121" y1="98" x2="121" y2="124" stroke="#16a34a" stroke-width="2.2" />
                  <polygon points="121,126 117,118 125,118" fill="#16a34a" />
                  <text x="158" y="120" font-size="11" font-weight="bold" fill="#16a34a">F sinθ (لأسفل)</text>
                  <text x="72" y="58" font-size="11" font-weight="bold" fill="#d97706">θ</text>
                </svg>
              `,
              exampleProblemHTML: `دُفعت عربة وزنها <span class="math-ltr">W = 120 N</span> بقوة مائلة لأسفل مقدارها <span class="math-ltr">F = 40 N</span> وتميل بزاوية <span class="math-ltr">θ = 30°</span> مع الأفقي (<span class="math-ltr">cos 30° = 0.866 , sin 30° = 0.5</span>). احسب قوة الاتصال العمودية <span class="math-ltr">R</span>.`,
              exampleSolutionHTML: `
                المركبة الرأسية لأسفل: <span class="math-ltr">F<sub>y</sub> = 40 × 0.5 = 20 N</span>.
                <br />
                للاتزان الرأسي: <span class="math-ltr">R = W + F<sub>y</sub> = 120 + 20 = 140 N</span>.
              `
            }
          ]
        },
        footerText: "الدرس الثاني: القوى الأفقية والرأسية والمائلة وتحليلها"
      },
      {
        id: "lesson3",
        tabLabel: "الدرس 3: محصلة القوى",
        headerClass: "custom-lesson-header",
        title: "الدرس الثالث: محصلة القوى على خط عمل واحد",
        subtitle: "كيفية إيجاد المحصلة عندما تكون القوى في نفس الاتجاه أو في اتجاهين متعاكسين",
        introSections: [
          {
            badge: "1",
            title: "مفهوم محصلة القوى",
            blocks: [
              `<div class="concept-box"><strong>محصلة القوى (<span class="math-ltr">F<sub>net</sub></span>):</strong> هي قوة واحدة تحل محل عدة قوى مؤثرة في الجسم وتُحدث فيه الأثر الحركي نفسه.</div>`
            ]
          }
        ],
        cardsSection: {
          badge: "2",
          title: "حالات حساب المحصلة بالرسم والمثال",
          items: [
            {
              title: "أولاً: قوتان في نفس الاتجاه (تُجمع)",
              symbolHTML: `<span class="math-ltr">F<sub>net</sub> = F<sub>1</sub> + F<sub>2</sub></span>`,
              cardClass: "",
              descriptionHTML: `إذا أثّرت قوتان في الاتجاه نفسه، تُجمع مقدارهما وتكون المحصلة في نفس الاتجاه.`,
              svgHTML: `
                <svg width="215" height="105" viewBox="0 0 215 105" xmlns="http://www.w3.org/2000/svg">
                  <rect x="30" y="38" width="44" height="30" rx="4" fill="#ede9fe" stroke="#6d28d9" stroke-width="2" />
                  <line x1="74" y1="47" x2="135" y2="47" stroke="#6d28d9" stroke-width="2.4" />
                  <polygon points="137,47 128,42 128,52" fill="#6d28d9" />
                  <text x="106" y="39" font-size="11" font-weight="bold" fill="#6d28d9">F₁</text>
                  <line x1="74" y1="61" x2="180" y2="61" stroke="#0284c7" stroke-width="2.4" />
                  <polygon points="182,61 173,56 173,66" fill="#0284c7" />
                  <text x="130" y="76" font-size="11" font-weight="bold" fill="#0284c7">F₂</text>
                </svg>
              `,
              exampleProblemHTML: `أثّرت قوتان <span class="math-ltr">F<sub>1</sub> = 15 N</span> و <span class="math-ltr">F<sub>2</sub> = 25 N</span> نحو اليمين؛ احسب المحصلة.`,
              exampleSolutionHTML: `<span class="math-ltr">F<sub>net</sub> = 15 + 25 = 40 N</span> نحو اليمين.`
            },
            {
              title: "ثانياً: قوتان في اتجاهين متعاكسين (تُطرح)",
              symbolHTML: `<span class="math-ltr">F<sub>net</sub> = F<sub>1</sub> - F<sub>2</sub></span>`,
              cardClass: "",
              descriptionHTML: `إذا أثّرت قوتان متعاكستان على خط عمل واحد، نطرح مقدار القوة الصغرى من الكبرى وتكون المحصلة في اتجاه القوة الأكبر.`,
              svgHTML: `
                <svg width="215" height="105" viewBox="0 0 215 105" xmlns="http://www.w3.org/2000/svg">
                  <rect x="85" y="38" width="44" height="30" rx="4" fill="#ede9fe" stroke="#6d28d9" stroke-width="2" />
                  <line x1="129" y1="53" x2="186" y2="53" stroke="#16a34a" stroke-width="2.4" />
                  <polygon points="188,53 179,48 179,58" fill="#16a34a" />
                  <text x="158" y="44" font-size="11" font-weight="bold" fill="#16a34a">F₁ (أكبر)</text>
                  <line x1="85" y1="53" x2="36" y2="53" stroke="#dc2626" stroke-width="2.4" />
                  <polygon points="34,53 43,48 43,58" fill="#dc2626" />
                  <text x="58" y="44" font-size="11" font-weight="bold" fill="#dc2626">F₂</text>
                </svg>
              `,
              exampleProblemHTML: `سُحب صندوق نحو اليمين بقوة <span class="math-ltr">F<sub>1</sub> = 45 N</span> وقابلتها قوة احتكاك نحو اليسار <span class="math-ltr">F<sub>2</sub> = 18 N</span>؛ احسب المحصلة.`,
              exampleSolutionHTML: `<span class="math-ltr">F<sub>net</sub> = 45 - 18 = 27 N</span> نحو اليمين (في اتجاه القوة الأكبر).`
            }
          ]
        },
        footerText: "الدرس الثالث: محصلة القوى على خط عمل واحد"
      },
      {
        id: "lesson4",
        tabLabel: "الدرس 4: السطوح المائلة",
        headerClass: "custom-lesson-header",
        title: "الدرس الرابع: السطوح المائلة وتحليل القوى عليها",
        subtitle: "اختيار المحاور الموازية والعمودية على السطح المائل وتحليل الوزن (W) مع الأمثلة",
        introSections: [
          {
            badge: "1",
            title: "كيف نختار المحاور على السطح المائل؟",
            blocks: [
              `<div class="concept-box">
                على <strong>السطح المائل</strong> بزاوية <span class="math-ltr">θ</span> مع الأفقي، لا نستخدم المحاور الأفقية والرأسية العادية، بل نجعل:
                <br />• <strong>المحور الموازي للسطح (<span class="math-ltr">X'</span>):</strong> يمثل اتجاه الحركة أو محاولة الانزلاق (أعلى أو أسفل المستوى المائل).
                <br />• <strong>المحور العمودي على السطح (<span class="math-ltr">Y'</span>):</strong> يمثل الاتجاه العمودي على المستوى المائل (حيث تقع قوة الاتصال العمودية <span class="math-ltr">R</span>).
              </div>`,
              `<div class="highlight-rule">
                <strong>أي قوة تُحلَّل على السطح المائل؟</strong> <strong>قوة الوزن (<span class="math-ltr">W = mg</span>)</strong> لأنها تؤثر رأسياً إلى أسفل فلا تقع على المحور الموازي للسطح ولا على المحور العمودي عليه؛ بينما قوة الاتصال العمودية <span class="math-ltr">R</span> وقوة الاحتكاك <span class="math-ltr">f</span> هما في الأساس موازيان أو عموديان على السطح.
              </div>`,
              `<div class="equation-block">
                W<sub>∥</sub> = W · sin(θ) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; W<sub>⊥</sub> = W · cos(θ)
              </div>`
            ]
          }
        ],
        cardsSection: {
          badge: "2",
          title: "تحليل الوزن على السطح المائل وأمثلة تطبيقية",
          items: [
            {
              title: "أولاً: مركبتا الوزن على المستوى المائل",
              symbolHTML: `<span class="math-ltr">W sinθ , W cosθ</span>`,
              cardClass: "alert-card",
              descriptionHTML: `عندما يميل السطح بزاوية <span class="math-ltr">θ</span> مع الأفقي، فإن الزاوية بين الوزن الرأسي (<span class="math-ltr">W</span>) والعمود على السطح تساوي <span class="math-ltr">θ</span>، فيُحلل الوزن إلى:
              <br />• <strong>مركبة موازية للسطح نحو الأسفل:</strong> <span class="math-ltr">W sin(θ)</span> وتميل بسحب الجسم لأسفل المستوى.
              <br />• <strong>مركبة عمودية على السطح نحو الداخل:</strong> <span class="math-ltr">W cos(θ)</span> وتوازنها قوة الاتصال العمودية (<span class="math-ltr">R = W cosθ</span> على سطح مائل دون قوى رأسية أخرى).`,
              svgHTML: `
                <svg width="235" height="135" viewBox="0 0 235 135" xmlns="http://www.w3.org/2000/svg">
                  <line x1="25" y1="112" x2="210" y2="38" stroke="#334155" stroke-width="3" />
                  <line x1="25" y1="112" x2="95" y2="112" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3" />
                  <text x="64" y="106" font-size="11" font-weight="bold" fill="#d97706">θ</text>
                  <g transform="translate(115, 75) rotate(-21.8)">
                    <rect x="-20" y="-28" width="40" height="28" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" />
                    <line x1="0" y1="-28" x2="0" y2="-62" stroke="#16a34a" stroke-width="2.2" />
                    <polygon points="0,-64 -4,-55 4,-55" fill="#16a34a" />
                    <text x="10" y="-48" font-size="11" font-weight="bold" fill="#16a34a">R</text>
                    <line x1="0" y1="-14" x2="-46" y2="-14" stroke="#0284c7" stroke-width="2" stroke-dasharray="3,2" />
                    <polygon points="-48,-14 -40,-18 -40,-10" fill="#0284c7" />
                    <text x="-34" y="-20" font-size="10" font-weight="bold" fill="#0284c7">W sinθ</text>
                    <line x1="0" y1="-14" x2="0" y2="22" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3,2" />
                    <polygon points="0,24 -4,16 4,16" fill="#7c3aed" />
                    <text x="8" y="18" font-size="10" font-weight="bold" fill="#7c3aed">W cosθ</text>
                  </g>
                  <line x1="115" y1="62" x2="115" y2="124" stroke="#dc2626" stroke-width="2.4" />
                  <polygon points="115,126 110,117 120,117" fill="#dc2626" />
                  <text x="123" y="122" font-size="11" font-weight="bold" fill="#dc2626">W</text>
                </svg>
              `,
              exampleProblemHTML: `جسم وزنه <span class="math-ltr">W = 100 N</span> موضوع على سطح مائل أملس يميل بزاوية <span class="math-ltr">θ = 30°</span> مع الأفقي (<span class="math-ltr">sin 30° = 0.5 , cos 30° = 0.866</span>). احسب مركبتي الوزن وقوة الاتصال العمودية <span class="math-ltr">R</span>.`,
              exampleSolutionHTML: `
                المركبة الموازية للسطح لأسفل: <span class="math-ltr">W<sub>∥</sub> = 100 × 0.5 = 50 N</span>.
                <br />
                المركبة العمودية على السطح: <span class="math-ltr">W<sub>⊥</sub> = 100 × 0.866 = 86.6 N</span>.
                <br />
                قوة الاتصال العمودية: <span class="math-ltr">R = W<sub>⊥</sub> = 86.6 N</span> عمودياً على السطح.
              `
            },
            {
              title: "ثانياً: حركة جسم على سطح مائل خشن (مع الاحتكاك)",
              symbolHTML: `<span class="math-ltr">F<sub>net</sub> = W sinθ - f</span>`,
              cardClass: "",
              descriptionHTML: `إذا انزلق الجسم نحو الأسفل على سطح مائل خشن، فإن <span class="math-ltr">W sin(θ)</span> تسحبه لأسفل المستوى بينما تعمل قوة الاحتكاك <span class="math-ltr">f</span> في عكس اتجاه الحركة (أعلى المستوى).`,
              svgHTML: `
                <svg width="235" height="120" viewBox="0 0 235 120" xmlns="http://www.w3.org/2000/svg">
                  <line x1="25" y1="102" x2="210" y2="32" stroke="#334155" stroke-width="3" />
                  <g transform="translate(115, 68) rotate(-20.5)">
                    <rect x="-20" y="-28" width="40" height="28" rx="3" fill="#ede9fe" stroke="#6d28d9" stroke-width="2" />
                    <line x1="-20" y1="-14" x2="-62" y2="-14" stroke="#0284c7" stroke-width="2.2" />
                    <polygon points="-64,-14 -55,-19 -55,-9" fill="#0284c7" />
                    <text x="-44" y="-21" font-size="10" font-weight="bold" fill="#0284c7">W sinθ</text>
                    <line x1="20" y1="-14" x2="62" y2="-14" stroke="#d97706" stroke-width="2.2" />
                    <polygon points="64,-14 55,-19 55,-9" fill="#d97706" />
                    <text x="42" y="-21" font-size="10" font-weight="bold" fill="#d97706">f</text>
                  </g>
                </svg>
              `,
              exampleProblemHTML: `ينزلق صندوق لأسفل مستوى مائل بمركبة وزن موازية للسطح مقدارها <span class="math-ltr">70 N</span>، فإذا كانت قوة الاحتكاك المعاكسة للحركة <span class="math-ltr">f = 25 N</span>؛ فما مقدار القوة المحصلة المسببة لحركته لأسفل المستوى؟`,
              exampleSolutionHTML: `<span class="math-ltr">F<sub>net</sub> = 70 - 25 = 45 N</span> في اتجاه أسفل المستوى المائل.`
            }
          ]
        },
        footerText: "الدرس الرابع: السطوح المائلة وتحليل القوى عليها"
      }
    ];

