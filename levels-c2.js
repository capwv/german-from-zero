var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
CURRICULUM.push(
{
 "id": "c2-core",
 "level": "C2",
 "skill": "core",
 "nav": "أساسي: البلاغة والتعابير",
 "title": "البلاغة والتعابير الاصطلاحية",
 "subtitle": "Redewendungen والفروق الدقيقة في المعنى",
 "blocks": [
  { "type": "p", "text": "مستوى C2 مش عن قواعد جديدة، هو عن صقل الأسلوب: التعابير الاصطلاحية (Redewendungen)، الفروق الدقيقة بين الكلمات المتشابهة، والتدريب على تغيير الأسلوب حسب الموقف." },
  { "type": "h", "text": "Redewendungen مشهورة" },
  { "type": "ex", "items": [
   ["Da liegt der Hund begraben.", "دي لبّ المشكلة (حرفيًا: هنا مدفون الكلب)"],
   ["Ich verstehe nur Bahnhof.", "مش فاهم أي حاجة خالص"],
   ["Da steppt der Bär.", "الحفلة هتكون نار"],
   ["Alles in Butter.", "كل حاجة تمام"],
   ["Das ist nicht mein Bier.", "ده مش شغلي/مش مشكلتي"],
   ["Ins Gras beißen.", "يموت (تعبير دارج)"],
   ["Jemandem die Daumen drücken.", "يدعي لحد بالتوفيق"],
   ["Die Katze im Sack kaufen.", "يشتري حاجة من غير ما يشوفها"]
  ]},
  { "type": "h", "text": "فروق دقيقة بين كلمات متشابهة" },
  { "type": "table", "head": ["الكلمة 1", "الكلمة 2", "الفرق"], "rows": [
   ["wissen", "kennen", "wissen = يعرف معلومة. kennen = يعرف شخص/مكان: Ich weiß die Antwort. / Ich kenne Berlin."],
   ["treffen", "sich treffen", "treffen = تقابل حد (بموعد أو صدفة): Ich treffe ihn morgen. / Ich habe ihn zufällig getroffen. sich treffen = تتفقوا وتتقابلوا سوا: Wir treffen uns um 5."],
   ["lernen", "studieren", "lernen = يتعلم أي حاجة. studieren = يدرس في جامعة: Ich lerne Deutsch. / Ich studiere Medizin."],
   ["hören", "zuhören", "hören = يسمع. zuhören = ينصت/يسمع بانتباه: Ich höre Musik. / Hör mir zu!"],
   ["sehen", "ansehen", "sehen = يشوف. ansehen = يتفرج/يبص بتركيز: Ich sehe den Film. / Sieh dir das an!"]
  ]},
  { "type": "h", "text": "تغيير الأسلوب حسب الموقف" },
  { "type": "p", "text": "نفس المعنى بأساليب مختلفة:" },
  { "type": "ex", "items": [
   ["رسمي: Ich möchte Sie darüber informieren, dass ...", "عايز أعلم حضرتك إن ..."],
   ["محايد: Ich sage dir, dass ...", "بقول لك إن ..."],
   ["دارج: Übrigens, weißt du was?", "بالمناسبة، عارف إيه؟"],
   ["عامية: Ey, hör mal!", "يا صاحبي اسمع!"]
  ]},
  { "type": "note", "text": "الـ Partikelverben المعقدة في C2: `rausfinden` (يكتشف)، `reinfallen` (يقع في فخ)، `draufkommen` (يفتكر/يكتشف)، `weiterkommen` (يتقدم). الأفعال دي معناها مش واضح من مكوناتها، لازم تتحفظ." }
 ],
 "quiz": [
  { "q": "`Ich verstehe nur Bahnhof` معناها؟", "options": [{ "text": "فاهم المحطة" }, { "text": "مش فاهم أي حاجة" }, { "text": "رايح المحطة" }, { "text": "بستنى القطار" }], "answer": 1, "explain": "تعبير دارج: الكلام كله عدى من ودني." },
  { "q": "الفرق بين wissen و kennen؟", "options": [{ "text": "مفيش فرق" }, { "text": "wissen للمعلومات، kennen للأشخاص والأماكن" }, { "text": "kennen للمعلومات، wissen للأشخاص" }, { "text": "wissen رسمي أكتر" }], "answer": 1, "explain": "Ich weiß die Antwort vs Ich kenne ihn." },
  { "q": "(ده مش شغلي) بتعبير اصطلاحي؟", "options": [{ "text": "Das ist nicht meine Arbeit." }, { "text": "Das ist nicht mein Bier." }, { "text": "Ich arbeite nicht." }, { "text": "Das gehört mir nicht." }], "answer": 1, "explain": "Das ist nicht mein Bier = مش مشكلتي/مش اختصاصي." },
  { "q": "الفرق بين hören وzuhören؟", "options": [{ "text": "مفيش فرق" }, { "text": "hören = يسمع عام، zuhören = ينصت بانتباه" }, { "text": "zuhören أعلى صوتًا" }, { "text": "hören رسمي" }], "answer": 1, "explain": "Hör mir zu! = اسمعني بتركيز!" },
  { "q": "`Jemandem die Daumen drücken` معناها؟", "options": [{ "text": "يضغط على حد" }, { "text": "يدعي لحد بالتوفيق" }, { "text": "يهدي حد" }, { "text": "يخبط على حد" }], "answer": 1, "explain": "Ich drücke dir die Daumen! = ربنا يوفقك!" }
 ],
 "exercises": [
  { "task": "اكتب ٤ جمل بتعابير اصطلاحية مختلفة من اللي اتعلمناها.", "hint": "اختار اللي عجبك واستخدمه في سياق من حياتك.", "code": "Bei der Prüfung habe ich nur Bahnhof verstanden. Auf der Party steppte der Bär. Ich drücke dir die Daumen für das Vorstellungsgespräch! Das Problem bei der Arbeit ist nicht mein Bier.", "why": "التعابير دي هي اللي بتفرق بين حد (بيتكلم ألماني) وحد (بيفكر بالألماني)." }
 ]
},
{
 "id": "c2-register",
 "level": "C2",
 "skill": "core",
 "nav": "السجل اللغوي: gehoben ومحايد",
 "title": "سجل اللغة: من الفصحى الرسمية للكلام اليومي",
 "subtitle": "gehoben / neutral / umgangssprachlich، وNominalstil مقابل Verbalstil",
 "blocks": [
  { "type": "p", "text": "في C2 المشكلة مش إنك تعرف الكلمة، المشكلة إنك تختار الكلمة اللي تناسب الموقف. نفس المعنى ينفع في خطاب رسمي ويفشل في رسالة لصاحبك، والعكس. الألمان بيسمّوا ده Register (سجل اللغة)، وعندهم ثلاث درجات أساسية." },
  { "type": "table", "head": ["السجل", "فين بيتستخدم", "علامات"], "rows": [
   ["gehoben (رسمي/راقٍ)", "خطاب، محاضرة، مقال أكاديمي، مراسلة رسمية", "أفعال زي erachten وdarlegen وerörtern، جمل اسمية طويلة، Konjunktiv I، «Es sei darauf hingewiesen»"],
   ["neutral (محايد)", "شغل، إيميل عادي، شرح للطلبة", "أفعال مباشرة: sagen, erklären, zeigen, kosten"],
   ["umgangssprachlich (يومي/دارج)", "أصحاب، عيلة، شات", "kriegen, hinkriegen, klarkommen, halt, eben، اختصار حروف الجر: fürs, aufs, nen"]
  ]},
  { "type": "h", "text": "نفس الجملة بثلاث سجلات" },
  { "type": "ex", "items": [
   ["gehoben: Die Inanspruchnahme der Leistung setzt die Vorlage eines Nachweises voraus.", "الاستفادة من الخدمة تفترض تقديم مستند إثبات"],
   ["neutral: Wenn Sie die Leistung nutzen möchten, müssen Sie einen Nachweis vorlegen.", "لو عايز تستخدم الخدمة لازم تقدّم إثبات"],
   ["umgangssprachlich: Wenn du das haben willst, musst du erst mal einen Nachweis zeigen.", "لو عايز الحاجة دي، لازم الأول توريني إثبات"]
  ]},
  { "type": "h", "text": "Nominalstil مقابل Verbalstil" },
  { "type": "p", "text": "اللغة الرسمية بتحوّل الأفعال لأسماء (Nominalstil)، وده اللي بيخلي الجملة طويلة وثقيلة. والتحويل العكسي (Verbalstil) هو أول مهارة تحرير في C2: بتشيل الأسماء الزايدة وبترجّع الفعل." },
  { "type": "table", "head": ["Nominalstil (رسمي ثقيل)", "Verbalstil (أخف وأوضح)"], "rows": [
   ["Nach der Durchführung der Prüfung erfolgt die Bekanntgabe der Ergebnisse.", "Nachdem die Prüfung durchgeführt wurde, werden die Ergebnisse bekannt gegeben."],
   ["Wegen der gestiegenen Kosten war eine Preiserhöhung unumgänglich.", "Weil die Kosten gestiegen sind, mussten wir die Preise erhöhen."],
   ["Die Berücksichtigung Ihrer Bewerbung erfolgt nach Eingang der Unterlagen.", "Ihre Bewerbung wird berücksichtigt, sobald die Unterlagen eingehen."],
   ["Die in der letzten Sitzung beschlossene Erhöhung der Beiträge tritt im Januar in Kraft.", "Die Beiträge werden im Januar erhöht; das hat die letzte Sitzung beschlossen."]
  ]},
  { "type": "h", "text": "أفعال الترقية والتبسيط" },
  { "type": "ex", "items": [
   ["erachten", "يعتبر/يرى (رسمي) — Wir erachten dies als notwendig."],
   ["darlegen", "يعرض/يشرح بالتفصيل — Wie dargelegt, ..."],
   ["erörtern", "يناقش بعمق — Die Frage wurde ausführlich erörtert."],
   ["aufzeigen", "يُبرز/يوضّح — Der Bericht zeigt die Risiken auf."],
   ["gewähren", "يمنح (رسمي) — Ein Rabatt wurde nicht gewährt."],
   ["sich belaufen auf", "يبلغ (مبلغ) — Die Kosten belaufen sich auf 3.000 Euro."]
  ]},
  { "type": "note", "text": "قاعدة عملية: الاسم اللي جاي من فعل (Durchführung, Bekanntgabe, Berücksichtigung) غالبًا بيقدر يتحول لفعل من غير ما يتغير المعنى. أول حاجة تدوّر عليها وقت التحرير: اسم + erfolgt / findet statt / setzt voraus." }
 ],
 "quiz": [
  { "q": "أي جملة في سجل gehoben؟", "options": [{ "text": "Wir erachten die Maßnahme als notwendig." }, { "text": "Wir finden die Sache nötig." }, { "text": "Wir brauchen das halt." }, { "text": "Das Ding ist wichtig." }], "answer": 0, "explain": "erachten فعل فصيح بيحل محل finden، وده علامة gehoben." },
  { "q": "الجملة «Nach der Durchführung der Prüfung erfolgt die Bekanntgabe der Ergebnisse» أسلوبها إيه؟", "options": [{ "text": "Verbalstil" }, { "text": "Nominalstil" }, { "text": "لغة عامية" }, { "text": "سؤال بلاغي" }], "answer": 1, "explain": "أفعال اتحولت لأسماء: Durchführung وBekanntgabe، والفعل الحقيقي بقى erfolgt بس." },
  { "q": "إزاي تحوّل «Wegen der gestiegenen Kosten war eine Preiserhöhung unumgänglich» لأسلوب Verbalstil؟", "options": [{ "text": "Die Kosten sind gestiegen, die Preise wurden erhöht." }, { "text": "Weil die Kosten gestiegen sind, mussten wir die Preise erhöhen." }, { "text": "Es erfolgte eine Preiserhöhung wegen Kosten." }, { "text": "Die Preiserhöhung ist unumgänglich gewesen." }], "answer": 1, "explain": "Wegen + Genitiv بقى جملة سبب بـ weil، والاسم Preiserhöhung بقى فعل erhöhen." },
  { "q": "كلمة «klarkommen» تنتمي لأي سجل؟", "options": [{ "text": "gehoben" }, { "text": "neutral" }, { "text": "umgangssprachlich" }, { "text": "لغة قانونية" }], "answer": 2, "explain": "klarkommen = يتصرف/يتعامل، دارجة. المقابل الرسمي: bewältigen أو zurechtkommen في سياق مهني." },
  { "q": "«Die Kosten belaufen sich auf 3.000 Euro» تعني؟", "options": [{ "text": "التكلفة بتزيد ٣٠٠٠ يورو" }, { "text": "التكلفة تبلغ ٣٠٠٠ يورو" }, { "text": "التكلفة اتخصم منها ٣٠٠٠" }, { "text": "التكلفة مش معروفة" }], "answer": 1, "explain": "sich belaufen auf = يبلغ. صيغة رسمية لـ «Die Kosten sind 3.000 Euro»." },
  { "q": "في مراسلة رسمية، أنهي صيغة تحوّط مناسبة؟", "options": [{ "text": "Es sei darauf hingewiesen, dass die Frist nicht verlängert wird." }, { "text": "Ich sag dir, die Frist läuft ab." }, { "text": "Die Frist ist halt vorbei." }, { "text": "Frist vorbei, Pech." }], "answer": 0, "explain": "Konjunktiv I (sei) + صياغة غير شخصية = تحوّط رسمي، معناها: يُشار إلى أن المدة لن تُمد." }
 ],
 "exercises": [
  { "task": "حوّل الجمل الثلاث دي من Nominalstil لـ Verbalstil.", "hint": "دوّر على الاسم المشتق من فعل، وحوّله لفعل، وغيّر حرف الجر لجملة (weil / nachdem / sobald).", "code": "1) Nach Abschluss des Projekts erfolgt die Auszahlung der Prämie.\n2) Wegen der verspäteten Lieferung war eine Stornierung notwendig.\n3) Die Prüfung der Unterlagen erfolgt nach Eingang derselben.\n\n→ 1) Nachdem das Projekt abgeschlossen wurde, wird die Prämie ausgezahlt.\n→ 2) Weil die Lieferung verspätet war, mussten wir stornieren.\n→ 3) Die Unterlagen werden geprüft, sobald sie eingehen.", "why": "ده نفس اللي بيعمله المحرر في الجرايد: اسم + erfolgt = جملة فيها فاعل وفعل." },
  { "task": "خد الرسالة الدارجة دي واكتبها برسالة رسمية (gehoben) لجهة عمل.", "hint": "شيل halt وkriegen، استخدم sich belaufen auf وerachten وdarlegen، وابدأ بـ Sehr geehrte.", "code": "الدارج: Hey, ich hab die Rechnung gekriegt, aber da stimmt was nicht. Die Summe ist halt viel zu hoch, ich zahl das so nicht.\n\nالرسمي: Sehr geehrte Damen und Herren, ich habe Ihre Rechnung erhalten. Die berechnete Summe erscheint mir jedoch zu hoch; die Positionen lassen sich anhand der Unterlagen nicht nachvollziehen. Ich bitte daher um eine präzisierte Aufstellung, bevor ich die Zahlung veranlasse.", "why": "المعنى واحد، بس في الرسمي بقى فيه: صياغة غير شخصية (erscheint mir), طلب مهذب (ich bitte um)، وتوضيح سبب الامتناع (bevor ich die Zahlung veranlasse)." }
 ]
},
{
 "id": "c2-particles",
 "level": "C2",
 "skill": "core",
 "nav": "أدوات التلميح والسخرية",
 "title": "Modalpartikeln: الطبقة اللي بتغيّر النبرة مش المعنى",
 "subtitle": "doch, ja, mal, halt, wohl, eben — والسخرية والتقليل",
 "blocks": [
  { "type": "p", "text": "أدوات التلميح (Modalpartikeln) كلمات صغيرة مالهاش معنى مستقل، بتغيّر موقف المتكلم من الكلام: بيطمّن، بيتعجب، بيتذمّر، بيقلل من الشأن. لو شيلتها المعنى الأساسي بيفضل زي ما هو، بس الجملة بتبقى جافة أو عدوانية." },
  { "type": "table", "head": ["الأداة", "أثرها", "مثال"], "rows": [
   ["doch", "دعوة ودّية أو تصحيح توقّع", "Komm doch mal vorbei! — تعالى عدّي عليّ بقى"],
   ["ja", "حاجة معروفة أو مفاجأة", "Das ist ja interessant! — ده مثير للاهتمام فعلاً (أو ساخر)"],
   ["mal", "تخفيف الطلب", "Guck mal, ob das stimmt. — بص كده، شوف ده صح"],
   ["halt / eben", "استسلام للأمر الواقع (دارج)", "Das ist halt so. — كده وخلاص"],
   ["wohl", "احتمال أو استنتاج", "Er wird wohl krank sein. — غالبًا هو مريض"],
   ["eigentlich", "سؤال عن الجوهر/إعادة نظر", "Was machst du eigentlich? — إنت بتعمل إيه بالظبط؟"],
   ["ruhig", "إذن مطمئن", "Du kannst das ruhig sagen. — قولها عادي، مفيش مشكلة"],
   ["bloß", "تحذير مشدّد", "Sei bloß vorsichtig! — خليك حذر بالله عليك"]
  ]},
  { "type": "p", "text": "مكانها في الجملة ثابت تقريبًا: بعد الفعل وقبل باقي الجملة (Mittelfeld)، وبتيجي بعد الضمائر. «Ich habe das ja gestern gesagt» — مش «Ja ich habe das gestern gesagt»." },
  { "type": "h", "text": "نفس الجملة بأربع نبرات" },
  { "type": "ex", "items": [
   ["Komm vorbei.", "تعالى (أمر جاف، ممكن يبان زعيق)"],
   ["Komm doch vorbei.", "تعالى بقى (دعوة ودّية)"],
   ["Komm mal vorbei.", "عدّي عليّ في يوم (عرض خفيف)"],
   ["Komm bloß nicht zu spät.", "متتأخرش خالص (تحذير)"]
  ]},
  { "type": "h", "text": "السخرية والتقليل (Ironie und Untertreibung)" },
  { "type": "p", "text": "السخرية في الألماني بتيجي من التعارض بين الكلام والموقف، وأدوات زي ja وwohl وauch هي اللي بتعمل الإشارة. والتقليل (Litotes) بيثبت المعنى بنفيه معكوس: «nicht unproblematisch» معناها فيه مشكلة كبيرة." },
  { "type": "ex", "items": [
   ["Na, das hat ja super geklappt.", "سخرية: فشل تمامًا (حرفيًا: نجحت جامد)"],
   ["Das ist ja eine interessante Lösung.", "سخرية: حل غريب أو فاشل"],
   ["Nicht schlecht!", "إعجاب حقيقي (نفي النقيض = مدح)"],
   ["Das ist nicht ganz unproblematisch.", "فيه مشكلة كبيرة (Litotes)"],
   ["Das Vergnügen war nicht gerade billig.", "كان غالي (نفي النقيض)"],
   ["Du hättest auch früher daran denken können.", "عتاب: كان ممكن تفكر بدري (auch هي إشارة العتاب)"]
  ]},
  { "type": "note", "text": "علامات السخرية في الكتابة: تعبير مدح + تعجب (ja/wohl) + سياق بيقول العكس. في الإيميل الرسمي متستخدمهاش أبدًا: القارئ مش سامع نبرتك، وهيفهمها حرفيًا." }
 ],
 "quiz": [
  { "q": "الـ Modalpartikeln بتغيّر إيه بالظبط؟", "options": [{ "text": "المعنى الأساسي للجملة" }, { "text": "زمن الفعل" }, { "text": "نبرة المتكلم وموقفه" }, { "text": "حالة الإعراب" }] , "answer": 2, "explain": "المحتوى بيفضل زي ما هو؛ اللي بيتغير هو الموقف: ودّ، تحذير، تعجب، استسلام." },
  { "q": "«Komm doch mal vorbei» نبرتها إيه؟", "options": [{ "text": "أمر عسكري" }, { "text": "دعوة ودّية" }, { "text": "تحذير" }, { "text": "سؤال" }] , "answer": 1, "explain": "doch + mal بيخففوا الأمر ويخلوه عرض ودّي مش زعيق." },
  { "q": "«Er wird wohl krank sein» معناها؟", "options": [{ "text": "هو مريض بالتأكيد" }, { "text": "غالبًا هو مريض (استنتاج)" }, { "text": "هو مش مريض" }, { "text": "هو كان مريض" }] , "answer": 1, "explain": "wohl هنا بتفيد الاحتمال المبني على استنتاج، مش اليقين." },
  { "q": "«Das ist nicht ganz unproblematisch» معناها الحقيقي؟", "options": [{ "text": "مفيش أي مشكلة" }, { "text": "فيه مشكلة كبيرة" }, { "text": "مشكلة صغيرة جدًا" }, { "text": "مش عارف" }] , "answer": 1, "explain": "دي Litotes: نفي النقيض بيقوّي المعنى. المقصود إن فيه مشكلة واضحة." },
  { "q": "«Na, das hat ja super geklappt» بتُقال امتى؟", "options": [{ "text": "لما حاجة تنجح فعلًا" }, { "text": "لما حاجة تفشل، بسخرية" }, { "text": "في خطاب رسمي" }, { "text": "لما حد يسأل سؤال" }] , "answer": 1, "explain": "ja + مدح مبالغ فيه + موقف فاشل = سخرية." },
  { "q": "أنهي أداة أنسب لتحذير مشدّد؟", "options": [{ "text": "ruhig" }, { "text": "mal" }, { "text": "bloß" }, { "text": "eigentlich" }] , "answer": 2, "explain": "bloß في الأمر بتعطي تحذير: Sei bloß vorsichtig! وruhig بالعكس بتطمّن." }
 ],
 "exercises": [
  { "task": "ضيف الأداة المناسبة (doch / ja / mal / halt / wohl / bloß) للجمل الأربع، واكتب إيه اللي اتغير في النبرة.", "hint": "اسأل نفسك: أنا بطمّن، بحدّر، بدعي، ولا بستسلم؟", "code": "1) Gib mir das Buch. → Gib mir mal das Buch. (طلب أهدى)\n2) Das war klar. → Das war ja klar. (حاجة معروفة، بنبرة تذمّر)\n3) Sei nicht so frech. → Sei bloß nicht so frech. (تحذير)\n4) Es ist schwierig. → Es ist halt schwierig. (استسلام: كده وخلاص)", "why": "الأداة مش بتضيف معلومة، بتضيف موقف. وفي الكلام اليومي من غيرها الجملة بتبان قاسية." },
  { "task": "الجمل دي فيها سخرية أو تقليل. اكتب المعنى الحقيقي لكل واحدة في سطر.", "hint": "دوّر على التعارض بين الكلام والموقف، أو على نفي النقيض.", "code": "1) Das war ja eine glänzende Idee. → الفكرة كانت فاشلة (سخرية).\n2) Der Preis ist nicht gerade ein Schnäppchen. → السعر غالي.\n3) Das Essen war nicht ungenießbar. → الأكل كان مقبول، مش وحش (تقليل متحفظ).\n4) Du bist ja ein echter Experte. → عتاب/سخرية: بتتكلم من غير ما تعرف.", "why": "لو قريت الكلام حرفيًا هتفهم العكس. في الشغل، السخرية في إيميل مكتوب بتتحول لسوء فهم — اكتبها صريحة." }
 ]
},
{
 "id": "c2-punct",
 "level": "C2",
 "skill": "core",
 "nav": "الترقيم البلاغي والصيغ البلاغية",
 "title": "الترقيم المتقدم والصيغ البلاغية في المقال",
 "subtitle": "Doppelpunkt وSemikolon وGedankenstrich + rhetorische Frage وTrias وChiasmus وAntithese",
 "blocks": [
  { "type": "p", "text": "في C2 الترقيم مش تفصيلة شكلية، هو اللي بيقول للقارئ إزاي يقرأ الجملة: فين يوقف، فين يربط، وفين المفاجأة. والصيغ البلاغية (rhetorische Figuren) هي اللي بتخلي المقال مقنع مش مجرد معلومات مرصوصة." },
  { "type": "h", "text": "النقطتان (Doppelpunkt)" },
  { "type": "p", "text": "بتيجي قبل توضيح أو تعداد أو نتيجة أو اقتباس. في الألماني بعد النقطتين بنبدأ بحرف صغير لو الجملة مكملة، وبحرف كبير لو جملة كاملة مستقلة." },
  { "type": "ex", "items": [
   ["Er hatte nur ein Ziel: die Prüfung zu bestehen.", "كان عنده هدف واحد: ينجح في الامتحان"],
   ["Die Folgen sind eindeutig: höhere Kosten, weniger Personal, mehr Druck.", "النتائج واضحة: تكاليف أعلى، عمالة أقل، ضغط أكبر"],
   ["Sie sagte nur eines: „Ich komme nicht.“", "قالت حاجة واحدة بس: مش جاية"]
  ]},
  { "type": "h", "text": "الفاصلة المنقوطة (Semikolon)" },
  { "type": "p", "text": "بتربط جملتين كاملتين بينهم معنى قريب، وأنت عايز تقول إنهم متصلين من غير ما تستخدم حرف ربط. علامة أسلوب راقٍ في المقال التحليلي: بتدي إيقاع هادي بين جملتين متوازنتين." },
  { "type": "ex", "items": [
   ["Die Lage ist ernst; wir müssen handeln.", "الموقف خطير؛ لازم نتحرك"],
   ["Die einen fordern mehr Kontrolle; die anderen setzen auf Eigenverantwortung.", "فريق بيطالب برقابة أكتر؛ وفريق بيعوّل على المسؤولية الذاتية"],
   ["Der Umsatz stieg um acht Prozent; die Kosten blieben unverändert.", "المبيعات زادت ٨٪؛ التكاليف ما اتغيرتش"]
  ]},
  { "type": "h", "text": "الشرطة (Gedankenstrich) والفاصلة" },
  { "type": "ex", "items": [
   ["Er kam zu spät – wie immer.", "جه متأخر — زي العادة (تعليق جانبي)"],
   ["Das Ergebnis – und das überrascht niemanden – war ernüchternd.", "النتيجة — وده مش مفاجئ لحد — كانت محبطة (اعتراض داخل الجملة)"],
   ["Ich wollte nur helfen, nicht stören.", "كنت عايز أساعد، مش أزعج (الفاصلة قبل النفي بتفصل المعنيين)"]
  ]},
  { "type": "h", "text": "الصيغ البلاغية الأربع الأساسية" },
  { "type": "table", "head": ["الصيغة", "إيه هي", "مثال"], "rows": [
   ["Rhetorische Frage", "سؤال مش مستني إجابة، بيحرّك القارئ", "Wer will schon jeden Tag drei Stunden pendeln?"],
   ["Trias (Dreierfigur)", "ثلاث عناصر متوازية، بتدي قوة وإيقاع", "Wir planen, wir prüfen, wir handeln."],
   ["Chiasmus", "ترتيب متعاكس: أ ب / ب أ", "Die Kunst ist lang, kurz ist das Leben."],
   ["Antithese", "تضاد صريح بين شقين", "Der eine redet, der andere schweigt."]
  ]},
  { "type": "note", "text": "استخدمهم باقتصاد: صيغة واحدة أو اتنين في المقدمة والخاتمة، مش في كل جملة. المقال اللي فيه Trias في كل فقرة بيبان محفوظ مش مكتوب. وقاعدة أمان: الـ Chiasmus لازم يكون الترتيب فيه معاكس فعلاً، مش مجرد جملتين متشابهتين." }
 ],
 "quiz": [
  { "q": "إمتى نستخدم الـ Semikolon؟", "options": [{ "text": "بين جملتين كاملتين بينهم معنى قريب" }, { "text": "قبل التعداد دايمًا" }, { "text": "بدل الفاصلة في أي مكان" }, { "text": "آخر الجملة" }] , "answer": 0, "explain": "Semikolon = جملتان مستقلتان، متوازنتان، والمعنى رابط بينهم." },
  { "q": "في «Er kam zu spät – wie immer» الشرطة بتعمل إيه؟", "options": [{ "text": "بتفتح اقتباس" }, { "text": "بتضيف تعليق جانبي" }, { "text": "بتنهي الجملة" }, { "text": "بتربط سبب بنتيجة" }] , "answer": 1, "explain": "Gedankenstrich بتحط إضافة أو تعليق على هامش الجملة، من غير ما تقطعها." },
  { "q": "أنهي مثال على Rhetorische Frage؟", "options": [{ "text": "Wer will schon jeden Tag drei Stunden pendeln?" }, { "text": "Wir planen, wir prüfen, wir handeln." }, { "text": "Der eine redet, der andere schweigt." }, { "text": "Die Kunst ist lang, kurz ist das Leben." }] , "answer": 0, "explain": "سؤال بلاغي: الإجابة معروفة، والهدف تحريك القارئ مش السؤال الحقيقي." },
  { "q": "«Nicht die Menge überzeugt, sondern die Klarheit» — دي أي صيغة؟", "options": [{ "text": "Trias" }, { "text": "Antithese" }, { "text": "Chiasmus" }, { "text": "Litotes" }] , "answer": 1, "explain": "تضاد صريح بين شقين (nicht ... sondern). الـ Antithese بتبني الحجة على المقابلة." },
  { "q": "«Wir planen, wir prüfen, wir handeln» دي إيه؟", "options": [{ "text": "Trias: ثلاث عناصر متوازية" }, { "text": "Chiasmus" }, { "text": "سؤال بلاغي" }, { "text": "خطأ ترقيم" }] , "answer": 0, "explain": "ثلاث جمل متوازية = Dreierfigur، بتدي إيقاع وحسم في الخاتمة." },
  { "q": "الـ Chiasmus لازم يكون فيه إيه؟", "options": [{ "text": "ثلاث عناصر" }, { "text": "ترتيب متعاكس بين الشقين" }, { "text": "سؤال في آخره" }, { "text": "نفي مزدوج" }] , "answer": 1, "explain": "أ ب / ب أ: «Die Kunst ist lang, kurz ist das Leben». من غير التعاكس مش Chiasmus." }
 ],
 "exercises": [
  { "task": "صحّح الترقيم في الجمل الأربع (نقطتين / فاصلة منقوطة / شرطة).", "hint": "اسأل: ده توضيح؟ (نقطتين) جملتين متوازنتين؟ (فاصلة منقوطة) تعليق جانبي؟ (شرطة)", "code": "1) Er hatte nur ein Ziel die Prüfung zu bestehen.\n   → Er hatte nur ein Ziel: die Prüfung zu bestehen.\n2) Die Lage ist ernst wir müssen handeln.\n   → Die Lage ist ernst; wir müssen handeln.\n3) Das Ergebnis und das überrascht niemanden war ernüchternd.\n   → Das Ergebnis – und das überrascht niemanden – war ernüchternd.\n4) Die Folgen sind eindeutig höhere Kosten, weniger Personal, mehr Druck.\n   → Die Folgen sind eindeutig: höhere Kosten, weniger Personal, mehr Druck.", "why": "الترقيم هنا بيغيّر المعنى: من غير النقطتين التعداد بيتلخبط، ومن غير الفاصلة المنقوطة الجملتين بيبانوا منفصلين." },
  { "task": "اكتب فقرة قصيرة (٣–٤ جمل) عن موضوع «العمل عن بُعد» فيها سؤال بلاغي + Trias + Antithese.", "hint": "ابدأ بسؤال بلاغي، بعدين ثلاثية، واقفل بمقابلة بين شقين.", "code": "Wer möchte nicht selbst entscheiden, wann und wo er arbeitet? Homeoffice bietet Freiheit, spart Zeit und entlastet die Umwelt. Aber Freiheit ohne Grenzen wird zur Belastung: Wer nie abschaltet, arbeitet nicht effizienter, sondern nur länger.", "why": "ده ترتيب مقال C2: سؤال بلاغي يفتح الموضوع، ثلاثية تبني الفكرة، ومقابلة (nicht ... sondern) تقفل الحجة." }
 ]
},
{
 "id": "c2-wordplay",
 "level": "C2",
 "skill": "core",
 "nav": "الظلال والالتباس",
 "title": "الظلال الدلالية والكلمات الملتبسة",
 "subtitle": "Konnotation، التلطيف (Euphemismus)، والكلمات اللي معناها بيتقلب",
 "blocks": [
  { "type": "p", "text": "كلمتان بنفس المعنى القاموسي ممكن تختلف تمامًا في الإحساس اللي بتنقله. الفرق ده اسمه Konnotation (الظل الدلالي)، وهو اللي بيميز كاتب C2: بيختار الكلمة اللي تناسب الموقف مش الكلمة اللي في القاموس بس." },
  { "type": "h", "text": "أزواج بنفس المعنى وظل مختلف" },
  { "type": "table", "head": ["الكلمة", "الظل الدلالي", "الاستخدام"], "rows": [
   ["billig", "رخيص بنبرة سلبية (ممكن يعني رديء)", "Billige Schuhe halten nicht lange."],
   ["günstig", "سعر مناسب، محايد", "Ein günstiger Tarif für Studenten."],
   ["preiswert", "قيمته تستحق سعره (إيجابي)", "Ein preiswertes Angebot."],
   ["schlank", "نحيف بشكل إيجابي/مرغوب", "Sie ist schlank und sportlich."],
   ["dünn", "رفيع، محايد أو سلبي", "Das Papier ist zu dünn."],
   ["mager", "هزيل/قليل، سلبي", "Ein mageres Ergebnis."],
   ["Chef", "مدير، محايد في الكلام اليومي", "Mein Chef ist heute nicht da."],
   ["Vorgesetzter", "الرئيس في العمل، رسمي/قانوني", "Bitte wenden Sie sich an Ihren Vorgesetzten."],
   ["Boss", "نبرة دارجة أو ساخرة", "Der Boss hat entschieden."]
  ]},
  { "type": "h", "text": "التلطيف (Euphemismus)" },
  { "type": "p", "text": "اللغة الرسمية والشركات بتخفف الكلام القاسي بأسماء ناعمة. في C2 لازم تفهم الاسم الناعم وتقدر تقول المعنى الحقيقي، وفي الكتابة الرسمية تعرف امتى تستخدمه وامتى تكون صريح." },
  { "type": "ex", "items": [
   ["Personalabbau / Freisetzung", "تسريح موظفين (حرفيًا: تقليل العمالة / إخلاء السبيل)"],
   ["Sanierung", "إعادة هيكلة، وغالبًا معناها خفض تكاليف وتسريح"],
   ["sozialverträglich", "تسريح تدريجي «بطريقة مقبولة اجتماعيًا»"],
   ["Nullrunde", "صفر زيادة في الأجور"],
   ["Kollateralschaden", "ضحايا مدنيون (تعبير عسكري مخفف)"],
   ["Sondervermögen", "أموال خارج الموازنة (لتجنب سقف الدين)"]
  ]},
  { "type": "h", "text": "كلمات معناها بيتقلب حسب النبرة أو الجنس" },
  { "type": "ex", "items": [
   ["umfahren / umfahren", "يَلُف حول العائق (فعل غير منفصل، النبرة على fahren: Ich umfahre das Hindernis) — أو يدهس/يصطدم (منفصل، النبرة على um: Ich fahre das Hindernis um)."],
   ["übersetzen / übersetzen", "يترجم (غير منفصل) — أو يعبر بالمركب (منفصل: über-setzen). Er übersetzt den Text. / Sie setzen ans andere Ufer über."],
   ["aufheben", "يرفع من الأرض — أو يحتفظ بالشيء — أو يلغي قرارًا. Heb den Schlüssel auf. / Das Urteil wurde aufgehoben."],
   ["das Band / der Band / die Band", "الشريط (das) — المجلد (der) — الفرقة الموسيقية (die)"]
  ]},
  { "type": "note", "text": "قاعدة عملية: الكلمة الملتبسة بتتوضح من السياق أو من النبرة، وفي الكتابة لازم تسدّ اللبس بكلمة زايدة (das Hindernis umfahren مش umfahren لوحدها). والتلطيف في الإيميل الرسمي مقبول، لكن في التقرير اللي بيطلب قرار لازم تقول الرقم الحقيقي." }
 ],
 "quiz": [
  { "q": "أنهي كلمة أظبطها في إعلان لسعر مناسب من غير نبرة سلبية؟", "options": [{ "text": "billig" }, { "text": "günstig" }, { "text": "mager" }, { "text": "dünn" }], "answer": 1, "explain": "günstig محايدة وإيجابية؛ billig بتوحي بالرداءة." },
  { "q": "«Er hat einen mageren Erfolg erzielt» — الظل الدلالي هنا؟", "options": [{ "text": "نجاح كبير" }, { "text": "نجاح ضعيف/قليل" }, { "text": "نجاح مفاجئ" }, { "text": "فشل كامل" }], "answer": 1, "explain": "mager في النتائج معناها قليل/هزيل، مش كبير." },
  { "q": "«Personalabbau» في لغة الشركات معناها الحقيقي؟", "options": [{ "text": "زيادة عدد الموظفين" }, { "text": "تسريح موظفين" }, { "text": "تدريب الموظفين" }, { "text": "تغيير المقر" }], "answer": 1, "explain": "تلطيف شائع لتسريح العمالة، وممكن تظهر كـ Freisetzung أو Sanierung." },
  { "q": "«Ich fahre das Hindernis um» معناها؟", "options": [{ "text": "ألف حول العائق" }, { "text": "أصطدم بالعائق وأوقعه" }, { "text": "أتوقف قبل العائق" }, { "text": "أتجاوز العائق ببطء" }], "answer": 1, "explain": "المنفصل (النبرة على um) معناه يصطدم ويوقع؛ غير المنفصل (النبرة على fahren) معناه يلف حواليه." },
  { "q": "«Die Band» و«der Band» و«das Band» — الفرق؟", "options": [{ "text": "مفيش فرق" }, { "text": "الفرقة الموسيقية / المجلد / الشريط" }, { "text": "الشريط / الفرقة / المجلد" }, { "text": "كلهم بمعنى واحد حسب السياق" }], "answer": 1, "explain": "الجنس بيحدد المعنى: die Band فرقة، der Band مجلد، das Band شريط." },
  { "q": "أنهي جملة تستخدم تلطيفًا؟", "options": [{ "text": "Wir entlassen 200 Mitarbeiter." }, { "text": "Wir bauen 200 Stellen ab." }, { "text": "Durch Sanierung werden 200 Stellen sozialverträglich abgebaut." }, { "text": "200 Leute fliegen raus." }], "answer": 2, "explain": "Sanierung + sozialverträglich + abbauen = تلطيف رسمي؛ الباقي صريح أو دارج." }
 ],
 "exercises": [
  { "task": "اختار الكلمة المناسبة من الزوج، واشرح ليه.", "hint": "اسأل: الكلام لمين؟ إعلان، تقرير، ولا رسالة لصاحبك؟", "code": "1) Das Angebot ist wirklich ______ (billig / preiswert). → preiswert (قيمة مقابل السعر، نبرة إيجابية)\n2) Die Schuhe waren so ______, dass sie nach zwei Wochen kaputt waren. (billig / günstig) → billig (النبرة السلبية مطلوبة هنا)\n3) Bitte wenden Sie sich an Ihren ______ (Chef / Vorgesetzten). → Vorgesetzten (رسمي ومكتوب)\n4) Die Firma hat 300 Stellen ______ (abgebaut / freigesetzt). → freigesetzt (تلطيف رسمي في بيان صحفي)", "why": "نفس المعنى، لكن كل كلمة بتحدد علاقة الكاتب بالقارئ: تلطيف في البيان، صراحة في التحليل." },
  { "task": "الجمل دي فيها كلمة ملتبسة. اكتب صيغة واضحة تمنع اللبس.", "hint": "ضيف المفعول أو غيّر ترتيب الفعل عشان المعنى يبان.", "code": "1) Er hat den Koffer aufgehoben. → Er hat den Koffer vom Boden aufgehoben. (رفعه) / Er hat den Koffer aufbewahrt. (احتفظ به)\n2) Sie hat den Text übersetzt. → واضحة (ترجمت)؛ لو المقصود العبور: Sie ist mit dem Boot übergesetzt.\n3) Das Urteil wurde aufgehoben. → Das Urteil wurde vom Gericht aufgehoben. (أُلغي)\n4) Er umfährt die Baustelle. → Er fährt um die Baustelle herum. (يلف حولها، والمعنى واضح)", "why": "الالتباس في الألماني بيتحل بزيادة كلمة أو تغيير التركيب، مش بتغيير الفعل نفسه." }
 ]
},
{
 "id": "c2-idioms-register",
 "level": "C2",
 "skill": "core",
 "nav": "التعابير حسب السجل",
 "title": "التعابير الاصطلاحية مرتبة حسب السجل",
 "subtitle": "أي تعبير ينفع في مقال، وأي واحد ينفع في شات",
 "blocks": [
  { "type": "p", "text": "المشكلة في التعابير الاصطلاحية مش فهمها، هي إنك تحطها في المكان الصح. نفس التعبير ممكن يبان طبيعي في محادثة وبيبان متكلف أو قليل الأدب في إيميل رسمي. الترتيب هنا حسب السجل، ومع كل تعبير المعنى والاستخدام." },
  { "type": "h", "text": "سجل راقٍ (gehoben / أدبي)" },
  { "type": "ex", "items": [
   ["das Zeitliche segnen", "يموت (فصيح أو ساخر خفيف) — استخدمه في نعي أو مقال، مش في تقرير"],
   ["jemanden in die Schranken weisen", "يرد حدًا لحدوده — Der Vorsitzende wies den Redner in die Schranken."],
   ["die Segel streichen", "يستسلم/ينسحب — Nach zwei Jahren strich die Firma die Segel."],
   ["sein Licht unter den Scheffel stellen", "يخفي مواهبه وقيمته — Du musst dein Licht nicht unter den Scheffel stellen."],
   ["jemandem einen Bärendienst erweisen", "يقدم له خدمة تضره — Mit dem Eingeständnis hast du dir einen Bärendienst erwiesen."],
   ["etwas zu Grabe tragen", "يدفن فكرة أو مشروعًا — Damit wurde das Projekt zu Grabe getragen."]
  ]},
  { "type": "h", "text": "السجل المحايد (يصلح للعمل والدراسة)" },
  { "type": "ex", "items": [
   ["auf dem Laufenden bleiben / halten", "يبقى على علم — Wir halten Sie auf dem Laufenden."],
   ["Bescheid geben", "يبلّغ — Bitte geben Sie uns bis Freitag Bescheid."],
   ["in Frage stellen", "يشكك في — Die Zahlen stellen das Ergebnis in Frage."],
   ["eine Rolle spielen", "يلعب دورًا — Die Kosten spielen hier eine zentrale Rolle."],
   ["den Überblick behalten", "يحتفظ بالصورة الكاملة — Bei so vielen Projekten den Überblick zu behalten, ist schwer."],
   ["Nägel mit Köpfen machen", "يحسم الأمر وينفذ — طابع عملي، مقبول في اجتماعات العمل"]
  ]},
  { "type": "h", "text": "السجل الدارج (مع الأصحاب، مش في العمل الرسمي)" },
  { "type": "ex", "items": [
   ["Bock haben (auf)", "نفسه في — Ich hab keinen Bock auf die Besprechung."],
   ["auf die Nerven gehen", "يزعج — Der Lärm geht mir auf die Nerven."],
   ["im Eimer sein", "خربان/منتهي — Mein Laptop ist im Eimer."],
   ["keinen Plan haben", "مش عنده فكرة — Ich hab keinen Plan, wie das geht."],
   ["auf dem Schlauch stehen", "مش فاهم خالص — Da stehe ich völlig auf dem Schlauch."],
   ["rumhängen", "يتسكع/يقضي الوقت بلا هدف — Wir haben den ganzen Tag rumgehangen."]
  ]},
  { "type": "h", "text": "الفخ الشائع" },
  { "type": "p", "text": "أشهر غلطة في C2: تعبير دارج في نص رسمي، أو تعبير فصيح في شات. الاتنين بيبعتوا رسالة غلط عن الكاتب: الأول بيبان قليل الاحتراف، والتاني بيبان متكلف أو ساخر من غير ما يقصد." },
  { "type": "ex", "items": [
   ["دارج في إيميل رسمي ✗", "Mein Laptop ist im Eimer, ich konnte nicht antworten."],
   ["رسمي صح ✓", "Mein Rechner war defekt; deshalb konnte ich Ihnen nicht antworten."],
   ["فصيح في شات مع صاحب ✗", "Ich gedenke, dein Angebot in Erwägung zu ziehen."],
   ["طبيعي في شات ✓", "Klingt gut, ich überleg's mir."]
  ]},
  { "type": "note", "text": "قاعدة: التعبير الاصطلاحي بيقوّي النص لما يكون في نفس سجل النص. في المقال التحليلي استخدم المحايد والراقي، وفي الإيميل الرسمي المحايد فقط، وفي الشات أي حاجة. ولما تشك، اكتب المعنى الحرفي بدل التعبير: أوضح دايمًا." }
 ],
 "quiz": [
  { "q": "أنهي تعبير يناسب نعيًا أو مقالًا أدبيًا؟", "options": [{ "text": "im Eimer sein" }, { "text": "das Zeitliche segnen" }, { "text": "keinen Bock haben" }, { "text": "rumhängen" }], "answer": 1, "explain": "das Zeitliche segnen تعبير فصيح لمعنى الموت، يناسب النعي والمقال." },
  { "q": "«Du musst dein Licht nicht unter den Scheffel stellen» معناها؟", "options": [{ "text": "مش لازم تشتغل في الضلمة" }, { "text": "متخبيش مواهبك وقيمتك" }, { "text": "مش لازم تدفع كتير" }, { "text": "متتكلمش في الاجتماع" }], "answer": 1, "explain": "تعبير إنجيلي: لا تخفِ نورك. معناه لا تُخفِ ما تستحقه." },
  { "q": "في إيميل رسمي لعميل، أنهي تعبير مقبول؟", "options": [{ "text": "Mein Laptop ist im Eimer." }, { "text": "Wir halten Sie auf dem Laufenden." }, { "text": "Ich hab null Bock." }, { "text": "Das Projekt ist im Eimer." }], "answer": 1, "explain": "auf dem Laufenden halten محايد ومهني، والباقي دارج." },
  { "q": "«Da stehe ich auf dem Schlauch» معناها؟", "options": [{ "text": "أنا واقف على الخرطوم" }, { "text": "مش فاهم خالص" }, { "text": "أنا في مشكلة مالية" }, { "text": "أنا مستعجل" }], "answer": 1, "explain": "تعبير دارج معناه مش فاهم، ومناسبته الكلام اليومي مش التقرير." },
  { "q": "«Jemandem einen Bärendienst erweisen» معناها؟", "options": [{ "text": "تقدم له خدمة كبيرة" }, { "text": "تقدم له خدمة تضره" }, { "text": "تطلب منه خدمة" }, { "text": "ترفض مساعدته" }], "answer": 1, "explain": "الخدمة اللي بتبان مساعدة ونتيجتها ضرر." },
  { "q": "أنهي جملة فيها تعبير في السجل الغلط؟", "options": [{ "text": "Sehr geehrte Damen und Herren, mein Rechner war defekt." }, { "text": "Sehr geehrte Damen und Herren, mein Rechner ist im Eimer." }, { "text": "Wir geben Ihnen bis Freitag Bescheid." }, { "text": "Die Kosten spielen eine zentrale Rolle." }], "answer": 1, "explain": "im Eimer دارج جدًا لجملة رسمية مع عميل؛ الصيغة المهنية: war defekt." }
 ],
 "exercises": [
  { "task": "رتّب التعابير دي في ثلاث مجموعات: راقٍ، محايد، دارج.", "hint": "اسأل: أقدر أقولها في اجتماع عمل مع عميل؟ ولا في مقال؟ ولا في شات بس؟", "code": "die Segel streichen (راقٍ)\nauf dem Laufenden bleiben (محايد)\nkeinen Plan haben (دارج)\nin die Schranken weisen (راقٍ)\nBescheid geben (محايد)\nBock haben (دارج)\netwas zu Grabe tragen (راقٍ)\nden Überblick behalten (محايد)\nauf die Nerven gehen (دارج)", "why": "التصنيف ده هو اللي بيخليك تختار بسرعة وقت الكتابة، بدل ما توقف تسأل نفسك كل مرة." },
  { "task": "حوّل الجملتين الدارجتين لسجل رسمي، والجملة الفصيحة لسجل طبيعي.", "hint": "استبدل التعبير بمعناه الحرفي، وحافظ على نفس المعلومة.", "code": "1) Mein Laptop ist im Eimer, ich hab keinen Plan, wann ich weitermachen kann.\n→ Mein Rechner ist defekt; ich kann derzeit nicht sagen, wann ich weiterarbeiten kann.\n2) Der Typ geht mir tierisch auf die Nerven.\n→ Sein Verhalten empfinde ich als sehr störend.\n3) Ich gedenke, dein Angebot in Erwägung zu ziehen.\n→ Klingt gut, ich überleg's mir.", "why": "التحويل مش ترجمة كلمة بكلمة، هو استبدال التعبير بمعناه في سجل تاني مع الحفاظ على نفس المعلومة." }
 ]
},
{
 "id": "c2-connectors",
 "level": "C2",
 "skill": "core",
 "nav": "روابط الأسلوب الرفيع",
 "title": "روابط الأسلوب الرفيع في الجمل الطويلة",
 "subtitle": "zumal، sofern، gleichwohl، nichtsdestotrotz، indes، insofern، mitnichten",
 "blocks": [
  { "type": "p", "text": "في C2 بتتحكم في الروابط (Konnektoren) اللي بتدي النص نبرة رفيعة، لكن كل واحد منها له وظيفة نحوية مختلفة: بعضها حرف ربط بيبعت الفعل للآخر (zumal، sofern)، وبعضها ظرف بياخد مكانه في الجملة (gleichwohl، indes، nichtsdestotrotz). الغلط في النوع ده بيكسر الجملة فورًا." },
  { "type": "h", "text": "روابط بتبعث الفعل للآخر (subordinierend)" },
  { "type": "table", "head": ["الرابط", "المعنى", "مثال"], "rows": [
   ["zumal", "خصوصًا لأن / خاصة وأن", "Wir müssen handeln, zumal die Frist morgen abläuft."],
   ["sofern", "بشرط أن / إن كان", "Sofern die Mittel bewilligt werden, beginnen wir im Mai."],
   ["insofern (als)", "من هذه الناحية / بمعنى أن", "Das ist insofern problematisch, als die Kosten weiter steigen."],
   ["es sei denn", "إلا إذا", "Wir starten pünktlich, es sei denn, es regnet."]
  ]},
  { "type": "h", "text": "روابط بتيجي ظرف في مكانها (adverbial)" },
  { "type": "table", "head": ["الرابط", "المعنى", "مثال"], "rows": [
   ["gleichwohl", "مع ذلك (راقٍ)", "Die Lage ist schwierig; gleichwohl bleiben wir optimistisch."],
   ["nichtsdestotrotz", "مع ذلك (شائع، أسلوب راقٍ مصطنع أحيانًا)", "Es regnete; nichtsdestotrotz gingen wir spazieren."],
   ["indes / indessen", "في الوقت نفسه / لكن", "Die Verhandlungen stocken; indes wächst der Druck."],
   ["mitnichten", "بأي حال / أبدًا (فصيح أو ساخر)", "Das ist mitnichten der Fall."],
   ["demgegenüber", "بالمقابل", "Die Kosten sinken; demgegenüber steigt der Aufwand."]
  ]},
  { "type": "h", "text": "المقارنة بالسجل العادي" },
  { "type": "ex", "items": [
   ["trotzdem (عادي) → gleichwohl (راقٍ)", "Trotzdem bleiben wir optimistisch. / Gleichwohl bleiben wir optimistisch."],
   ["falls (عادي) → sofern (راقٍ)", "Falls die Mittel bewilligt werden, ... / Sofern die Mittel bewilligt werden, ..."],
   ["denn (عادي) → zumal (راقٍ)", "Wir müssen handeln, denn die Frist läuft ab. / Wir müssen handeln, zumal die Frist morgen abläuft."],
   ["nicht (عادي) → mitnichten (فصيح)", "Das ist nicht der Fall. / Das ist mitnichten der Fall."]
  ]},
  { "type": "note", "text": "قاعدة الوظيفة: بعد zumal وsofern الفعل بيروح لآخر الجملة. بعد gleichwohl وindes وnichtsdestotrotz الجملة عادية والفعل في المكان التاني (Gleichwohl bleiben wir ...). استخدم واحد أو اتنين منهم في النص كله، مش في كل جملة: التكرار بيخلي الأسلوب متكلف." }
 ],
 "quiz": [
  { "q": "أنهي رابط بيبعت الفعل لآخر الجملة؟", "options": [{ "text": "gleichwohl" }, { "text": "zumal" }, { "text": "indes" }, { "text": "nichtsdestotrotz" }], "answer": 1, "explain": "zumal حرف ربط تابع، فالفعل بيتأخر: ..., zumal die Frist morgen abläuft." },
  { "q": "«Sofern die Mittel bewilligt werden, beginnen wir im Mai» معناها؟", "options": [{ "text": "بما أن الميزانية اتوافقت، نبدأ في مايو" }, { "text": "بشرط الموافقة على الميزانية، نبدأ في مايو" }, { "text": "لو الميزانية اتلغت، نبدأ في مايو" }, { "text": "نبدأ في مايو بغض النظر عن الميزانية" }], "answer": 1, "explain": "sofern = بشرط أن، أقرب وأرفع من falls." },
  { "q": "أنهي صيغة صحيحة لـ gleichwohl؟", "options": [{ "text": "Gleichwohl wir bleiben optimistisch." }, { "text": "Gleichwohl bleiben wir optimistisch." }, { "text": "Gleichwohl dass wir optimistisch bleiben." }, { "text": "Gleichwohl zu bleiben optimistisch." }], "answer": 1, "explain": "gleichwohl ظرف، فالفعل في المكان التاني بعده: Gleichwohl bleiben wir ..." },
  { "q": "«Das ist mitnichten der Fall» معناها؟", "options": [{ "text": "ده مش الحالة أبدًا" }, { "text": "ده الحالة غالبًا" }, { "text": "ده ممكن يكون صح" }, { "text": "ده مش مهم" }], "answer": 0, "explain": "mitnichten = بأي حال/أبدًا، أسلوب فصيح لنفي قوي." },
  { "q": "أنهي رابط أنسب: «Die Verhandlungen stocken; ___ wächst der Druck.»", "options": [{ "text": "zumal" }, { "text": "indes" }, { "text": "sofern" }, { "text": "es sei denn" }], "answer": 1, "explain": "indes = في الوقت نفسه/لكن، وبتيجي ظرف بعد الفاصلة المنقوطة." },
  { "q": "«Wir müssen handeln, ___ die Frist morgen abläuft.» — الرابط الصح؟", "options": [{ "text": "gleichwohl" }, { "text": "zumal" }, { "text": "nichtsdestotrotz" }, { "text": "demgegenüber" }], "answer": 1, "explain": "المعنى هنا سبب مقوّي (خصوصًا لأن)، وده عمل zumal." }
 ],
 "exercises": [
  { "task": "اختار الرابط المناسب من القائمة لكل فراغ: zumal / sofern / gleichwohl / indes / mitnichten.", "hint": "حدد الأول: سبب مقوّي؟ شرط؟ مع ذلك؟ في الوقت نفسه؟ نفي قوي؟", "code": "1) Wir verschieben den Termin, ______ zwei Teammitglieder krank sind. → zumal\n2) ______ die Unterlagen vollständig sind, können wir den Antrag bearbeiten. → Sofern\n3) Das Ergebnis war schwach; ______ war die Vorbereitung gründlich. → gleichwohl\n4) Die Preise steigen; ______ sinkt die Nachfrage. → indes\n5) Diese Behauptung ist ______ bewiesen. → mitnichten", "why": "كل رابط بيحمل وظيفة نحوية ومعنى مختلف؛ الاختيار الغلط بيكسر الجملة أو يغيّر المعنى." },
  { "task": "حوّل الجملتين لسجل راقٍ باستخدام الروابط الرفيعة، من غير ما تغيّر المعنى.", "hint": "trotzdem → gleichwohl، falls → sofern، denn → zumal.", "code": "1) Trotzdem haben wir den Vertrag unterschrieben, weil die Frist kurz war.\n→ Gleichwohl haben wir den Vertrag unterschrieben, zumal die Frist kurz war.\n2) Falls die Prüfung bestanden wird, bekommt sie die Stelle. Trotzdem bleibt es unsicher.\n→ Sofern die Prüfung bestanden wird, erhält sie die Stelle; gleichwohl bleibt es unsicher.", "why": "التحويل بيغيّر النبرة مش المعلومة: gleichwohl بدل trotzdem، sofern بدل falls، zumal بدل weil في سياق السبب المقوّي." }
 ]
},
{
 "id": "c2-listen",
 "level": "C2",
 "skill": "listening",
 "nav": "استماع: نقاش فكري",
 "title": "🎧 استماع: نقاش فكري بين خبيرين",
 "subtitle": "سرعة طبيعية، لغة مجردة، وحجج متشابكة",
 "blocks": [
  { "type": "p", "text": "أصعب نوع استماع: نقاش بين خبيرين بيتكلموا بسرعة طبيعية عن موضوع مجرد. المقطع ده نقاش عن مستقبل العمل. اسمعه مرة للفكرة ومرة للتفاصيل." },
  { "type": "dialogue", "lines": [
   { "who": "Moderatorin", "en": "Herr Professor Weber, Sie behaupten in Ihrem neuen Buch, dass die klassische Acht-Stunden-Arbeit dem Ende zugeht. Wie begründen Sie das?", "ar": "أستاذ فيبر، حضرتك بتقول في كتابك الجديد إن الشغل التقليدي ٨ ساعات قرب يخلص. إزاي بتبرر ده؟" },
   { "who": "Prof. Weber", "en": "Nun, die Digitalisierung hat die Grenzen zwischen Arbeit und Freizeit aufgelöst. Man arbeitet überall und jederzeit. Die Frage ist nicht mehr, wo man arbeitet, sondern wie effektiv man ist.", "ar": "بص، الرقمنة خلاص دمجت الحدود بين الشغل والحياة. الواحد بيشتغل في أي مكان وأي وقت. السؤال مش بقى فين بتشتغل، لأ، بقى إزاي بتشتغل بكفاءة." },
   { "who": "Dr. Fischer", "en": "Da muss ich widersprechen. Gerade diese Entgrenzung führt zu Überlastung. Die Menschen brauchen klare Strukturen. Ohne feste Arbeitszeiten steigt die Gefahr von Burnout.", "ar": "هنا لازم أعترض. بالظبط إلغاء الحدود ده بيودي للإرهاق. الناس محتاجة هيكل واضح. من غير مواعيد شغل ثابتة، خطر الاحتراق الوظيفي بيزيد." },
   { "who": "Prof. Weber", "en": "Das ist ein berechtigter Einwand. Aber ich würde entgegenhalten, dass Flexibilität nicht zwangsläufig Überlastung bedeutet. Es kommt darauf an, wie Unternehmen und Mitarbeiter damit umgehen.", "ar": "ده اعتراض في محله. بس أنا هرد بإن المرونة مش لازم معناها إرهاق. الموضوع بيعتمد على إزاي الشركات والموظفين بيتعاملوا معاها." },
   { "who": "Moderatorin", "en": "Gibt es also einen Mittelweg?", "ar": "يبقى فيه حل وسط؟" },
   { "who": "Dr. Fischer", "en": "Ich würde sagen: Ja, aber nur mit klaren Regeln. Vertrauensarbeitszeit funktioniert nur, wenn Erholungsphasen gesetzlich geschützt sind.", "ar": "أنا هقول: أيوه، بس بقواعد واضحة. شغل الثقة بينفع بس لما أوقات الراحة محمية قانونيًا." }
  ]},
  { "type": "h", "text": "مفردات النقاش" },
  { "type": "ex", "items": [
   ["behaupten", "يدعي/يقول بثقة"],
   ["begründen", "يبرر/يدعم بحجة"],
   ["auflösen", "يلغي الحدود بين"],
   ["die Entgrenzung", "إلغاء الحدود"],
   ["der Einwand", "الاعتراض"],
   ["entgegenhalten", "يرد على الاعتراض"],
   ["zwangsläufig", "بالضرورة/حتمي"],
   ["die Vertrauensarbeitszeit", "شغل الثقة (من غير رقابة على المواعيد)"]
  ]},
  { "type": "note", "text": "لاحظ تركيب البروفيسور في الرد: `Ich würde entgegenhalten, dass ...` = (أنا هرد بإن). ده Konjunktiv II في سياق أكاديمي، أشيك من (Ich sage)." }
 ],
 "quiz": [
  { "q": "إيه ادعاء البروفيسور فيبر؟", "options": [{ "text": "الشغل ٨ ساعات هيزيد" }, { "text": "الشغل التقليدي قرب يخلص" }, { "text": "الناس مش بتشتغل كفاية" }, { "text": "الرقمنة وحشة" }], "answer": 1, "explain": "die klassische Acht-Stunden-Arbeit geht dem Ende zu." },
  { "q": "إيه اعتراض دكتور فيشر؟", "options": [{ "text": "الرقمنة غلط" }, { "text": "إلغاء الحدود بيودي للإرهاق" }, { "text": "الناس كسلانة" }, { "text": "الشغل من البيت أحسن" }], "answer": 1, "explain": "Entgrenzung führt zu Überlastung." },
  { "q": "إيه رد البروفيسور فيبر؟", "options": [{ "text": "المرونة مش لازم معناها إرهاق" }, { "text": "الناس لازم تشتغل أكتر" }, { "text": "مفيش حل" }, { "text": "دكتور فيشر غلطان" }], "answer": 0, "explain": "Flexibilität bedeutet nicht zwangsläufig Überlastung." },
  { "q": "إيه الحل الوسط حسب دكتور فيشر؟", "options": [{ "text": "شغل الثقة مع حماية قانونية لأوقات الراحة" }, { "text": "شغل ٨ ساعات ثابت" }, { "text": "شغل من البيت بس" }, { "text": "مفيش حل" }], "answer": 0, "explain": "Vertrauensarbeitszeit + gesetzlich geschützte Erholungsphasen." }
 ],
 "exercises": [
  { "task": "اسمع النقاش واكتب موقف كل طرف في جملتين + رأيك الشخصي في جملتين.", "hint": "Weber: Flexibilität. Fischer: Struktur. Du: ?", "code": "Professor Weber ist für flexible Arbeitszeiten, weil die Digitalisierung alles verändert hat. Dr. Fischer warnt vor Überlastung und fordert klare Strukturen. Ich denke, beide haben recht: Flexibilität ist gut, aber nur mit klaren Regeln.", "why": "فهم النقاشات المتشابكة وتحديد المواقف = C2 استماع." }
 ]
},
{
 "id": "c2-read",
 "level": "C2",
 "skill": "reading",
 "nav": "قراءة: نص فلسفي",
 "title": "📖 قراءة: نص فلسفي عن التكنولوجيا والإنسان",
 "subtitle": "أعلى مستوى قراءة: تجريد وبلاغة",
 "blocks": [
  { "type": "p", "text": "النصوص الفلسفية والأدبية هي أصعب ما تقرأ في أي لغة. النص ده مقتطف من مقال فلسفي عن علاقة الإنسان بالتكنولوجيا. اقرأه ببطء واستمتع باللغة." },
  { "type": "p", "ltr": true, "text": "Die Frage nach dem Wesen der Technik ist keine technische Frage. Sie ist vielmehr eine Frage nach dem Menschen selbst. Denn die Technik ist nicht bloßes Werkzeug, das wir nach Belieben benutzen und weglegen können. Sie ist eine Weise, wie wir die Welt sehen und verstehen. Wer die Technik nur als Mittel betrachtet, verkennt ihre eigentliche Macht: Sie formt unser Denken, bevor wir es merken." },
  { "type": "p", "ltr": true, "text": "Es ist verführerisch zu glauben, wir hätten die Kontrolle. Doch wer genauer hinsieht, erkennt, dass wir längst in einem Geflecht aus Algorithmen, Bildschirmen und Datenströmen leben, das wir nur noch zum Teil durchschauen. Die Frage ist nicht, ob wir die Technik beherrschen, sondern ob wir uns selbst noch beherrschen." },
  { "type": "p", "ltr": true, "text": "Vielleicht liegt die Antwort in einer Haltung, die man als Gelassenheit bezeichnen könnte: die Fähigkeit, die Technik zu nutzen, ohne sich von ihr beherrschen zu lassen. Sie einzusetzen, ohne sich in ihr zu verlieren. Das erfordert nicht weniger als eine neue Form der Aufmerksamkeit - für die Welt, für die anderen und für uns selbst." },
  { "type": "h", "text": "مفردات النص" },
  { "type": "table", "head": ["الكلمة", "معناها", "الكلمة", "معناها"], "rows": [
   ["das Wesen", "الجوهر", "bloß", "مجرد"],
   ["verkennen", "يفشل في إدراك", "verführerisch", "مغري"],
   ["das Geflecht", "الشبكة المتشابكة", "durchschauen", "يفهم حقيقة"],
   ["die Gelassenheit", "الهدوء الداخلي", "sich verlieren", "يضيع نفسه"],
   ["die Aufmerksamkeit", "الانتباه", "erfordern", "يتطلب"]
  ]},
  { "type": "note", "text": "لاحظ الجملة الأخيرة: `Das erfordert nicht weniger als ...` = (ده بيتطلب لا أقل من ...). تركيب بلاغي بيعبر عن أهمية كبيرة بطريقة مقتضبة." }
 ],
 "quiz": [
  { "q": "إيه وجهة نظر الكاتب عن التكنولوجيا؟", "options": [{ "text": "أداة بريئة" }, { "text": "طريقة بنشوف بيها العالم" }, { "text": "شر لازم نتجنبه" }, { "text": "حاجة عادية" }], "answer": 1, "explain": "Sie ist eine Weise, wie wir die Welt sehen und verstehen." },
  { "q": "إيه الخطر الحقيقي حسب النص؟", "options": [{ "text": "التكنولوجيا نفسها" }, { "text": "إننا نفتقد السيطرة على نفسنا" }, { "text": "الحكومات" }, { "text": "الشركات" }], "answer": 1, "explain": "ob wir uns selbst noch beherrschen." },
  { "q": "إيه هي `Gelassenheit` في سياق النص؟", "options": [{ "text": "اللامبالاة" }, { "text": "القدرة على استخدام التكنولوجيا من غير ما نضيع فيها" }, { "text": "الخوف" }, { "text": "السرعة" }], "answer": 1, "explain": "die Technik zu nutzen, ohne sich von ihr beherrschen zu lassen." },
  { "q": "الكاتب بيعتبر السؤال عن التكنولوجيا سؤال عن إيه في الحقيقة؟", "options": [{ "text": "الآلات" }, { "text": "الإنسان نفسه" }, { "text": "المستقبل" }, { "text": "العلم" }], "answer": 1, "explain": "Sie ist eine Frage nach dem Menschen selbst." }
 ],
 "exercises": [
  { "task": "اكتب ٣ جمل تعبر فيها عن رأيك في فكرة النص (هل التكنولوجيا بتشكل تفكيرنا؟).", "hint": "Ich denke / Meiner Ansicht nach / Man könnte argumentieren, dass ...", "code": "Ich denke, der Text hat recht: Die Technik formt unser Denken. Man könnte argumentieren, dass wir noch die Kontrolle haben, aber das stimmt nur zum Teil. Gelassenheit ist wichtig, aber schwer zu erreichen.", "why": "التفاعل مع نص فلسفي وتكوين رأي = C2 قراءة." }
 ]
},
{
 "id": "c2-write",
 "level": "C2",
 "skill": "writing",
 "nav": "كتابة: نص أدبي",
 "title": "✍️ كتابة: النص الأدبي والإبداعي",
 "subtitle": "الكتابة الفنية: بلاغة وأسلوب شخصي",
 "blocks": [
  { "type": "p", "text": "أعلى مستوى كتابة: النص الإبداعي. هنا مفيش قواعد جديدة، فيه حرية أكبر: تلعب باللغة، تستخدم استعارات، وتطور صوتك الشخصي. ده مستوى الكتاب والصحفيين." },
  { "type": "h", "text": "أدوات البلاغة" },
  { "type": "list", "items": [
   "الاستعارة (Metapher): `Die Zeit fließt.` (الوقت بيجري) بدل (الوقت بيمشي بسرعة).",
   "التشبيه (Vergleich): `so stark wie ein Bär` (قوي زي الدب).",
   "المفارقة (Ironie): `Das ist ja großartig!` (بنبرة ساخرة: المعنى الحقيقي إنها فشلت تمامًا).",
   "التكرار البلاغي: `Wir wollen arbeiten. Wir wollen lernen. Wir wollen leben.`",
   "السؤال البلاغي: `Was bleibt uns übrig?` (إيه اللي فاضل لنا؟)"
  ]},
  { "type": "h", "text": "نموذج: فقرة أدبية عن الحنين" },
  { "type": "p", "ltr": true, "text": "Manchmal, wenn der Abend kommt und die Stadt leiser wird, denke ich an Kairo. An die Stimmen auf der Straße, den Geruch von frischem Brot, das Lachen meiner Großmutter. Die Ferne ist ein seltsamer Ort: Sie zeigt dir, was du hattest, erst wenn du es verloren hast. Aber vielleicht ist das auch ein Geschenk. Denn wer weiß, was er vermisst, weiß auch, was er liebt." },
  { "type": "p", "text": "ترجمة النموذج: ساعات، لما المساء بييجي والمدينة بتهدى، بفتكر القاهرة. أصوات الشارع، ريحة العيش الطازة، ضحكة تيتة. البعد مكان غريب: بيوريك إيه اللي كان عندك، بس بعد ما تفقده. بس يمكن ده كمان هدية. لأن اللي عارف إيه اللي بيوحشه، عارف كمان إيه اللي بيحبه." },
  { "type": "note", "text": "الكتابة الأدبية الألمانية بتحب الجمل القصيرة بعد الجمل الطويلة: `Aber vielleicht ist das auch ein Geschenk.` الجملة دي بعد جمل طويلة معقدة بتيجي زي نَفَس عميق." }
 ],
 "quiz": [
  { "q": "إيه الاستعارة في النص؟", "options": [{ "text": "Die Stadt wird leiser." }, { "text": "Die Ferne ist ein seltsamer Ort." }, { "text": "Ich denke an Kairo." }, { "text": "Das Lachen meiner Großmutter." }], "answer": 1, "explain": "البعد مش مكان حرفيًا، استعارة عن الحنين." },
  { "q": "إيه تأثير الجملة القصيرة (Aber vielleicht ist das auch ein Geschenk)؟", "options": [{ "text": "توضيح" }, { "text": "تغيير النبرة وفتح أمل" }, { "text": "تلخيص" }, { "text": "سؤال" }], "answer": 1, "explain": "الجملة القصيرة بعد الطويلة بتغير المزاج بتاع النص." },
  { "q": "إيه الفرق بين Metapher و Vergleich؟", "options": [{ "text": "مفيش فرق" }, { "text": "Metapher بدون wie، Vergleich مع wie" }, { "text": "Vergleich أطول" }, { "text": "Metapher رسمية أكتر" }], "answer": 1, "explain": "Die Ferne IST ein Ort (Metapher) vs so groß WIE ein Haus (Vergleich)." }
 ],
 "exercises": [
  { "task": "اكتب فقرة أدبية قصيرة (٤-٥ جمل) عن ذكرى من طفولتك، باستخدام استعارة واحدة على الأقل.", "hint": "ابدأ بتفصيل حسي (ريحة، صوت، لون).", "code": "Der Sommer in Assiut roch nach Staub und Mangos. Die Hitze war ein Tier, das auf den Straßen lag und nicht weg wollte. Aber abends, wenn der Wind kam, atmete die Stadt wieder. Wir saßen auf dem Balkon und zählten Sterne, als gäbe es nichts anderes zu tun.", "why": "الكتابة الإبداعية تمرين متقدم بيجمع كل اللي اتدربت عليه في المسار." }
 ]
},
{
 "id": "c2-speak",
 "level": "C2",
 "skill": "speaking",
 "nav": "كلام: نقاش فلسفي",
 "title": "🗣️ كلام: نقاش فلسفي وأسلوب متغير",
 "subtitle": "تتكلم بأسلوب مناسب لكل موقف",
 "blocks": [
  { "type": "p", "text": "في C2 المطلوب إنك تتحكم في أسلوبك: تتكلم رسمي مع مدير، دارج مع صاحب، أكاديمي في نقاش، وودي مع طفل. دي أدق مهارات المستوى ده." },
  { "type": "speak", "items": [
   { "en": "Gestatten Sie mir eine Anmerkung.", "ar": "اسمح لي بملاحظة (رسمي جدًا)." },
   { "en": "Ich würde das gerne etwas differenzieren.", "ar": "عايز أفصّل ده أكتر (أكاديمي)." },
   { "en": "Mal ehrlich, so funktioniert das nicht.", "ar": "بصراحة، كده مش بينفع (دارج)." },
   { "en": "Ey, das ist doch Quatsch!", "ar": "يا عم ده كلام فاضي! (عامية مع أصحاب)" },
   { "en": "Man könnte argumentieren, dass ...", "ar": "ممكن نجادل إن ... (أكاديمي)" },
   { "en": "Das ist eine verzwickte Angelegenheit.", "ar": "دي مسألة معقدة (لغة راقية)." },
   { "en": "Kommst du heute Abend rüber?", "ar": "هتعدي عليا النهاردة بالليل؟ (ودي)" },
   { "en": "Wie ich schon sagte ...", "ar": "زي ما قلت قبل كده ..." },
   { "en": "Um es auf den Punkt zu bringen: ...", "ar": "عشان نوصل للب باختصار: ..." },
   { "en": "Das führt uns zu einer grundlegenden Frage.", "ar": "ده بيودينا لسؤال أساسي." }
  ]},
  { "type": "h", "text": "تمرين تغيير الأسلوب" },
  { "type": "p", "text": "قول نفس الفكرة بـ ٣ أساليب مختلفة بصوت عالي: (١) اطلب من مديرك إجازة، (٢) احكي لصاحبك إنك محتاج ترتاح، (٣) ناقش في محاضرة أهمية التوازن بين الشغل والحياة. سجّل صوتك وقارن: هل الأسلوب اتغير فعلًا؟" },
  { "type": "note", "text": "الألمان بيحبوا التحفظ في النقاشات: بدل (Das ist falsch!) قول `Ich würde das etwas differenzieren.` التحفظ مش ضعف، ده ذكاء اجتماعي." }
 ],
 "quiz": [
  { "q": "عايز تقول (ده غلط) بشكل أكاديمي مهذب؟", "options": [{ "text": "Das ist falsch!" }, { "text": "Ich würde das gerne etwas differenzieren." }, { "text": "Quatsch!" }, { "text": "Stimmt nicht!" }], "answer": 1, "explain": "differenzieren = يفصّل/يدقق، بديل مهذب للرفض." },
  { "q": "(عشان نوصل للب باختصار) بالألماني؟", "options": [{ "text": "Kurz gesagt" }, { "text": "Um es auf den Punkt zu bringen" }, { "text": "Also" }, { "text": "Ja" }], "answer": 1, "explain": "auf den Punkt bringen = يوصل للب/الخلاصة." },
  { "q": "أسلوب مناسب مع أصحابك؟", "options": [{ "text": "Gestatten Sie mir eine Anmerkung" }, { "text": "Ey, das ist doch Quatsch!" }, { "text": "Ich möchte darauf hinweisen" }, { "text": "Es ist festzustellen" }], "answer": 1, "explain": "Ey + Quatsch = عامية أصحاب." },
  { "q": "إيه أهم مهارة في C2 شفوي؟", "options": [{ "text": "سرعة الكلام" }, { "text": "تغيير الأسلوب حسب الموقف" }, { "text": "كلمات صعبة" }, { "text": "نطق مثالي" }], "answer": 1, "explain": "التحكم في الأسلوب هو قمة مهارات المستوى ده." }
 ],
 "exercises": [
  { "task": "سجّل صوتك وإنت بتقول نفس الفكرة بـ ٣ أساليب: رسمي، محايد، دارج.", "hint": "الإجازة، الشغل، أو أي موقف من حياتك.", "code": "Formell: Ich würde gerne einen Tag Urlaub nehmen. Neutral: Ich brauche einen Tag frei. Locker: Ich muss mal 'nen Tag Pause machen.", "why": "لو قدرت تغير أسلوبك بسلاسة، مستواك C2 حقيقي." }
 ]
}
);
