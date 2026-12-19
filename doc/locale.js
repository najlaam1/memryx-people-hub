const enGroups=[
["Organizational Development","HR strategy|Annual operating plan|Workforce planning|Workforce needs analysis|New position request|Job analysis|Job description|Job evaluation|Workload analysis|Organization structure design|Organization structure change|New organizational unit|Organizational gap analysis|Organizational maturity assessment|Organizational change management"],
["Recruitment & Selection","Recruitment request|Job posting|Employment application|CV screening|Candidate shortlist|Interview evaluation|Technical competency assessment|Behavioral competency assessment|Technical test|Candidate comparison|Qualification verification|Professional reference check|Hiring recommendation|Hiring approval|Job offer|Job offer acceptance|Candidate rejection letter|Hiring document checklist"],
["Contracts & Agreements","Fixed-term employment contract|Indefinite employment contract|Part-time employment contract|Remote employment contract|Consultant contract|Training and qualification contract|Cooperative training contract|Professional services agreement|Employee secondment agreement|Employment contract amendment|Employment contract renewal agreement|Temporary assignment agreement"],
["Employee Affairs","Employee personal information|Emergency contact details|Banking information|Joining declaration|Personnel file opening|New employee onboarding|Personal information update|Employee ID card request|Health insurance beneficiary registration|Asset handover|System access request|Probation assessment|Probation completion|Probation non-completion|Job title change|Employment status change|Employment document renewal|Job description acknowledgment"],
["Declarations & Undertakings","Declaration of accurate information and documents|Declaration of qualifications and experience|Confidentiality undertaking|Non-disclosure agreement (NDA)|Conflict of interest disclosure|Relevant financial interests disclosure|Outside employment and consulting disclosure|Relevant family relationship disclosure|Work regulations acknowledgment|Company policy acknowledgment|Code of conduct acknowledgment|Working hours acknowledgment|Remote work policy acknowledgment|Company property undertaking|Asset receipt acknowledgment|Gifts and hospitality acknowledgment|Anti-bribery and anti-corruption undertaking|Anti-harassment policy acknowledgment|Occupational health and safety acknowledgment|Employee privacy notice acknowledgment|Training participation acknowledgment|Document receipt acknowledgment|Client dealings acknowledgment|Non-compete agreement|Post-employment confidentiality undertaking"],
["Leave & Attendance","Annual leave request|Sick leave request|Marriage leave request|Bereavement leave request|Maternity leave request|Paternity leave request|Hajj leave request|Examination leave request|Unpaid leave request|Emergency leave request|Leave extension request|Early return from leave|Return to work after leave|Permission to leave request|Absence justification|Late arrival justification|Attendance correction|Remote work request|Overtime request|Overtime hours approval|Shift scheduling|Annual leave plan"],
["Payroll & Benefits","Payroll preparation|Payroll review and approval|Salary adjustment|Annual salary increase|Bonus payment|Commission payment|Allowance payment|Salary advance request|Advance settlement|Authorized deductions|Financial claims|Expense reimbursement|Add or remove health insurance beneficiary|Annual compensation review|Salary scale and job grade design|Salary benchmarking"],
["Salary Letters","Salary certificate in Arabic|Salary certificate in English|Salary certificate addressed to a bank|Salary certificate addressed to an embassy|Salary certificate to whom it may concern|Salary certificate for mortgage financing|Salary and benefits transfer letter|Salary confirmation letter|Salary transfer cancellation letter|Annual income certificate|Monthly payslip|Salary and allowances breakdown certificate|Salary increase letter|Salary adjustment notice|Bank account change request|Payment or salary receipt acknowledgment|Salary continuity confirmation|Salary verification letter|Authorized third-party salary confirmation|Salary certificate issuance request"],
["Performance Management","Performance objective setting|Key performance indicators (KPIs)|Objectives and key results (OKRs)|Annual appraisal|Midyear appraisal|Self-assessment|Manager assessment|360-degree assessment|Leadership assessment|Feedback session|Performance improvement plan (PIP)|PIP follow-up|Performance appraisal appeal|Appraisal calibration|Promotion recommendation|Employee recognition"],
["Learning & Development","Training needs analysis (TNA)|Annual training plan|Training course request|Training nomination|Training program approval|Trainer evaluation|Training program evaluation|Pre-training knowledge test|Post-training knowledge test|Training impact assessment|Training return on investment|Individual development plan (IDP)|Career path|Succession plan|Critical role identification|Nine-box talent review|Competency assessment|Professional certification support request|Scholarship or study assignment request|Development program outcome follow-up"],
["Travel & Assignments","Domestic business trip request|International business trip request|Business travel approval|Flight booking request|Accommodation booking request|Travel allowance request|Travel expense settlement|Business trip completion report|Business trip extension|Business trip cancellation"],
["Employee Relations & Grievances","Employee complaint|Employment grievance|Violation report|Incident record|Employee statement request|Investigation summons|Administrative investigation minutes|Witness statement|Evidence and document record|Investigation findings|Investigation committee recommendation|Violation notice|Written warning|Disciplinary action appeal|Workplace dispute settlement|Complaint closure|Harassment report|Corruption report|Violation and disciplinary register"],
["Administrative Decisions","Appointment decision|Probation completion decision|Promotion decision|Transfer decision|Assignment decision|Temporary posting decision|Secondment decision|Business trip decision|Delegation of authority decision|Committee formation decision|Team formation decision|Job title change decision|Salary adjustment decision|Bonus decision|Allowance decision|Organization structure approval|New organizational unit decision|Internal policy approval|Working hours decision|Remote work approval|Study assignment decision|Disciplinary decision|Administrative decision cancellation|Resignation acceptance decision|Employment termination decision|Contract non-renewal decision|Retirement referral decision|Authority matrix approval"],
["Resignation & Separation","Resignation request|Formal resignation letter|Resignation receipt notice|Resignation review|Resignation approval|Resignation acceptance letter|Resignation acceptance deferral|Resignation withdrawal request|Resignation withdrawal acceptance|Notice period waiver request|Mutual termination agreement|Employment contract non-renewal notice|Employment contract expiry notice|Probation termination letter|Termination of employment letter|Duties and responsibilities handover|Asset return|System access revocation|Exit interview|End-of-service benefit calculation|Resignation reasons analysis|Offboarding checklist|Personnel file closure and archiving"],
["Clearance & Settlements","Financial release request|Final financial settlement|Acknowledgment of specified payments received|Comprehensive clearance|Assets and property clearance|Salary advance clearance|Technical asset closure|End-of-service settlement|Project and client clearance|Data and document handover acknowledgment|Consultant or contractor settlement|Assignment completion release"],
["Letters & Certificates","To whom it may concern letter|Employment confirmation letter|Employment certificate|Experience certificate in Arabic|Experience certificate in English|Service certificate|Professional recommendation letter|Travel no-objection letter|Conference attendance no-objection letter|Visa support letter|Scholarship or study assignment letter|Training nomination letter|Promotion letter|Assignment letter|Transfer letter|Appreciation letter|Company representation authorization|International branch employee or expert invitation"],
["Intellectual Property & Technology Security","Intellectual property protection agreement|Invention and innovation rights agreement|Prior inventions disclosure|Source code protection undertaking|Engineering and processor design protection undertaking|Trade secret and technical information undertaking|Client and partner data protection declaration|Acceptable use of IT systems acknowledgment|Cybersecurity policy acknowledgment|AI tool use declaration|Open-source software use declaration|Source repository protection undertaking|Bring your own device declaration (BYOD)|Security incident report|Sensitive system or data access request|Device, processor and equipment receipt|Product prototype protection undertaking|Research or technical content publication approval|Data transfer and sharing acknowledgment|Technology export control acknowledgment"],
["Policies & Regulations","Work regulations|Employee handbook|Recruitment policy|Probation policy|Payroll and compensation policy|Allowances and benefits policy|Promotion policy|Rewards and incentives policy|Attendance policy|Leave policy|Overtime policy|Remote work policy|Flexible work policy|Performance management policy|Learning and development policy|Travel and assignments policy|Advances and expenses policy|Code of conduct|Conflict of interest policy|Gifts and hospitality policy|Anti-bribery and anti-corruption policy|Complaints and grievances policy|Anti-harassment and discrimination policy|Investigations and disciplinary policy|Employee data protection and privacy policy|Intellectual property and confidentiality policy|Employment separation policy|Occupational health and safety policy"],
["Governance & Reporting","Delegation of authority matrix|RACI responsibility matrix|Standard operating procedure (SOP)|Service-level agreement (SLA)|Policy preparation and approval|HR risk register|Control assessment|Compliance review|Personnel file audit|Employee contract register|Expiring document register|Localization register|Social and health insurance register|Monthly HR report|Annual HR report|HR KPI dashboard|Employee satisfaction and engagement survey|HR service provider evaluation|Document control and revision register|HR document review and update"]
];
enGroups.forEach(([category,names],i)=>{const list=allForms.filter(f=>f.key===catalogGroups[i][0]),titles=names.split("|");if(list.length!==titles.length)throw Error("Translation count "+list[0].key+" "+list.length+" "+titles.length);list.forEach((f,j)=>{f.en=titles[j];f.categoryEn=category;});});
const stages=[
["recruit","الاستقطاب والتوظيف","Recruitment & Selection","الطلبات والمقابلات والعرض الوظيفي","Applications, interviews and offers","briefcase"],
["pre","ما قبل المباشرة","Pre-boarding","العقود والبيانات والتعهدات","Contracts, employee details and declarations","file"],
["on","المباشرة والتهيئة","Onboarding","المباشرة والعهد والصلاحيات","Joining, assets and access","user"],
["trial","فترة التجربة","Probation","الأهداف والتقييم والاعتماد","Objectives, assessments and approval","clock"],
["work","الخدمات أثناء العمل","During Employment","الإجازات والرواتب والخطابات والطلبات","Leave, payroll, certificates and requests","grid"],
["develop","الأداء والتطوير","Performance & Development","الجدارات والتدريب والمسار المهني","Competencies, training and career growth","chart"],
["mobility","التغييرات الوظيفية","Career Mobility","الترقيات والتكليفات والتعديلات","Promotions, assignments and changes","swap"],
["exit","انتهاء العلاقة الوظيفية","Offboarding","الاستقالات وإخلاء الطرف والمخالصة","Resignations, clearance and settlements","logout"],
["post","ما بعد انتهاء الخدمة","Post-employment","شهادات الخبرة والخدمة والوثائق","Experience, service certificates and records","archive"]
];
function stageOf(f){if(f.key==="REC")return "recruit";if(f.key==="CON")return f.n<=8?"pre":"mobility";if(f.key==="EMP")return [1,2,3].includes(f.n)?"pre":[4,5,6,8,9,10,11,18].includes(f.n)?"on":[12,13,14].includes(f.n)?"trial":[15,16].includes(f.n)?"mobility":"work";if(f.key==="DEC")return [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,17,18,19,20,24].includes(f.n)?"pre":f.n===25?"post":"work";if(f.key==="PER"||f.key==="LND")return "develop";if(f.key==="EXT"||f.key==="CLR")return "exit";if(f.key==="LTR"&&[4,5,6,7].includes(f.n))return "post";if(f.key==="LTR"&&[13,14,15].includes(f.n))return "mobility";if(f.key==="ADM")return [1].includes(f.n)?"recruit":f.n===2?"trial":[3,4,5,6,7,9,12,13].includes(f.n)?"mobility":[24,25,26,27].includes(f.n)?"exit":"work";if(f.key==="TEC"&&[1,2,3,4,5,6].includes(f.n))return "pre";return "work";}
allForms.forEach(f=>f.stage=stageOf(f));
const fieldEN=Object.fromEntries(`آخر يوم عمل مقترح|Proposed last working day
إلى تاريخ|End date
اسم البنك أو المصرف|Bank name
الأهداف أو موضوع التقييم|Objectives or assessment subject
الإدارة المعنية|Relevant department
الالتزامات أو العهد المطلوب تسويتها|Obligations or assets to be settled
البرنامج أو الشهادة المهنية|Program or professional certification
البيانات أو التفاصيل|Information or details
البيانات المطلوب تحديثها|Information to update
التاريخ|Date
التاريخ المطلوب|Requested date
التاريخ المقترح|Proposed date
التفاصيل|Details
التكلفة (ريال)|Cost (SAR)
التكلفة التقديرية (ريال)|Estimated cost (SAR)
الجهة أو المشروع المعني|Relevant organization or project
الجهة المقدمة|Provider
الجهة الموجه إليها الخطاب|Letter addressee
السبب|Reason
الغرض من الإصدار|Purpose of issuance
الغرض من المهمة|Purpose of assignment
الغرض من طلب المراجعة|Purpose of review request
الفترة التقييمية|Assessment period
القيمة الجديدة|New value
المبالغ المسددة أو المستلمة (إن وجدت)|Amounts paid or received (if any)
المبرر والتفاصيل|Justification and details
المبلغ المستلم (ريال)|Amount received (SAR)
المبلغ المطلوب (ريال)|Requested amount (SAR)
المدينة / الدولة|City / Country
المرجع أو السبب|Reference or reason
المرجع أو الفترة|Reference or period
الملاحظات والنتائج|Notes and results
الموضوع|Subject
الموضوع أو السياسة ذات الصلة|Subject or relevant policy
النتيجة أو الإجراء المطلوب|Desired outcome or action
تاريخ الإقرار|Declaration date
تاريخ الاستحقاق|Due date
تاريخ الاستلام|Receipt date
تاريخ البداية|Start date
تاريخ التسوية|Settlement date
تاريخ العودة|Return date
تاريخ المغادرة|Departure date
تاريخ الواقعة|Incident date
تاريخ تقديم الاستقالة|Resignation submission date
تاريخ سريان التعديل|Effective date
تاريخ طلب الاستقالة السابق|Previous resignation date
ترتيبات تغطية العمل|Work coverage arrangements
تفاصيل الإفصاح|Disclosure details
تفاصيل الإقرار أو الطلب|Declaration or request details
تفاصيل المهمة|Assignment details
تفاصيل مطلوبة بالخطاب|Additional letter requirements
خطة تسليم المسؤوليات|Handover plan
رقم الآيبان الجديد|New IBAN
سبب الاستقالة (اختياري)|Reason for resignation (optional)
سبب التحديث|Reason for update
سبب التغيير|Reason for change
سبب الطلب أو التفاصيل|Reason or details
سبب العدول|Reason for withdrawal
سبب طلب الإبراء أو المخالصة|Reason for clearance or settlement
لغة الوثيقة|Document language
مبررات الاحتياج والأثر المتوقع|Justification and expected impact
مرجع الطلب السابق|Previous request reference
مرجع المستند أو إثبات التسوية|Supporting document or settlement reference
مرجع المستند المالي|Financial document reference
مرجع نسخة السياسة المعتمدة|Approved policy version reference
من تاريخ|Start date
موضوع الطلب|Request subject
نوع الدفعة أو المستحق|Payment or entitlement type
هل توجد علاقة أو مصلحة ذات صلة؟|Is there a relevant relationship or interest?
وصف الواقعة أو الشكوى|Incident or complaint description
وقت البداية|Start time
وقت النهاية|End time
الاسم الكامل|Full name
الرقم الوظيفي|Employee ID
البريد الوظيفي|Work email
الإدارة|Department
المسمى الوظيفي|Job title
المدير المباشر|Line manager
ملاحظات إضافية|Additional notes
العربية|Arabic
English|English
العربية والإنجليزية|Arabic and English
انتهاء الخدمة|End of employment
انتهاء التكليف|End of assignment
تسوية التزام محدد|Settlement of specified obligation
سبب آخر|Other reason
لا|No
نعم|Yes
غير متأكد|Not sure`.split("\n").map(x=>x.split("|")));
