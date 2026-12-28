var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
CURRICULUM.push(
{
 "id": "c1-core",
 "level": "C1",
 "skill": "core",
 "nav": "أساسي: الأسلوب الرسمي",
 "title": "الأسلوب الرسمي والأكاديمي: Nominalstil والمبني للمجهول",
 "subtitle": "لغة الجامعة والشغل الرسمي",
 "blocks": [
  { "type": "p", "text": "في C1 الفرق مش في القواعد الجديدة، الفرق في الأسلوب. اللغة الرسمية والأكاديمية الألمانية ليها ملامح ثابتة: الأسماء بدل الأفعال (Nominalstil)، المبني للمجهول (Passiv)، والتراكيب المعقدة. دي لغة الأبحاث والتقارير والاجتماعات الرسمية." },
  { "type": "h", "text": "Nominalstil: الأسماء بدل الأفعال" },
  { "type": "table", "head": ["عادي (فعل)", "رسمي (اسم)"], "rows": [
   ["Man untersucht die Ursachen.", "die Untersuchung der Ursachen = فحص الأسباب"],
   ["Die Wirtschaft entwickelt sich.", "die Entwicklung der Wirtschaft = تطور الاقتصاد"],
   ["Man hat entschieden.", "die Entscheidung = القرار"],
   ["Wir müssen die Kosten reduzieren.", "die Reduzierung der Kosten = تقليل التكاليف"]
  ]},
  { "type": "ex", "items": [
   ["Die Untersuchung der Ursachen ist notwendig.", "فحص الأسباب ضروري."],
   ["Die Entwicklung der Wirtschaft war positiv.", "تطور الاقتصاد كان إيجابي."],
   ["Nach der Entscheidung gab es Diskussionen.", "بعد القرار كانت فيه مناقشات."]
  ]},
  { "type": "h", "text": "المبني للمجهول (Passiv)" },
  { "type": "p", "text": "المبني للمجهول في الألماني: `werden` + Partizip II. في C1 بنستخدمه أكتر في الكتابة الرسمية عشان نبعد التركيز عن الفاعل:" },
  { "type": "ex", "items": [
   ["Der Bericht wurde geschrieben.", "التقرير اتكتب."],
   ["Es wird untersucht, ob ...", "بيتم فحص إذا كان ..."],
   ["Die Ergebnisse wurden veröffentlicht.", "النتائج اتنشرت."],
   ["Davon wird ausgegangen, dass ...", "بيتم افتراض إن ..."]
  ]},
  { "type": "h", "text": "Redemittel أكاديمية" },
  { "type": "ex", "items": [
   ["Es ist festzustellen, dass ...", "يمكن ملاحظة إن ..."],
   ["Daraus lässt sich schließen, dass ...", "من ده ممكن نستنتج إن ..."],
   ["Es stellt sich die Frage, ob ...", "السؤال المطروح هو: هل ..."],
   ["Dies führt zu der Annahme, dass ...", "ده بيودي للافتراض إن ..."],
   ["Unter Berücksichtigung dieser Aspekte ...", "مع الأخذ في الاعتبار للجوانب دي ..."]
  ]},
  { "type": "note", "text": "المبني للمجهول البديل: `sich lassen` + مصدر: `Das lässt sich nicht vermeiden.` = ده مش ممكن يتجنب. أخف من Passiv وأكثر شيوعًا في الكلام." }
 ],
 "quiz": [
  { "q": "إيه هو الـ Nominalstil؟", "options": [{ "text": "أسلوب الأسماء" }, { "text": "أسلوب الأفعال" }, { "text": "أسلوب الصفات" }, { "text": "أسلوب الضمائر" }], "answer": 0, "explain": "استخدام الأسماء المشتقة من الأفعال بدل الأفعال نفسها." },
  { "q": "حوّل (Man untersucht die Ursachen) لأسلوب رسمي؟", "options": [{ "text": "Die Ursachen werden untersucht." }, { "text": "Die Untersuchung der Ursachen ist notwendig." }, { "text": "Man untersucht sie." }, { "text": "Untersuchen Sie die Ursachen!" }], "answer": 1, "explain": "Nominalstil: الفعل بقى اسم (Untersuchung)." },
  { "q": "(التقرير اتكتب) بالألماني؟", "options": [{ "text": "Der Bericht hat geschrieben." }, { "text": "Der Bericht wurde geschrieben." }, { "text": "Der Bericht wird schreiben." }, { "text": "Der Bericht schreibt." }], "answer": 1, "explain": "Passiv ماضي: wurde + Partizip II." },
  { "q": "إيه البديل الأخف للـ Passiv في الكلام؟", "options": [{ "text": "sein + zu" }, { "text": "sich lassen + مصدر" }, { "text": "haben + Partizip" }, { "text": "werden + مصدر" }], "answer": 1, "explain": "Das lässt sich nicht vermeiden = مش ممكن يتجنب." },
  { "q": "(من ده ممكن نستنتج إن) بالألماني؟", "options": [{ "text": "Man denkt" }, { "text": "Daraus lässt sich schließen, dass ..." }, { "text": "Ich schließe" }, { "text": "Das ist so" }], "answer": 1, "explain": "Daraus lässt sich schließen = استنتاج أكاديمي." }
 ],
 "exercises": [
  { "task": "حوّل ٣ جمل عادية لأسلوب رسمي (Nominalstil أو Passiv): Man analysiert die Daten. / Wir diskutieren die Ergebnisse. / Man plant ein neues Projekt.", "hint": "die Analyse, die Diskussion, die Planung.", "code": "Die Analyse der Daten wird durchgeführt. Die Diskussion der Ergebnisse findet statt. Die Planung eines neuen Projekts ist im Gange.", "why": "التحويل ده هو الفرق بين لغة الطالب ولغة الباحث." }
 ]
},
{
 "id": "c1-fvg-1",
 "level": "C1",
 "skill": "core",
 "nav": "Funktionsverbgefüge",
 "title": "🏛️ تراكيب الاسم + الفعل: in Frage stellen",
 "subtitle": "اللغة الرسمية بتبني معناها من اسم + فعل ثابت",
 "blocks": [
  { "type": "p", "text": "في الألماني الرسمي فيه تراكيب ثابتة من اسم + فعل، معناها مش مجموع الكلمتين: `in Frage stellen` مش (تحط في سؤال)، معناها (تشكك في). دي اسمها Funktionsverbgefüge، وهي من أقوى علامات الأسلوب الرسمي والمهني." },
  { "type": "h", "text": "أهم التراكيب في الشغل" },
  { "type": "table", "head": ["التركيب", "المعنى", "مثال"], "rows": [
   ["in Frage stellen", "يشكك في", "Die Ergebnisse stellen die Theorie in Frage."],
   ["zur Verfügung stellen", "يتيح / يوفر", "Die Firma stellt uns die Daten zur Verfügung."],
   ["in Betracht ziehen", "يضع في الاعتبار", "Wir ziehen eine Verlängerung in Betracht."],
   ["eine Entscheidung treffen", "يتخذ قرارًا", "Der Vorstand hat eine Entscheidung getroffen."],
   ["Kritik üben an + Dat", "ينتقد", "Er übt Kritik an dem Plan."],
   ["in Anspruch nehmen", "يستفيد من / يستخدم", "Ich nehme Ihr Angebot gern in Anspruch."],
   ["zur Kenntnis nehmen", "يُعلم بـ / يطّلع على", "Wir haben Ihren Brief zur Kenntnis genommen."],
   ["in Kraft treten", "يسري", "Der Vertrag tritt am 1. Januar in Kraft."],
   ["außer Kraft setzen", "يلغي", "Die neue Regel setzt die alte außer Kraft."],
   ["Rücksicht nehmen auf + Akk", "يراعي", "Wir nehmen Rücksicht auf Ihre Situation."],
   ["Bezug nehmen auf + Akk", "يشير إلى", "Ich nehme Bezug auf Ihr Schreiben vom 3. Mai."],
   ["Anwendung finden", "يُطبَّق", "Die Regel findet hier keine Anwendung."]
  ]},
  { "type": "note", "text": "الاسم في التركيب ثابت: مش بنغير حرف الجر ولا الاسم. `in Frage stellen` دايمًا، مش `in die Frage stellen`. ولو حابب تغير الزمن، الفعل هو اللي بيتصرف: `stellt ... in Frage` / `stellte ... in Frage` / `hat ... in Frage gestellt`." },
  { "type": "h", "text": "مكان الاسم في الجملة" },
  { "type": "ex", "items": [
   ["Die Kommission stellt die bisherigen Annahmen in Frage.", "اللجنة بتشكك في الافتراضات السابقة."],
   ["Der Betrieb stellt den Mitarbeitern die Software zur Verfügung.", "الشركة بتوفر للموظفين البرنامج."],
   ["Wir haben die Beschwerde zur Kenntnis genommen und geprüft.", "اطّلعنا على الشكوى وراجعناها."],
   ["Die Regelung tritt zum 1. März außer Kraft.", "اللائحة بتتلغي من أول مارس."],
   ["Ich nehme Bezug auf unser Gespräch vom Montag.", "بشير إلى محادثتنا يوم الاتنين. (افتتاحية إيميل رسمي)"]
  ]},
  { "type": "note", "text": "ليه بتستخدمها؟ لأنها أقصر وأكثر رسمية من الجملة الكلامية. `Wir haben entschieden` ← `Wir haben eine Entscheidung getroffen`. لكن خد بالك: الإفراط فيها بيخلي النص بيروقراطي وجاف. جملة أو اتنين في الفقرة كفاية." },
  { "type": "h", "text": "البديل الكلامي" },
  { "type": "table", "head": ["رسمي", "كلامي"], "rows": [
   ["eine Entscheidung treffen", "entscheiden"],
   ["Kritik üben an", "kritisieren"],
   ["zur Verfügung stellen", "geben / anbieten"],
   ["in Betracht ziehen", "erwägen / überlegen"],
   ["Anwendung finden", "angewendet werden"],
   ["in Anspruch nehmen", "nutzen"]
  ]}
 ],
 "quiz": [
  { "q": "إيه معنى (in Frage stellen)؟", "options": [{ "text": "يسأل سؤال" }, { "text": "يشكك في" }, { "text": "يجاوب" }, { "text": "يستفسر" }], "answer": 1, "explain": "in Frage stellen = يشكك في صحة حاجة." },
  { "q": "أكمل: Die Firma stellt uns die Daten zur ___.", "options": [{ "text": "Verfügung" }, { "text": "Verfügen" }, { "text": "verfügbar" }, { "text": "Verfügtheit" }], "answer": 0, "explain": "zur Verfügung stellen = يوفر." },
  { "q": "أكمل: Wir ziehen eine Verlängerung in ___.", "options": [{ "text": "Betracht" }, { "text": "Betrachten" }, { "text": "Betrachtung" }, { "text": "betrachtet" }], "answer": 0, "explain": "in Betracht ziehen = يضع في الاعتبار." },
  { "q": "أكمل: Der Vertrag ___ am 1. Januar in Kraft.", "options": [{ "text": "tritt" }, { "text": "stellt" }, { "text": "nimmt" }, { "text": "übt" }], "answer": 0, "explain": "in Kraft treten = يسري. الفعل treten." },
  { "q": "أنهي تركيب معناه (ينتقد)؟", "options": [{ "text": "Kritik üben an" }, { "text": "Kritik nehmen" }, { "text": "Kritik stellen" }, { "text": "Kritik treten" }], "answer": 0, "explain": "Kritik üben an + Dativ = ينتقد." },
  { "q": "إيه البديل الكلامي لـ (eine Entscheidung treffen)؟", "options": [{ "text": "entscheiden" }, { "text": "entschließen" }, { "text": "beschließen lassen" }, { "text": "entscheidend" }], "answer": 0, "explain": "entscheiden = يقرر، وهي الصيغة الكلامية." }
 ],
 "exercises": [
  { "task": "حوّل للرسمي: (1) Die Firma gibt uns die Daten. (2) Wir überlegen eine Verlängerung. (3) Er kritisiert den Plan. (4) Das Gesetz gilt ab Januar.", "hint": "zur Verfügung stellen / in Betracht ziehen / Kritik üben an / in Kraft treten.", "code": "Die Firma stellt uns die Daten zur Verfügung. · Wir ziehen eine Verlängerung in Betracht. · Er übt Kritik an dem Plan. · Das Gesetz tritt im Januar in Kraft.", "why": "التحويل ده هو اللي بيخلي الإيميل الرسمي يبان مكتوب بألماني مؤسسي." },
  { "task": "اكتب ٣ جمل رسمية عن شغلك فيهم ٣ تراكيب من الجدول.", "hint": "Bezug nehmen auf / zur Kenntnis nehmen / Rücksicht nehmen auf.", "code": "Ich nehme Bezug auf Ihre E-Mail vom Montag. Wir haben Ihre Anmerkungen zur Kenntnis genommen. Wir nehmen Rücksicht auf Ihre Terminwünsche.", "why": "التلاتة دول هما الافتتاحية والرد والمجاملة في الإيميل الرسمي." }
 ]
},
{
 "id": "c1-satz-1",
 "level": "C1",
 "skill": "core",
 "nav": "الجمل المركبة: indem و sofern",
 "title": "🧱 الجمل المركبة المتقدمة: indem, sofern, es sei denn",
 "subtitle": "روابط بتديك دقة في السبب والشرط والطريقة",
 "blocks": [
  { "type": "p", "text": "في C1 مش بس بتوصل جملتين، بتحدد نوع العلاقة بينهم بدقة: هل ده شرط؟ طريقة؟ استثناء؟ الروابط دي بتخلي النص دقيق، وهي اللي بتفرق بين نص طالب ونص باحث أو موظف كبير." },
  { "type": "h", "text": "الطريقة: indem" },
  { "type": "ex", "items": [
   ["Er verbesserte das Ergebnis, indem er die Daten neu prüfte.", "حسّن النتيجة عن طريق إنه راجع البيانات من جديد."],
   ["Man lernt eine Sprache, indem man sie täglich benutzt.", "الواحد بيتعلم لغة عن طريق إنه يستخدمها كل يوم."],
   ["Die Firma spart Kosten, indem sie Prozesse automatisiert.", "الشركة بتوفر تكاليف عن طريق أتمتة العمليات."]
  ]},
  { "type": "note", "text": "`indem` = عن طريق أن (الطريقة). الفعل في آخر الجملة التابعة. ولو الفاعل واحد في الجملتين، ممكن تستخدم `durch` + اسم أو `dadurch, dass ...`: `Dadurch, dass er die Daten prüfte, verbesserte er das Ergebnis.`" },
  { "type": "h", "text": "الشرط: sofern / falls / es sei denn" },
  { "type": "table", "head": ["الرابط", "المعنى", "مثال"], "rows": [
   ["sofern", "بشرط أن", "Sofern die Daten vorliegen, können wir starten."],
   ["falls", "في حال", "Falls es Probleme gibt, rufen Sie mich an."],
   ["es sei denn", "إلا إذا", "Wir starten morgen, es sei denn, es regnet."],
   ["unter der Bedingung, dass", "بشرط أن", "Wir zahlen, unter der Bedingung, dass die Ware geprüft ist."],
   ["andernfalls", "وإلا", "Die Frist endet am Freitag; andernfalls verfällt der Anspruch."]
  ]},
  { "type": "note", "text": "`es sei denn` تركيب ثابت: بعدها الجملة عادية (مش الفعل في الآخر بالضرورة): `..., es sei denn, es regnet.` وفي الرسمي بتيجي `es sei denn, dass ...`." },
  { "type": "h", "text": "الاستثناء والتنازل: wenngleich / obgleich / auch wenn" },
  { "type": "ex", "items": [
   ["Wenngleich die Kosten gestiegen sind, bleibt das Projekt rentabel.", "مع إن التكاليف زادت، المشروع لسه مربح."],
   ["Obgleich die Daten fehlen, können wir eine Tendenz erkennen.", "رغم إن البيانات ناقصة، نقدر نشوف اتجاه."],
   ["Auch wenn das Ergebnis gut ist, gibt es Verbesserungspotenzial.", "حتى لو النتيجة كويسة، فيه مجال للتحسين."]
  ]},
  { "type": "h", "text": "الزمن المتقدم: nachdem + Plusquamperfekt" },
  { "type": "ex", "items": [
   ["Nachdem wir die Daten geprüft hatten, haben wir den Bericht geschrieben.", "بعد ما راجعنا البيانات، كتبنا التقرير. (hatten + Partizip II)"],
   ["Nachdem der Vertrag unterschrieben worden war, begann die Zusammenarbeit.", "بعد ما العقد اتوقّع، بدأ التعاون."],
   ["Bevor die Entscheidung getroffen wird, müssen alle Zahlen vorliegen.", "قبل ما القرار يتاخد، لازم كل الأرقام تكون موجودة."]
  ]},
  { "type": "note", "text": "القاعدة الذهبية للترتيب: كل الروابط التابعة (indem, sofern, falls, wenngleich, obgleich, nachdem, bevor) بترمي الفعل في آخر الجملة. الاستثناء الوحيد: `es sei denn` بعدها ترتيب عادي، و`andernfalls` ظرف بياخد الفعل بعده." }
 ],
 "quiz": [
  { "q": "إيه معنى (indem)؟", "options": [{ "text": "بسبب" }, { "text": "عن طريق أن" }, { "text": "رغم أن" }, { "text": "بعد أن" }], "answer": 1, "explain": "indem = الطريقة/الوسيلة." },
  { "q": "أكمل: Er verbesserte das Ergebnis, ___ er die Daten neu prüfte.", "options": [{ "text": "indem" }, { "text": "sofern" }, { "text": "falls" }, { "text": "denn" }], "answer": 0, "explain": "الطريقة ← indem، والفعل في الآخر." },
  { "q": "إيه معنى (sofern)؟", "options": [{ "text": "بشرط أن" }, { "text": "بعد أن" }, { "text": "لأن" }, { "text": "بدل أن" }], "answer": 0, "explain": "sofern = بشرط أن." },
  { "q": "أكمل: Wir starten morgen, es sei ___, es regnet.", "options": [{ "text": "denn" }, { "text": "dass" }, { "text": "wenn" }, { "text": "ob" }], "answer": 0, "explain": "es sei denn = إلا إذا." },
  { "q": "أكمل: Nachdem wir die Daten geprüft ___, haben wir den Bericht geschrieben.", "options": [{ "text": "haben" }, { "text": "hatten" }, { "text": "hatten gehabt" }, { "text": "prüften" }], "answer": 1, "explain": "nachdem + Plusquamperfekt: geprüft hatten." },
  { "q": "إيه الفرق بين (wenngleich) و(indem)؟", "options": [{ "text": "مفيش فرق" }, { "text": "wenngleich = رغم أن، indem = عن طريق أن" }, { "text": "wenngleich = شرط" }, { "text": "indem = سبب" }], "answer": 1, "explain": "التنازل مقابل الطريقة." }
 ],
 "exercises": [
  { "task": "اربط بالرابط المطلوب: (1) Er spart Zeit. Er benutzt den Zug. (indem) (2) Wir fangen an. Die Daten sind da. (sofern) (3) Wir kommen. Es regnet nicht. (es sei denn)", "hint": "كلهم تابعة والفعل في الآخر، ما عدا es sei denn.", "code": "Er spart Zeit, indem er den Zug benutzt. · Sofern die Daten da sind, fangen wir an. · Wir kommen, es sei denn, es regnet.", "why": "التلاتة دول بيغطوا الطريقة والشرط والاستثناء." },
  { "task": "اكتب فقرة ٤ جمل عن قرار شغل فيها indem وsofern وجملة nachdem.", "hint": "nachdem + Plusquamperfekt.", "code": "Nachdem wir die Kosten geprüft hatten, haben wir entschieden. Wir sparen Zeit, indem wir die Prozesse automatisieren. Sofern die Qualität gleich bleibt, machen wir weiter. Andernfalls prüfen wir andere Anbieter.", "why": "التركيب ده هو هيكل الفقرة التحليلية في C1." }
 ]
},
{
 "id": "c1-hedge-1",
 "level": "C1",
 "skill": "core",
 "nav": "التحوط: dürfte و es lässt sich",
 "title": "🎯 لغة التحوط: إزاي تقول حاجة من غير ما تلزم نفسك",
 "subtitle": "أهم مهارة في الكتابة الأكاديمية والرسمية",
 "blocks": [
  { "type": "p", "text": "في البحث والتقرير الرسمي، الكلام القاطع خطر: لو قلت (الأسعار هتزيد) ومكنتش، خسرت مصداقيتك. عشان كده الألماني الأكاديمي مليان تحوط (Hedging): (يُتوقع)، (لا يُستبعد)، (يبدو إن). دي مش ضعف، دي دقة." },
  { "type": "h", "text": "الأفعال المساعدة للتحوط" },
  { "type": "table", "head": ["الصيغة", "المعنى", "مثال"], "rows": [
   ["dürfte / dürften", "يُتوقع أن", "Die Kosten dürften weiter steigen."],
   ["es ist davon auszugehen, dass", "من المتوقع أن", "Es ist davon auszugehen, dass die Nachfrage steigt."],
   ["es lässt sich festhalten, dass", "يمكن القول إن", "Es lässt sich festhalten, dass das Projekt erfolgreich war."],
   ["es scheint, dass / als ob", "يبدو أن", "Es scheint, dass die Daten unvollständig sind."],
   ["es ist nicht auszuschließen, dass", "لا يُستبعد أن", "Es ist nicht auszuschließen, dass es Verzögerungen gibt."],
   ["es ist anzunehmen, dass", "يُفترض أن", "Es ist anzunehmen, dass die Preise stabil bleiben."]
  ]},
  { "type": "h", "text": "الظروف والقيود" },
  { "type": "list", "items": [
   "`vermutlich` / `wahrscheinlich` (على الأرجح): Das ist vermutlich der Grund.",
   "`möglicherweise` / `eventuell` (من المحتمل): Das könnte möglicherweise teurer werden.",
   "`unter Umständen` (في بعض الظروف): Das ist unter Umständen sinnvoll.",
   "`in der Regel` / `tendenziell` (في الغالب/بشكل عام): Kunden reagieren in der Regel schnell.",
   "`teilweise` / `überwiegend` (جزئيًا/في الأغلب): Die Ergebnisse sind teilweise widersprüchlich.",
   "`bis zu` (حتى): Die Wartezeit beträgt bis zu drei Wochen."
  ]},
  { "type": "h", "text": "Konjunktiv II للتحوط" },
  { "type": "ex", "items": [
   ["Das wäre eine mögliche Lösung.", "دي هتبقى حل محتمل."],
   ["Eine Erhöhung wäre aus unserer Sicht nicht sinnvoll.", "الزيادة من وجهة نظرنا مش هتبقى منطقية."],
   ["Es wäre denkbar, den Prozess zu verkürzen.", "هيبقى ممكن نفكر في تقصير العملية."],
   ["Wir würden vorschlagen, den Termin zu verschieben.", "كنا هنقترح تأجيل الميعاد."]
  ]},
  { "type": "note", "text": "قاعدة عملية: في التقرير، خلّي الجملة القاطعة واحدة بس (النتيجة الأساسية)، ولفّ الباقي بتحوط. والتحوط الزيادة بيدفن المعنى: `Es könnte möglicherweise eventuell sein, dass ...` دي جملة ملهاش قيمة. واحدة كفاية." },
  { "type": "ex", "items": [
   ["Die Ergebnisse deuten darauf hin, dass die Maßnahme wirkt.", "النتائج بتشير إن الإجراء فعّال."],
   ["Zusammenfassend lässt sich sagen, dass die Ziele teilweise erreicht wurden.", "الخلاصة إن الأهداف اتحققت جزئيًا."],
   ["Aus den Daten geht hervor, dass die Nachfrage saisonal schwankt.", "من البيانات بيبان إن الطلب بيتغير موسميًا."],
   ["Es ist zu prüfen, ob die Frist eingehalten werden kann.", "لازم نتحقق إذا كان ممكن الالتزام بالمهلة."]
  ]}
 ],
 "quiz": [
  { "q": "إيه معنى (Die Kosten dürften steigen)؟", "options": [{ "text": "التكاليف هتزيد أكيد" }, { "text": "يُتوقع إن التكاليف تزيد" }, { "text": "التكاليف زادت" }, { "text": "التكاليف مش هتزيد" }], "answer": 1, "explain": "dürfte = تحوط: يُتوقع." },
  { "q": "أكمل: Es ist davon ___, dass die Nachfrage steigt.", "options": [{ "text": "auszugehen" }, { "text": "ausgehen" }, { "text": "ausgegangen" }, { "text": "zu ausgehen" }], "answer": 0, "explain": "es ist davon auszugehen, dass = من المتوقع أن." },
  { "q": "(لا يُستبعد أن) بالألماني؟", "options": [{ "text": "Es ist nicht auszuschließen, dass ..." }, { "text": "Es ist nicht zu schließen, dass ..." }, { "text": "Es schließt nicht, dass ..." }, { "text": "Nicht ausgeschlossen ist ..." }], "answer": 0, "explain": "sich ausschließen lassen ← es ist nicht auszuschließen." },
  { "q": "أنهي جملة تحوط مناسبة لتقرير؟", "options": [{ "text": "Die Zahlen sind falsch." }, { "text": "Die Ergebnisse deuten darauf hin, dass die Maßnahme wirkt." }, { "text": "Alle wissen das." }, { "text": "Das ist Unsinn." }], "answer": 1, "explain": "deuten darauf hin = تشير إلى، صيغة أكاديمية." },
  { "q": "إيه الغلط في (Es könnte möglicherweise eventuell sein, dass ...)؟", "options": [{ "text": "مفيش غلط" }, { "text": "تحوط زيادة بيدفن المعنى" }, { "text": "قواعد غلط" }, { "text": "عامية" }], "answer": 1, "explain": "واحدة كفاية: واحدة تحوط واحدة بس في الجملة." },
  { "q": "أكمل: ___ der Daten geht hervor, dass die Nachfrage schwankt.", "options": [{ "text": "Aus" }, { "text": "Von" }, { "text": "Mit" }, { "text": "Bei" }], "answer": 0, "explain": "aus den Daten geht hervor = من البيانات بيبان." }
 ],
 "exercises": [
  { "task": "حوّل الجمل القاطعة لصيغة تحوط: (1) Die Preise steigen. (2) Das Projekt ist erfolgreich. (3) Es gibt Verzögerungen.", "hint": "dürfte / es lässt sich festhalten / es ist nicht auszuschließen.", "code": "Die Preise dürften steigen. · Es lässt sich festhalten, dass das Projekt erfolgreich ist. · Es ist nicht auszuschließen, dass es Verzögerungen gibt.", "why": "التحوط هو الفرق بين رأي وتقرير." },
  { "task": "اكتب ٤ جمل من تقرير خيالي عن مبيعات، فيهم تحوطين وظرف واحد (teilweise أو in der Regel).", "hint": "deuten darauf hin / dürfte / teilweise.", "code": "Die Zahlen deuten darauf hin, dass die Nachfrage steigt. Die Kosten dürften in der Regel stabil bleiben. Die Ergebnisse sind teilweise widersprüchlich. Es ist davon auszugehen, dass sich der Trend fortsetzt.", "why": "الأربعة دول هيكل فقرة نتائج كاملة." }
 ]
},
{
 "id": "c1-konj1-1",
 "level": "C1",
 "skill": "core",
 "nav": "النقل العلمي: Konjunktiv I",
 "title": "📰 النقل في التقارير والدراسات",
 "subtitle": "إزاي تنقل نتائج دراسة من غير ما تتبناها",
 "blocks": [
  { "type": "p", "text": "في B2 خدت أساس الكلام المنقول. في C1 المشكلة مختلفة: بتقرا دراسة أو تقرير وعايز تنقل نتيجته من غير ما تقول إنها حقيقتك. الألماني الأكاديمي بيستخدم `Konjunktiv I` عشان يبعد نفسه عن الكلام: (الدراسة بتقول إن ...) مش (الحقيقة إن ...)." },
  { "type": "h", "text": "أشكال سريعة للمراجعة" },
  { "type": "table", "head": ["الفعل", "er/sie/es", "sie (جمع)"], "rows": [
   ["sein", "sei", "seien"],
   ["haben", "habe", "hätten (للوضوح)"],
   ["werden", "werde", "würden (للوضوح)"],
   ["können", "könne", "könnten (للوضوح)"],
   ["steigen", "steige", "stiegen (للوضوح)"],
   ["sich lassen", "lasse sich", "ließen sich (للوضوح)"]
  ]},
  { "type": "note", "text": "قاعدة الوضوح اللي اتعلمتها في B2 بتشتغل هنا أكتر: لو صيغة Konjunktiv I للجمع متطابقة مع المضارع (steigen, haben, werden, können)، بناخد Konjunktiv II (stiegen, hätten, würden, könnten) عشان القارئ يفرّق بين النقل والحقيقة." },
  { "type": "h", "text": "أفعال وعبارات النقل في الدراسات" },
  { "type": "table", "head": ["العبارة", "المعنى", "مثال"], "rows": [
   ["Die Studie ergab, dass ...", "الدراسة أثبتت إن", "Die Studie ergab, dass die Nachfrage höher sei als erwartet."],
   ["Der Bericht stellt fest, ...", "التقرير بيقرر إن", "Der Bericht stellt fest, die Zahlen seien gestiegen."],
   ["Die Forscher betonen, ...", "الباحثون بيأكدوا إن", "Die Forscher betonen, die Ergebnisse ließen sich reproduzieren."],
   ["Das Ministerium teilte mit, ...", "الوزارة أعلنت إن", "Das Ministerium teilte mit, es seien keine Mittel vorhanden."],
   ["Es heißt, ...", "بيقولوا إن", "Es heißt, der Termin werde verschoben."],
   ["Dem Bericht zufolge ...", "حسب التقرير", "Dem Bericht zufolge sei die Lage stabil."],
   ["Laut Studie ...", "حسب الدراسة", "Laut Studie sind die Kosten gestiegen."]
  ]},
  { "type": "note", "text": "فرق مهم: `laut` و`zufolge` ممكن بعدهم مؤشر عادي (sind, ist)، لكن `dem Bericht zufolge` في الأكاديمي بيفضل بعده Konjunktiv I عشان النقل يبقى واضح. و`Es heißt` دايمًا Konjunktiv I." },
  { "type": "h", "text": "النقل اللي مش بياخد Konjunktiv I" },
  { "type": "ex", "items": [
   ["Die Daten legen nahe, dass die Maßnahme wirksam ist.", "البيانات بتشير إن الإجراء فعّال. (legen nahe + مؤشر عادي)"],
   ["Die Ergebnisse zeigen, dass die These zutrifft.", "النتائج بتوضح إن الفرضية صح. (zeigen + مؤشر)"],
   ["Aus den Zahlen geht hervor, dass die Nachfrage saisonal schwankt.", "من الأرقام بيبان إن الطلب بيتغير موسميًا."]
  ]},
  { "type": "note", "text": "ليه؟ لأن الأفعال دي (zeigen, belegen, legen nahe, hervorgehen aus) بتقول إن النتيجة مؤكدة بالأدلة، مش منقولة عن حد. الـ Konjunktiv I للحاجات اللي جاية من مصدر، والأفعال دي بتقول إن المصدر هو الدليل نفسه." },
  { "type": "ex", "items": [
   ["Der Bericht stellt fest, die Zahl der Bewerbungen sei um 12 Prozent gestiegen.", "التقرير بيقرر إن عدد التقديمات زاد ١٢٪."],
   ["Die Kommission betont, die Frist könne verlängert werden.", "اللجنة بتأكد إن المهلة ممكن تتمد."],
   ["Es heißt, die Verhandlungen würden nächste Woche fortgesetzt.", "بيقولوا إن المفاوضات هتستمر الأسبوع الجاي."],
   ["Dem Bericht zufolge seien die Kosten vor allem durch die Logistik gestiegen.", "حسب التقرير، التكاليف زادت أساسًا بسبب اللوجستيات."]
  ]}
 ],
 "quiz": [
  { "q": "أكمل: Der Bericht stellt fest, die Zahlen ___ gestiegen.", "options": [{ "text": "sind" }, { "text": "seien" }, { "text": "wären" }, { "text": "sein" }], "answer": 1, "explain": "نقل من مصدر ← Konjunktiv I: seien." },
  { "q": "أكمل: Die Forscher betonen, die Ergebnisse ___ sich reproduzieren.", "options": [{ "text": "lassen" }, { "text": "ließen" }, { "text": "lassen würden" }, { "text": "gelassen" }], "answer": 1, "explain": "lassen في الجمع شكلها زي المضارع، فبناخد Konjunktiv II: ließen." },
  { "q": "أكمل: Es ___, der Termin werde verschoben.", "options": [{ "text": "heißt" }, { "text": "sagt" }, { "text": "spricht" }, { "text": "meint" }], "answer": 0, "explain": "Es heißt = بيقولوا/يُقال، وبعدها Konjunktiv I." },
  { "q": "أنهي عبارة بتاخد مؤشر عادي لأنها بتشير لدليل؟", "options": [{ "text": "Der Bericht stellt fest, ..." }, { "text": "Die Daten legen nahe, dass ..." }, { "text": "Es heißt, ..." }, { "text": "Dem Bericht zufolge ..." }], "answer": 1, "explain": "legen nahe + dass + مؤشر، لأن الدليل هو اللي بيثبت." },
  { "q": "إيه معنى (Dem Bericht zufolge)?", "options": [{ "text": "بسبب التقرير" }, { "text": "حسب التقرير" }, { "text": "ضد التقرير" }, { "text": "بدون التقرير" }], "answer": 1, "explain": "zufolge = حسب/وفقًا لـ." },
  { "q": "ليه بنستخدم Konjunktiv I في التقارير؟", "options": [{ "text": "لأنه أسهل" }, { "text": "عشان نبعد نفسنا عن الكلام ونبين إنه منقول" }, { "text": "لأنه أقدم" }, { "text": "لأنه رسمي بس" }], "answer": 1, "explain": "Konjunktiv I = مسافة من الكلام المنقول." }
 ],
 "exercises": [
  { "task": "انقل الجمل دي بأسلوب تقرير: (1) «Die Kosten sind um 10 Prozent gestiegen», sagt der Bericht. (2) «Die Frist kann verlängert werden», betont die Kommission. (3) «Es gibt keine Mittel», teilte das Ministerium mit.", "hint": "sein/werden/können في Konjunktiv I، وخد بالك من الوضوح.", "code": "Der Bericht stellt fest, die Kosten seien um 10 Prozent gestiegen. · Die Kommission betont, die Frist könne verlängert werden. · Das Ministerium teilte mit, es gebe keine Mittel.", "why": "ده بالظبط أسلوب نقل النتائج في أي تقرير أو ورقة بحثية." },
  { "task": "اكتب ٣ جمل من تقرير خيالي: جملة نقل بـ Konjunktiv I، جملة بدليل بمؤشر عادي، وجملة بـ es heißt.", "hint": "Der Bericht stellt fest / Die Daten zeigen / Es heißt.", "code": "Der Bericht stellt fest, die Nachfrage sei gestiegen. Die Daten zeigen, dass die Maßnahme wirkt. Es heißt, das Projekt werde verlängert.", "why": "التلاتة دول بيفرقوا بين (منقول) و(مُثبت) و(شائع) — وده الفرق بين تقرير محترف وتقرير ضعيف." }
 ]
},
{
 "id": "c1-np-1",
 "level": "C1",
 "skill": "core",
 "nav": "المجموعة الاسمية الطويلة",
 "title": "🧱 المجموعة الاسمية الطويلة: die von der Kommission beschlossenen Maßnahmen",
 "subtitle": "إزاي تقرا وتكتب اسم وراه ٨ كلمات وصف",
 "blocks": [
  { "type": "p", "text": "أصعب حاجة في القراءة الأكاديمية الألمانية: اسم واحد وراه وصف طويل جدًا قبل ما تكمّل الجملة. `die in der letzten Woche von der Kommission beschlossenen Maßnahmen` — الاسم هو Maßnahmen، وكل اللي قبله وصف. لو مسكت الطريقة، القراءة بتفتح." },
  { "type": "h", "text": "إزاي تفك التركيب" },
  { "type": "list", "items": [
   "اقرا من الآخر: الاسم الأساسي هو آخر كلمة.",
   "بعد كده اطلع للوصف: الصفة (beschlossenen) + الفاعل (von der Kommission) + الزمن (in der letzten Woche).",
   "حوّلها لجملة في دماغك: «Die Kommission hat in der letzten Woche Maßnahmen beschlossen.»",
   "لو الاسم جاي بعد حرف جر، الحالة بتتحدد من الحرف: `wegen der in der letzten Woche beschlossenen Maßnahmen`."
  ]},
  { "type": "table", "head": ["التركيب المختصر", "الجملة الأصلية"], "rows": [
   ["die von der Regierung angekündigte Reform", "Die Regierung hat die Reform angekündigt."],
   ["der seit Jahren steigende Bedarf an Fachkräften", "Der Bedarf an Fachkräften steigt seit Jahren."],
   ["die in der letzten Woche von der Kommission beschlossenen Maßnahmen", "Die Kommission hat in der letzten Woche Maßnahmen beschlossen."],
   ["das von vielen kritisch bewertete Ergebnis", "Viele bewerten das Ergebnis kritisch."],
   ["die nicht zu unterschätzende Bedeutung der Daten", "Die Bedeutung der Daten darf man nicht unterschätzen."]
  ]},
  { "type": "note", "text": "علامة الوصف الطويل: كلمات كتير قبل الاسم، وآخرهم صفة بنهاية. أول ما تشوف الشكل ده، اقرا الاسم الأول (الآخر في التركيب) وبعدين ارجع للباقي. متقراش من الشمال لليمين وإنت مستني معنى." },
  { "type": "h", "text": "وإنت بتكتب: متكدّسش" },
  { "type": "table", "head": ["مكتوب بشكل صعب", "أوضح"], "rows": [
   ["Die Durchführung der Prüfung der Unterlagen der Bewerber durch die Personalabteilung", "Die Personalabteilung prüft die Unterlagen der Bewerber."],
   ["Die Berücksichtigung der von den Kunden geäußerten Wünsche bei der Planung", "Bei der Planung berücksichtigen wir die Wünsche der Kunden."],
   ["Die Notwendigkeit der Anpassung der Fristen an die neuen Bedingungen", "Die Fristen müssen an die neuen Bedingungen angepasst werden."]
  ]},
  { "type": "note", "text": "قاعدة عملية: لو الاسم معاه أكتر من إضافتين، اقطعه. النص الرسمي الجيد مش النص الأطول، هو النص اللي بيتقري مرة واحدة. الـ Nominalstil بيستخدم للدقة، مش عشان تخفي إنك مش متأكد." },
  { "type": "ex", "items": [
   ["Die in der Studie genannten Zahlen sind nicht vollständig.", "الأرقام المذكورة في الدراسة مش كاملة."],
   ["Der von vielen erwartete Anstieg der Preise ist ausgeblieben.", "زيادة الأسعار اللي كتير كانوا مستنيينها مجتش."],
   ["Die durch die neue Regelung entstandenen Kosten sind erheblich.", "التكاليف اللي ناتجة عن اللائحة الجديدة كبيرة."]
  ]}
 ],
 "quiz": [
  { "q": "إيه الاسم الأساسي في (die in der letzten Woche von der Kommission beschlossenen Maßnahmen)؟", "options": [{ "text": "Kommission" }, { "text": "Woche" }, { "text": "Maßnahmen" }, { "text": "beschlossenen" }], "answer": 2, "explain": "الاسم الأساسي آخر التركيب: Maßnahmen." },
  { "q": "أكمل: die von der Regierung ___ Reform", "options": [{ "text": "angekündigte" }, { "text": "angekündigt" }, { "text": "ankündigende" }, { "text": "zu ankündigende" }], "answer": 0, "explain": "وصف بمفعول + نهاية الصفة: angekündigte." },
  { "q": "إزاي تقرا التركيب الطويل صح؟", "options": [{ "text": "من الشمال لليمين" }, { "text": "الاسم الأول (آخر التركيب) وبعدين الوصف" }, { "text": "تتجاهله" }, { "text": "تقف عند أول كلمة" }], "answer": 1, "explain": "الاسم في الآخر، والوصف قبله." },
  { "q": "أنهي جملة أوضح؟", "options": [{ "text": "Die Durchführung der Prüfung der Unterlagen der Bewerber durch die Personalabteilung" }, { "text": "Die Personalabteilung prüft die Unterlagen der Bewerber." }, { "text": "Die Notwendigkeit der Anpassung der Fristen" }, { "text": "Die Berücksichtigung der geäußerten Wünsche" }], "answer": 1, "explain": "جملة بفعل واضح أوضح من سلسلة إضافات." },
  { "q": "أكمل: wegen der in der letzten Woche ___ Maßnahmen", "options": [{ "text": "beschlossenen" }, { "text": "beschlossene" }, { "text": "beschlossen" }, { "text": "beschließenden" }], "answer": 0, "explain": "wegen + Genitiv جمع ← -en: beschlossenen." },
  { "q": "إيه علامة الوصف الطويل؟", "options": [{ "text": "كلمات كتير قبل الاسم وآخرهم صفة بنهاية" }, { "text": "فعل في الآخر" }, { "text": "حرف جر" }, { "text": "فاصلة" }], "answer": 0, "explain": "الشكل ده هو اللي بتحتاج تفككه." }
 ],
 "exercises": [
  { "task": "حوّل للتركيب المختصر: (1) Die Kommission hat die Maßnahmen in der letzten Woche beschlossen. (2) Der Bedarf an Fachkräften steigt seit Jahren. (3) Viele bewerten das Ergebnis kritisch.", "hint": "الصفة من المفعول + الفاعل + الزمن قبل الاسم.", "code": "die in der letzten Woche von der Kommission beschlossenen Maßnahmen · der seit Jahren steigende Bedarf an Fachkräften · das von vielen kritisch bewertete Ergebnis", "why": "التحويل ده هو المهارة اللي بتخليك تقرا نصوص C1." },
  { "task": "فكّ التركيب ده لجملة واضحة: Die Berücksichtigung der von den Kunden geäußerten Wünsche bei der Planung ist wichtig.", "hint": "مين بيعمل إيه؟ حوّلها لفعل.", "code": "Bei der Planung müssen wir die Wünsche der Kunden berücksichtigen. Das ist wichtig.", "why": "الكتابة الواضحة مش أقل رسمية، هي أقوى." }
 ]
},
{
 "id": "c1-text-1",
 "level": "C1",
 "skill": "core",
 "nav": "بنية النص الحججي",
 "title": "🧭 بنية النص الأكاديمي: مقدمة، حجة، خاتمة",
 "subtitle": "الهيكل اللي بيخلي نصك يتقيّم كبحث مش كرأي",
 "blocks": [
  { "type": "p", "text": "في C1 مش المطلوب جمل صعبة، المطلوب نص له بنية. أي نص أكاديمي ألماني بيتحرك في تلات أجزاء: مقدمة بتحدد السؤال، جسم بيعرض حجة ودليل واعتراض، وخاتمة بتستنتج. لو البنية موجودة، النص بيتقري كنص باحث." },
  { "type": "h", "text": "المقدمة: حدد السؤال" },
  { "type": "ex", "items": [
   ["In der folgenden Arbeit wird untersucht, ob flexible Arbeitszeiten die Produktivität erhöhen.", "في الشغل ده بنبحث إذا كانت ساعات العمل المرنة بتزود الإنتاجية."],
   ["Angesichts der steigenden Kosten stellt sich die Frage, ob sich die Investition lohnt.", "في ظل زيادة التكاليف، السؤال هو إذا كان الاستثمار يستاهل."],
   ["Ziel dieses Berichts ist es, die Ursachen der Verzögerung zu analysieren.", "هدف التقرير ده تحليل أسباب التأخير."]
  ]},
  { "type": "h", "text": "الجسم: ادعاء، دليل، اعتراض" },
  { "type": "table", "head": ["الخطوة", "Redemittel"], "rows": [
   ["ادعاء", "Zunächst ist festzuhalten, dass ... / Es spricht vieles dafür, dass ..."],
   ["دليل", "Dies zeigt sich insbesondere daran, dass ... / Die Daten belegen, dass ..."],
   ["اعتراض", "Zwar ..., jedoch ... / Allerdings ist zu bedenken, dass ..."],
   ["رد", "Dieser Einwand ist berechtigt, greift aber zu kurz, weil ..."],
   ["إضافة", "Darüber hinaus ist zu berücksichtigen, dass ..."]
  ]},
  { "type": "note", "text": "أهم خطوة في النص الأكاديمي هي الاعتراض: نص من غير اعتراض بيبان رأي شخصي. لما تكتب `Zwar ..., jedoch ...` وترد عليه، بتبين إنك شفت الجانب التاني ولسه مقتنع بموقفك." },
  { "type": "h", "text": "الخاتمة: استنتاج مش تلخيص" },
  { "type": "ex", "items": [
   ["Zusammenfassend lässt sich sagen, dass die Maßnahme wirkt, aber nicht ausreicht.", "الخلاصة إن الإجراء فعّال، بس مش كفاية."],
   ["Daraus folgt, dass die Frist verlängert werden muss.", "من ده بيترتب إن المهلة لازم تتمد."],
   ["Abschließend sei darauf hingewiesen, dass weitere Daten nötig sind.", "في الختام نشير إلى إن فيه بيانات إضافية مطلوبة."]
  ]},
  { "type": "h", "text": "نموذج فقرة كاملة" },
  { "type": "p", "ltr": true, "text": "Zunächst ist festzuhalten, dass flexible Arbeitszeiten die Zufriedenheit der Mitarbeiter erhöhen. Dies zeigt sich insbesondere daran, dass in Betrieben mit Gleitzeit weniger Mitarbeiter kündigen. Zwar ist zu bedenken, dass die Produktivität nicht automatisch steigt, jedoch greift dieser Einwand zu kurz, weil er die längere Verfügbarkeit der Teams nicht berücksichtigt. Darüber hinaus belegen Studien, dass gut geplante Flexibilität die Zahl der Krankheitstage senkt. Daraus folgt, dass flexible Modelle sinnvoll sind, sofern sie klar geregelt werden." },
  { "type": "note", "text": "لاحظ ترتيب الفقرة: ادعاء ← دليل ← اعتراض ← رد ← دليل إضافي ← استنتاج. الفقرة دي فيها ٦ جمل بس، وبتقرا كبحث. وكل الجمل فيها روابط، ومفيش جملة واحدة (أنا شايف)." },
  { "type": "note", "text": "أخطاء بتوقعك في C1: استخدام (ich denke) في نص أكاديمي، وخاتمة بتعيد الكلام من غير استنتاج، واعتراض من غير رد، وفقرة من غير رابط واحد. الأربعة دول هما اللي بينزلوا التقييم." }
 ],
 "quiz": [
  { "q": "إيه وظيفة المقدمة في نص أكاديمي؟", "options": [{ "text": "تلخيص النتائج" }, { "text": "تحديد السؤال أو الهدف" }, { "text": "عرض الآراء" }, { "text": "الشكر" }], "answer": 1, "explain": "المقدمة بتحدد السؤال أو هدف العمل." },
  { "q": "أكمل: ___ ist festzuhalten, dass die Maßnahme wirkt.", "options": [{ "text": "Zunächst" }, { "text": "Endlich" }, { "text": "Sofort" }, { "text": "Plötzlich" }], "answer": 0, "explain": "Zunächst ist festzuhalten = أول حاجة نثبتها." },
  { "q": "إيه الخطوة اللي بتمنع النص إنه يبان رأي شخصي؟", "options": [{ "text": "المقدمة" }, { "text": "الاعتراض والرد عليه" }, { "text": "الخاتمة" }, { "text": "العنوان" }], "answer": 1, "explain": "Zwar ..., jedoch ... + الرد = نص متوازن." },
  { "q": "أكمل: Daraus ___, dass die Frist verlängert werden muss.", "options": [{ "text": "folgt" }, { "text": "macht" }, { "text": "geht" }, { "text": "steht" }], "answer": 0, "explain": "Daraus folgt, dass = من ده بيترتب إن." },
  { "q": "إيه الغلط في خاتمة بتعيد نفس الكلام؟", "options": [{ "text": "مفيش غلط" }, { "text": "مش استنتاج، وده بينزل التقييم" }, { "text": "طويلة" }, { "text": "محتاجة Konjunktiv" }], "answer": 1, "explain": "الخاتمة لازم تستنتج، مش تلخص." },
  { "q": "أكمل: Abschließend sei darauf ___, dass weitere Daten nötig sind.", "options": [{ "text": "hingewiesen" }, { "text": "hinweisen" }, { "text": "hinweisend" }, { "text": "gewiesen" }], "answer": 0, "explain": "sei darauf hingewiesen = في الختام نشير إلى (Konjunktiv I)." }
 ],
 "exercises": [
  { "task": "اكتب مقدمة ٣ جمل لموضوع (الشغل من البيت) بالسؤال والهدف.", "hint": "In der folgenden Arbeit wird untersucht, ob ... / Ziel ist es, ...", "code": "In der folgenden Arbeit wird untersucht, ob Homeoffice die Produktivität erhöht. Angesichts der steigenden Zahl flexibler Modelle ist die Frage aktuell. Ziel ist es, Vorteile und Risiken gegenüberzustellen.", "why": "المقدمة المحددة بتخلي القارئ يعرف إنت هتثبت إيه." },
  { "task": "اكتب فقرة حججية كاملة (٥-٦ جمل) فيها ادعاء ودليل واعتراض ورد واستنتاج.", "hint": "Zunächst ... / Dies zeigt sich daran ... / Zwar ..., jedoch ... / Daraus folgt ...", "code": "Zunächst ist festzuhalten, dass Online-Kurse flexibel sind. Dies zeigt sich daran, dass Lernende selbst entscheiden, wann sie lernen. Zwar ist zu bedenken, dass der Kontakt fehlt, jedoch greift dieser Einwand zu kurz, weil digitale Gruppenarbeit den Austausch ermöglicht. Daraus folgt, dass Online-Kurse eine sinnvolle Ergänzung sind.", "why": "الفقرة دي هي الشكل اللي بيتقيّم في C1، وبتتكرر في أي بحث." }
 ]
},
{
 "id": "c1-listen",
 "level": "C1",
 "skill": "listening",
 "nav": "استماع: محاضرة",
 "title": "🎧 استماع: مقطع من محاضرة جامعية",
 "subtitle": "لغة أكاديمية وسرعة طبيعية",
 "blocks": [
  { "type": "p", "text": "في C1 لازم تفهم محاضرات وكلام أكاديمي من غير ترجمة. المقطع ده من محاضرة عن علم النفس الاجتماعي. اسمعه وركز على الحجة الرئيسية والأمثلة." },
  { "type": "dialogue", "lines": [
   { "who": "Professor", "en": "Guten Tag. Heute beschäftigen wir uns mit dem Phänomen der Gruppendynamik. Warum verhalten sich Menschen in Gruppen anders als allein?", "ar": "صباح الخير. النهاردة هنتعامل مع ظاهرة ديناميكية الجروب. ليه الناس بتتصرف في الجروبات مختلف عن لوحدها؟" },
   { "who": "Professor", "en": "Zunächst einmal lässt sich feststellen, dass der Einzelne in der Gruppe einen Teil seiner Verantwortung abgibt. Man spricht hier von der sogenannten Verantwortungsdiffusion.", "ar": "أولًا ممكن نلاحظ إن الفرد في الجروب بيسلم جزء من مسؤوليته. ده اسمه انتشار المسؤولية." },
   { "who": "Professor", "en": "Ein klassisches Beispiel: Wenn jemand auf der Straße Hilfe braucht und viele Menschen vorbeigehen, ist die Wahrscheinlichkeit geringer, dass jemand hilft, als wenn nur eine Person da ist.", "ar": "مثال كلاسيكي: لما حد يحتاج مساعدة في الشارع وناس كتير بتعدي، احتمال إن حد يساعده أقل من لو فيه شخص واحد بس." },
   { "who": "Professor", "en": "Daraus lässt sich schließen, dass Gruppen nicht automatisch bessere Entscheidungen treffen. Es kommt vielmehr darauf an, wie die Gruppe organisiert ist und ob jeder seine Meinung äußern kann.", "ar": "من ده ممكن نستنتج إن الجروبات مش أوتوماتيك بتاخد قرارات أحسن. الموضوع بيعتمد على إزاي الجروب منظم وإذا كان كل واحد بيقدر يقول رأيه." }
  ]},
  { "type": "h", "text": "مفردات أكاديمية" },
  { "type": "ex", "items": [
   ["sich beschäftigen mit", "يتعامل مع (موضوع بحث)"],
   ["das Phänomen", "الظاهرة"],
   ["die Verantwortung", "المسؤولية"],
   ["die Wahrscheinlichkeit", "الاحتمالية"],
   ["vielmehr", "بالأحرى/بل"],
   ["äußern", "يعبر عن رأي"]
  ]},
  { "type": "note", "text": "لاحظ `Es kommt darauf an` = (الموضوع بيعتمد على). تعبير مهم جدًا في النقاشات الأكاديمية." }
 ],
 "quiz": [
  { "q": "إيه موضوع المحاضرة؟", "options": [{ "text": "علم النفس الفردي" }, { "text": "ديناميكية الجروب" }, { "text": "اللغة" }, { "text": "الاقتصاد" }], "answer": 1, "explain": "Gruppendynamik." },
  { "q": "إيه هي Verantwortungsdiffusion؟", "options": [{ "text": "تحمل المسؤولية" }, { "text": "انتشار المسؤولية بين أفراد الجروب" }, { "text": "رفض المسؤولية" }, { "text": "زيادة المسؤولية" }], "answer": 1, "explain": "der Einzelne gibt einen Teil seiner Verantwortung ab." },
  { "q": "المثال الكلاسيكي بيثبت إيه؟", "options": [{ "text": "الناس وحشة" }, { "text": "كل ما الجروب يكبر، احتمال المساعدة يقل" }, { "text": "الناس بتحب تساعد" }, { "text": "الشارع خطر" }], "answer": 1, "explain": "die Wahrscheinlichkeit ist geringer." },
  { "q": "استنتاج البروفيسور إيه؟", "options": [{ "text": "الجروبات دايمًا صح" }, { "text": "الجروبات مش أوتوماتيك أحسن، بيعتمد على التنظيم" }, { "text": "الجروبات غلط" }, { "text": "مفيش فرق" }], "answer": 1, "explain": "Es kommt darauf an, wie die Gruppe organisiert ist." }
 ],
 "exercises": [
  { "task": "اسمع المقطع واكتب الحجة الرئيسية والمثال في ٣ جمل.", "hint": "Phänomen + Beispiel + Schlussfolgerung.", "code": "In der Gruppe geben Menschen einen Teil ihrer Verantwortung ab. Das Beispiel zeigt: Je mehr Menschen da sind, desto weniger hilft jemand. Daraus folgt, dass Gruppenorganisation wichtig ist.", "why": "تلخيص محاضرة = مهارة C1 أساسية." }
 ]
},
{
 "id": "c1-read",
 "level": "C1",
 "skill": "reading",
 "nav": "قراءة: نص أكاديمي",
 "title": "📖 قراءة: نص أكاديمي عن الذكاء الاصطناعي",
 "subtitle": "لغة الأبحاث والمقالات العلمية",
 "blocks": [
  { "type": "p", "text": "النصوص الأكاديمية الألمانية ليها طابع مميز: جمل طويلة، مصطلحات دقيقة، وحجج منظمة. اقرأ النص ده كإنه مقال علمي عن مستقبل الذكاء الاصطناعي." },
  { "type": "p", "ltr": true, "text": "Die rasante Entwicklung künstlicher Intelligenz stellt die Gesellschaft vor große Herausforderungen. Während einige Experten die Chancen betonen - etwa die Automatisierung repetitiver Aufgaben und die Verbesserung medizinischer Diagnosen - warnen andere vor den Risiken: dem Verlust von Arbeitsplätzen, der Verstärkung gesellschaftlicher Ungleichheit und der Frage, wer die Kontrolle über diese Technologien behält." },
  { "type": "p", "ltr": true, "text": "Es ist festzustellen, dass die Debatte oft emotional geführt wird. Dabei wäre eine sachliche Auseinandersetzung mit den Fakten notwendig. Studien zeigen, dass bis zu 40 Prozent der heutigen Tätigkeiten in den nächsten zwanzig Jahren automatisiert werden könnten. Gleichzeitig entstehen neue Berufsfelder, die wir uns heute noch nicht vorstellen können." },
  { "type": "p", "ltr": true, "text": "Daraus lässt sich schließen, dass die entscheidende Frage nicht lautet, ob KI unsere Arbeit verändern wird, sondern wie wir diesen Wandel gestalten. Bildungspolitik, soziale Absicherung und ethische Rahmenbedingungen werden darüber entscheiden, ob die Transformation gelingt." },
  { "type": "h", "text": "مفردات النص" },
  { "type": "table", "head": ["الكلمة", "معناها", "الكلمة", "معناها"], "rows": [
   ["die Herausforderung", "التحدي", "betonen", "يؤكد على"],
   ["die Automatisierung", "الأتمتة", "der Verlust", "الفقدان"],
   ["die Ungleichheit", "عدم المساواة", "sachlich", "موضوعي"],
   ["die Auseinandersetzung", "المناقشة الجادة", "entstehen", "ينشأ"],
   ["der Wandel", "التغيير", "gestalten", "يشكل/يصمم"],
   ["die Absicherung", "الضمان الاجتماعي", "gelingen", "ينجح (للخطة)"]
  ]},
  { "type": "note", "text": "تركيب `nicht ... sondern` = (مش ... بل): Die Frage lautet nicht, ob ... sondern wie ... تركيب بلاغي مهم جدًا في النقاشات." }
 ],
 "quiz": [
  { "q": "إيه التحدي اللي بيواجه المجتمع حسب النص؟", "options": [{ "text": "الاقتصاد" }, { "text": "التطور السريع للذكاء الاصطناعي" }, { "text": "التعليم" }, { "text": "السياسة" }], "answer": 1, "explain": "Die rasante Entwicklung künstlicher Intelligenz." },
  { "q": "الخبراء المتفائلين بيأكدوا على إيه؟", "options": [{ "text": "الأتمتة وتحسين التشخيص الطبي" }, { "text": "الفلوس" }, { "text": "الترفيه" }, { "text": "الأمن" }], "answer": 0, "explain": "Automatisierung repetitiver Aufgaben und Verbesserung medizinischer Diagnosen." },
  { "q": "كام في المية من الوظايف ممكن تتأتمت؟", "options": [{ "text": "٢٠٪" }, { "text": "٣٠٪" }, { "text": "٤٠٪" }, { "text": "٥٠٪" }], "answer": 2, "explain": "bis zu 40 Prozent." },
  { "q": "إيه السؤال المهم حسب الكاتب؟", "options": [{ "text": "هل الذكاء الاصطناعي هيغير شغلنا؟" }, { "text": "إزاي هنشكل التغيير ده؟" }, { "text": "إمتى الذكاء الاصطناعي هيوصل؟" }, { "text": "مين بيتحكم في الذكاء الاصطناعي؟" }], "answer": 1, "explain": "nicht ob, sondern wie wir diesen Wandel gestalten." },
  { "q": "إيه اللي هيحدد نجاح التحول؟", "options": [{ "text": "التكنولوجيا بس" }, { "text": "سياسة التعليم والضمان الاجتماعي والأخلاقيات" }, { "text": "الشركات الكبيرة" }, { "text": "الحكومة بس" }], "answer": 1, "explain": "Bildungspolitik, soziale Absicherung und ethische Rahmenbedingungen." }
 ],
 "exercises": [
  { "task": "اكتب ملخص النص في ٣ جمل باستخدام Redemittel أكاديمية.", "hint": "Der Text beschäftigt sich mit ... / Es wird festgestellt ... / Daraus folgt ...", "code": "Der Text beschäftigt sich mit den Herausforderungen der KI für die Gesellschaft. Es wird festgestellt, dass die Debatte oft emotional statt sachlich geführt wird. Daraus folgt, dass Bildung und soziale Absicherung über den Erfolg der Transformation entscheiden.", "why": "تلخيص نص أكاديمي بأسلوب أكاديمي = C1 حقيقي." }
 ]
},
{
 "id": "c1-write",
 "level": "C1",
 "skill": "writing",
 "nav": "كتابة: مقال أكاديمي",
 "title": "✍️ كتابة: المقال الأكاديمي والتقرير",
 "subtitle": "أسلوب الأبحاث والتقارير الرسمية",
 "blocks": [
  { "type": "p", "text": "الكتابة الأكاديمية الألمانية أعلى مستوى من B2: لغة أكثر دقة، تراكيب أعقد، وأسلوب موضوعي بعيد عن (أنا). في الجامعة والشغل الرسمي، ده المستوى المطلوب." },
  { "type": "h", "text": "قواعد الأسلوب الأكاديمي" },
  { "type": "list", "items": [
   "تجنب (Ich) قدر الإمكان: استخدم المبني للمجهول أو `man` أو صياغة موضوعية.",
   "استخدم Nominalstil: الأسماء بدل الأفعال.",
   "دعم كل ادعاء بمصدر أو حجة: `Wie Studien zeigen ...` (زي ما الدراسات بتقول).",
   "استخدم روابط منطقية دقيقة: `folglich` (وبالتالي)، `hingegen` (على العكس)، `insofern` (من الناحية دي).",
   "الخاتمة لازم تلخص وتفتح أفق: `Es bleibt abzuwarten, ob ...` (يفضل نشوف إذا كان ...)."
  ]},
  { "type": "h", "text": "جمل أكاديمية جاهزة" },
  { "type": "ex", "items": [
   ["Die vorliegende Untersuchung zeigt, dass ...", "البحث الحالي بيبين إن ..."],
   ["Es ist davon auszugehen, dass ...", "من المتوقع إن ..."],
   ["Dieser Aspekt verdient besondere Aufmerksamkeit.", "الجانب ده يستاهل انتباه خاص."],
   ["Die Ergebnisse deuten darauf hin, dass ...", "النتائج بتشير إن ..."],
   ["Abschließend ist festzuhalten, dass ...", "في الختام يمكن التأكيد إن ..."],
   ["Für zukünftige Forschungen wäre es interessant zu untersuchen, ob ...", "للأبحاث المستقبلية هيبقى مثير للاهتمام نفحص إذا كان ..."]
  ]},
  { "type": "h", "text": "نموذج: فقرة افتتاحية لتقرير عن التعليم الرقمي" },
  { "type": "p", "ltr": true, "text": "Die Digitalisierung des Bildungssystems stellt eine der zentralen Herausforderungen unserer Zeit dar. Es ist festzustellen, dass sich die Art und Weise, wie Wissen vermittelt wird, grundlegend verändert hat. Die vorliegende Untersuchung beschäftigt sich mit der Frage, inwiefern digitale Lernplattformen traditionelle Unterrichtsmethoden ergänzen oder ersetzen können." },
  { "type": "p", "text": "ترجمة النموذج: رقمنة التعليم بتعتبر واحدة من أهم التحديات في وقتنا. يمكن ملاحظة إن طريقة نقل المعرفة اتغيرت جذريًا. البحث الحالي بيتعامل مع سؤال: لحد أي مدى المنصات الرقمية تقدر تكمل أو تحل محل طرق التدريس التقليدية." },
  { "type": "note", "text": "`inwiefern` و `inwieweit` = (لحد أي مدى): كلمات أكاديمية مهمة جدًا بتستخدم في صياغة أسئلة البحث." }
 ],
 "quiz": [
  { "q": "إيه أسلوب الكتابة الأكاديمية الصح؟", "options": [{ "text": "أنا شايف إن ..." }, { "text": "Es ist festzustellen, dass ..." }, { "text": "أنا بحب ..." }, { "text": "عندي فكرة" }], "answer": 1, "explain": "الأسلوب الموضوعي بدون (أنا)." },
  { "q": "إيه وظيفة `folglich` في النص الأكاديمي؟", "options": [{ "text": "استنتاج منطقي" }, { "text": "مقارنة" }, { "text": "مثال" }, { "text": "سبب" }], "answer": 0, "explain": "folglich = وبالتالي/نتيجة لكده." },
  { "q": "(البحث الحالي بيبين إن) بالألماني؟", "options": [{ "text": "Ich zeige" }, { "text": "Die vorliegende Untersuchung zeigt, dass ..." }, { "text": "Man sieht" }, { "text": "Es ist klar" }], "answer": 1, "explain": "vorliegend = الحالي/المطروح، صيغة أكاديمية كلاسيكية." },
  { "q": "إيه خاتمة أكاديمية مناسبة؟", "options": [{ "text": "Das war's!" }, { "text": "Abschließend ist festzuhalten, dass ..." }, { "text": "Tschüss!" }, { "text": "Fertig." }], "answer": 1, "explain": "festzuhalten = للتأكيد الأكاديمي." },
  { "q": "`inwiefern` معناها؟", "options": [{ "text": "ليه" }, { "text": "لحد أي مدى" }, { "text": "إزاي" }, { "text": "امتى" }], "answer": 1, "explain": "inwiefern/inwieweit = to what extent." }
 ],
 "exercises": [
  { "task": "اكتب فقرة افتتاحية لتقرير عن (مستقبل التعليم الأونلاين) بأسلوب أكاديمي.", "hint": "Die Digitalisierung + Es ist festzustellen + Die vorliegende Untersuchung.", "code": "Die Digitalisierung des Bildungssystems stellt eine zentrale Herausforderung dar. Es ist festzustellen, dass Online-Lernplattformen immer wichtiger werden. Die vorliegende Untersuchung beschäftigt sich mit der Frage, inwiefern digitales Lernen traditionellen Unterricht ersetzen kann.", "why": "الفقرة دي هيكل جاهز لأي تقرير أكاديمي." }
 ]
},
{
 "id": "c1-speak",
 "level": "C1",
 "skill": "speaking",
 "nav": "كلام: عرض تقديمي",
 "title": "🗣️ كلام: عرض تقديمي ونقاش أكاديمي",
 "subtitle": "قدّم موضوع، دافع عن حجة، ورد على أسئلة",
 "blocks": [
  { "type": "p", "text": "في C1 لازم تقدر تقدم موضوع (Referat) وترد على أسئلة الجمهور بثقة. ده مطلوب في الجامعة والشغل. الجمل دي هتساعدك تنظم عرضك." },
  { "type": "speak", "items": [
   { "en": "Ich möchte heute über ... sprechen.", "ar": "عايز النهاردة أتكلم عن ..." },
   { "en": "Mein Vortrag gliedert sich in drei Teile.", "ar": "عرضي متقسم لـ ٣ أجزاء." },
   { "en": "Zunächst werde ich ... erläutern.", "ar": "الأول هشرح ..." },
   { "en": "Anschließend komme ich zu ...", "ar": "بعدين هتكلم عن ..." },
   { "en": "Abschließend werde ich ... zusammenfassen.", "ar": "في الختام هلخص ..." },
   { "en": "Diese Folie zeigt ...", "ar": "السلايد دي بتبين ..." },
   { "en": "Lassen Sie mich das an einem Beispiel verdeutlichen.", "ar": "سيبوني أوضح ده بمثال." },
   { "en": "Gibt es dazu Fragen?", "ar": "فيه أسئلة عن ده؟" },
   { "en": "Das ist eine berechtigte Frage.", "ar": "ده سؤال في محله." },
   { "en": "Darauf möchte ich folgendermaßen antworten:", "ar": "عايز أرد على ده كالآتي:" }
  ]},
  { "type": "h", "text": "تمرين العرض" },
  { "type": "p", "text": "اختار موضوع تعرفه كويس (شغلك، دراستك، هوايتك) وقدم فيه عرض دقيقتين بصوت عالي: مقدمة، ٣ نقاط رئيسية، خاتمة. سجّل صوتك واسمع نفسك: هل العرض منظم؟ هل استخدمت جمل الربط؟ هل صوتك واثق؟" },
  { "type": "note", "text": "في العروض الألمانية الجمهور بيسمع بصمت وبيسأل في الآخر. الجملة `Gibt es dazu Fragen؟` دي إشارتك إنك خلصت جزء وعايز تفتح نقاش." }
 ],
 "quiz": [
  { "q": "إيه بداية العرض التقديمي الصح؟", "options": [{ "text": "Hallo Leute!" }, { "text": "Ich möchte heute über ... sprechen." }, { "text": "Guten Tag, ich bin hier." }, { "text": "Mein Name ist ..." }], "answer": 1, "explain": "صيغة مهنية للبداية." },
  { "q": "(عرضي متقسم لـ ٣ أجزاء) بالألماني؟", "options": [{ "text": "Ich habe drei Teile." }, { "text": "Mein Vortrag gliedert sich in drei Teile." }, { "text": "Drei Teile sind da." }, { "text": "Ich teile in drei." }], "answer": 1, "explain": "sich gliedern in = يتقسم لـ، صيغة أكاديمية." },
  { "q": "عايز توضح نقطة بمثال في العرض، تقول إيه؟", "options": [{ "text": "Beispiel!" }, { "text": "Lassen Sie mich das an einem Beispiel verdeutlichen." }, { "text": "Zum Beispiel." }, { "text": "Ich zeige." }], "answer": 1, "explain": "verdeutlichen = يوضح/يبين." },
  { "q": "رد مهني على سؤال صعب؟", "options": [{ "text": "Weiß nicht!" }, { "text": "Das ist eine berechtigte Frage. Darauf möchte ich folgendermaßen antworten:" }, { "text": "Keine Ahnung." }, { "text": "Nächste Frage!" }], "answer": 1, "explain": "berechtigt = في محله/منطقي." }
 ],
 "exercises": [
  { "task": "سجّل صوتك وإنت بتقدم عرض دقيقتين عن (مشروع شغلت عليه) مع مقدمة و٣ نقاط وخاتمة.", "hint": "استخدم جمل العرض اللي فوق.", "code": "Ich möchte heute über mein Projekt sprechen. Mein Vortrag gliedert sich in drei Teile. Zunächst erläutere ich das Ziel. Anschließend komme ich zu den Ergebnissen. Abschließend fasse ich die Empfehlungen zusammen. Gibt es dazu Fragen?", "why": "عرض دقيقتين منظم = مهارة C1 شفوية حقيقية." }
 ]
}
);
