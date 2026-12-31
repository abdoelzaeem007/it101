
// Compact Question Schema: [id, cat, type, q, opts, ansIdx, expAr, expEn, clue]
// Categories: keywords, hardware, ports, software, numbers, numsys, logic, algo
const RAW_QUESTIONS = [
  // === KEYWORDS & DEFINITIONS (28) ===
  [1,'keywords','mcq',`Which term describes an electronic device operating under control of instructions stored in its own memory?`,[`Calculator`,`Computer`,`Peripheral`,`Compiler`],1,`الحاسوب (Computer) هو جهاز إلكتروني يعمل تحت تحكم تعليمات مخزنة في ذاكرته الخاصة.`,`A Computer is an electronic device operating under control of instructions stored in its own memory.`,`electronic device / stored instructions`],
  [2,'keywords','mcq',`Raw facts, figures, and symbols are called ______, whereas organized, meaningful, and useful output is ______.`,[`Information / Data`,`Data / Information`,`Hardware / Software`,`Bits / Bytes`],1,`البيانات (Data) هي حقائق خام، بينما المعلومات (Information) هي بيانات منظمة وذات معنى ومفيدة.`,`Data refers to raw facts and figures; Information is organized, meaningful, and useful data.`,`raw facts vs organized meaningful`],
  [3,'keywords','tf',`Hardware refers to the physical components of the computer, while software refers to the series of instructions that tell the computer what to do.`,[`True`,`False`],0,`صحيح: العتاد (Hardware) يشمل المكونات المادية والبرمجيات (Software) هي سلسلة التعليمات.`,`True: Hardware consists of physical components; software is a series of instructions.`,`physical vs instructions`],
  [4,'keywords','mcq',`A person who solves problems by writing and testing computer programs is called a:`,[`User`,`System Analyst`,`Programmer`,`Operator`],2,`المبرمج (Programmer) هو الشخص الذي يحل المشكلات بكتابة واختبار البرامج، بينما المستخدم (User) يستعمل البرنامج.`,`A Programmer writes and tests programs to solve problems, whereas a User uses a program.`,`writing programs / testing`],
  [5,'keywords','mcq',`The case that contains the electronic components of the computer used to process data is called the:`,[`Monitor`,`System Unit (Chassis)`,`Drive Bay`,`Expansion Bus`],1,`وحدة النظام (System Unit / Chassis) هي الصندوق الذي يحتوي المكونات الإلكترونية لمعالجة البيانات.`,`The System Unit (also called chassis) houses the electronic components used to process data.`,`case / chassis`],
  [6,'keywords','mcq',`What is a small piece of semi-conducting material on which integrated circuits are etched?`,[`Port`,`Bus`,`Chip`,`Bay`],2,`الشريحة (Chip) هي قطعة صغيرة من مادة شبه موصلة محفور عليها دوائر متكاملة.`,`A Chip is a small piece of semi-conducting material with integrated circuits etched on it.`,`semi-conducting material`],
  [7,'keywords','mcq',`Which component is considered the "Brain" of a computer?`,[`RAM`,`Hard Disk`,`CPU`,`System Unit`],2,`المعالج المركزي (CPU) يُعرف بعقل الحاسوب لأنه يفسر وينفذ التعليمات الأساسية.`,`The CPU (Processor) is considered the brain of the computer.`,`Brain of computer`],
  [8,'keywords','mcq',`The CPU consists of two main components:`,[`RAM and ROM`,`Control Unit (CU) and Arithmetic Logic Unit (ALU)`,`Input and Output units`,`Bus and Port`],1,`يتكون المعالج من وحدة التحكم (CU) ووحدة الحساب والمنطق (ALU) إضافةً للمسجلات.`,`The CPU consists of the Control Unit (CU) and the Arithmetic Logic Unit (ALU).`,`CU + ALU`],
  [9,'keywords','mcq',`Which CPU component directs and coordinates operations in the computer?`,[`ALU`,`Control Unit (CU)`,`Register`,`Cache`],1,`وحدة التحكم (CU) توجه وتنسق العمليات داخل الحاسوب.`,`The Control Unit (CU) directs and coordinates most operations in the computer.`,`directs & coordinates`],
  [10,'keywords','mcq',`Which CPU component performs arithmetic, comparison, and logical operations?`,[`Control Unit (CU)`,`Arithmetic Logic Unit (ALU)`,`System Bus`,`BIOS`],1,`وحدة الحساب والمنطق (ALU) تنفذ العمليات الحسابية والمقارنات والعمليات المنطقية.`,`The ALU performs arithmetic, comparison, and logical operations.`,`arithmetic & logical`],
  [11,'keywords','mcq',`What are the four basic operations of the CPU Machine Cycle in correct order?`,[`Decode, Fetch, Store, Execute`,`Fetch, Decode, Execute, Store`,`Fetch, Execute, Decode, Store`,`Input, Process, Output, Store`],1,`دورة الآلة (Machine Cycle) تتكون من 4 خطوات بالترتيب: جلب (Fetch)، فك تشفير (Decode)، تنفيذ (Execute)، تخزين (Store).`,`The four steps of the machine cycle are Fetch, Decode, Execute, and Store.`,`Fetch-Decode-Execute-Store`],
  [12,'keywords','mcq',`______ occurs when the CPU begins fetching a second instruction before completing the machine cycle for the first instruction.`,[`Multitasking`,`Pipelining`,`Hyperthreading`,`Swapping`],1,`التمرير المتوازي للتعليمات (Pipelining) يعني بدء جلب التعليمة الثانية قبل إنهاء دورة الأولى.`,`Pipelining allows the CPU to begin fetching a second instruction before completing the first.`,`fetch before complete`],
  [13,'keywords','tf',`Each byte in memory is stored in a unique location called an address, similar to addresses on a passenger train.`,[`True`,`False`],0,`صحيح: كل بايت في الذاكرة له عنوان فريد (Address) يميزه مثل مقصورات قطار الركاب.`,`True: Each byte resides in a unique memory location called an address.`,`unique location = address`],
  [14,'keywords','mcq',`Memory whose contents are lost when the computer's power is turned off is called:`,[`Nonvolatile`,`Volatile`,`ROM`,`Flash`],1,`الذاكرة المتطايرة (Volatile) مثل معظم الـ RAM تفقد محتواها عند انقطاع الكهرباء.`,`Volatile memory (like most RAM) loses its contents when power is turned off.`,`lost when power off`],
  [15,'keywords','tf',`Flash memory is a nonvolatile memory that can be erased electronically and rewritten.`,[`True`,`False`],0,`صحيح: ذاكرة الفلاش غير متطايرة (Nonvolatile) ويمكن مسحها وإعادة كتابتها إلكترونياً.`,`True: Flash memory is nonvolatile and can be electronically erased and rewritten.`,`nonvolatile / erased electronically`],
  [16,'keywords','tf',`Access time is the amount of time it takes the processor to read data, instructions, and information from memory.`,[`True`,`False`],0,`صحيح: زمن الوصول (Access time) هو الوقت الذي يستغرقه المعالج لقراءة البيانات من الذاكرة ويُقاس بالنانوثانية.`,`True: Access time is how long it takes the processor to read from memory, measured in nanoseconds.`,`time to read / ns`],
  [17,'keywords','mcq',`A ______ connects external devices to the system unit, while a ______ joins a cable to a peripheral.`,[`Connector / Port`,`Port / Connector`,`Bus / Slot`,`Bay / Card`],1,`المنفذ (Port) يربط الجهاز الخارجي بوحدة النظام، أما الموصل (Connector) فيصل الكابل بالملحق.`,`A Port connects external devices to the system unit; a Connector joins a cable to a peripheral.`,`Port vs Connector`],
  [18,'keywords','mcq',`A channel that allows devices inside the computer to communicate with each other is called a:`,[`Port`,`Bus`,`Register`,`Dip Switch`],1,`الناقل (Bus) هو قناة تسمح للمكونات داخل الحاسوب بالتواصل مع بعضها.`,`A Bus is an electrical channel allowing internal devices to communicate.`,`channel to communicate`],
  [19,'keywords','mcq',`Which bus connects the processor (CPU) directly to main memory (RAM)?`,[`Expansion Bus`,`USB Bus`,`System Bus`,`PCI Bus`],2,`ناقل النظام (System Bus) يربط المعالج مباشرة بالذاكرة RAM.`,`The System Bus connects the processor and RAM.`,`CPU + RAM`],
  [20,'keywords','mcq',`What is the difference between Bus Width and Word Size?`,[`Bus width is bits transmitted at one time; Word size is bits processor can interpret & execute at once`,`Both are identical`,`Word size is always 1 bit`,`Bus width measures hard disk capacity`],0,`عرض الناقل (Bus width) يحدد عدد البتات المنقولة في المرة الواحدة، وحجم الكلمة (Word size) يحدد البتات التي يفسرها وينفذها المعالج.`,`Bus width determines bits transmitted at once; Word size is bits the CPU interprets and executes at a given time.`,`bits transmitted vs executed`],
  [21,'keywords','mcq',`An open area inside the system unit used to install additional equipment such as disk drives is called a:`,[`Expansion Slot`,`Drive Bay`,`Socket`,`Port`],1,`حجرة المحرك (Drive Bay) هي مساحة مفتوحة داخل الصندوق لتثبيت محركات الأقراص.`,`A Drive Bay is an open area inside the system unit that typically holds disk drives.`,`open area / disk drives`],
  [22,'keywords','mcq',`Which coding scheme is capable of representing all languages of the world?`,[`ASCII`,`EBCDIC`,`Unicode`,`BCD`],2,`نظام Unicode يدعم تمثيل جميع لغات العالم (16-bit أو أكثر)، عكس ASCII و EBCDIC.`,`Unicode is a coding scheme capable of representing all languages of the world.`,`all languages of the world`],
  [23,'keywords','mcq',`A user interface where you interact using graphics and icons is called:`,[`CLI`,`GUI`,`BIOS`,`DOS`],1,`واجهة المستخدم الرسومية (GUI) تعتمد على الرسومات والأيقونات.`,`GUI (Graphical User Interface) lets users interact via graphics and icons.`,`graphics and icons`],
  [24,'keywords','mcq',`A collection of popular software applications bundled together as a single unit is called a:`,[`Utility Program`,`Software Suite`,`Operating System`,`Driver`],1,`حزمة البرمجيات (Software Suite) تجمع برامج شائعة معاً كوحدة واحدة مثل Microsoft Office.`,`A Software Suite bundles popular applications together as a single unit.`,`bundled together`],
  [25,'keywords','mcq',`Which feature allows a computer to automatically configure adapter cards and devices as you install them?`,[`Hot Plugging`,`Plug and Play`,`Pipelining`,`Spooling`],1,`التوصيل والتشغيل (Plug and Play) يهيئ البطاقات والأجهزة تلقائياً عند تركيبها.`,`Plug and Play automatically configures cards and devices upon installation.`,`auto configures`],
  [26,'keywords','mcq',`______ allows you to insert and remove PC cards or devices while the computer is running.`,[`Plug and Play`,`Hot Plugging`,`Cold Booting`,`Formatting`],1,`التبديل الساخن (Hot Plugging) يسمح بتركيب أو إزالة البطاقات أثناء تشغيل الحاسوب.`,`Hot Plugging allows inserting and removing cards while the computer is running.`,`while computer is running`],
  [27,'keywords','mcq',`Used in problem solving — take a large problem and break it into smaller problems, solving the small ones first:`,[`Unconditional branching`,`Divide-and-conquer`,`Spaghetti coding`,`Syntax checking`],1,`منهجية فرّق تسد (Divide-and-conquer) تقسم المشكلة الكبيرة إلى مشكلات أصغر وتحلها أولاً.`,`Divide-and-conquer breaks a large problem into smaller modules and solves them first.`,`break large problem into smaller`],
  [28,'keywords','tf',`Structured programming uses sequence, decision, and loop constructs and forbids unconditional branching (Goto).`,[`True`,`False`],0,`صحيح: البرمجة المهيكلة تعتمد على التتابع والاختيار والتكرار وتمنع التفريع غير المشروط Goto.`,`True: Structured programming relies on sequence, decision, and loop while forbidding Goto.`,`forbids unconditional branch`],

  // === HARDWARE, MEMORY & WD COLORS (26) ===
  [29,'hardware','mcq',`Which chip packaging holds memory chips, and which holds processor chips?`,[`PGA holds memory / DIP holds processor`,`DIP holds memory / PGA holds processor`,`DIMM holds processor / DIP holds GPU`,`SIMM holds CPU / PGA holds RAM`],1,`حزم DIP (Dual Inline Packages) تحمل شرائح الذاكرة، وحزم PGA (Pin Grid Array) تحمل شرائح المعالج.`,`DIP (Dual Inline Packages) holds memory chips; PGA (Pin Grid Array) holds processor chips.`,`DIP=memory / PGA=processor`],
  [30,'hardware','mcq',`Which of these is NOT a program?`,[`Microsoft Word`,`Google Chrome`,`Note application`,`RAM`],3,`ذاكرة RAM هي عتاد مادي (Hardware) وليست برنامجاً.`,`RAM is physical memory hardware, not a software program.`,`Exam question: RAM is hardware`],
  [31,'hardware','mcq',`Any program you are currently running (in foreground or background) has its memory stored in:`,[`ROM`,`RAM`,`DVD`,`Cache only`],1,`أي برنامج يعمل حالياً تُخزن بياناته في ذاكرة الوصول العشوائي RAM ليصل إليها المعالج مباشرة.`,`Any currently running program resides in RAM so the CPU can access it directly.`,`currently running -> RAM`],
  [32,'hardware','mcq',`Which type of memory is nonvolatile?`,[`DRAM`,`SRAM`,`ROM / MRAM`,`Cache`],2,`ذاكرة القراءة فقط ROM وذاكرة MRAM غير متطايرتين ولا تفقدان البيانات عند إطفاء الجهاز.`,`ROM and MRAM are nonvolatile memory types that retain data without power.`,`ROM, MRAM = nonvolatile`],
  [33,'hardware','mcq',`What is the main purpose of a PC Card?`,[`To increase desktop CPU fan speed`,`To add memory, sound, or modem capabilities to notebook computers`,`To cool the motherboard`,`To convert AC to DC`],1,`بطاقة PC Card تُستخدم لإضافة ذاكرة أو صوت أو مودم للحواسيب المحمولة (Notebooks).`,`A PC Card adds memory, sound, or modem capabilities to notebook computers.`,`notebook computers`],
  [34,'hardware','mcq',`Which card allows users to transfer data from mobile devices to desktop computers?`,[`Accelerator card`,`Flash memory card`,`Video capture card`,`MIDI card`],1,`بطاقة ذاكرة الفلاش (Flash memory card) تنقل البيانات من الأجهزة المحمولة إلى الحواسيب المكتبية.`,`A Flash memory card transfers data from mobile devices to desktop computers.`,`mobile to desktop transfer`],
  [35,'hardware','mcq',`Which bus allows the processor to communicate with peripherals?`,[`System Bus`,`Expansion Bus`,`Memory Bus`,`Frontside Bus`],1,`ناقل التوسعة (Expansion Bus) يتيح للمعالج التواصل مع الملحقات الطرفية.`,`The Expansion Bus allows the processor to communicate with peripherals.`,`processor + peripherals`],
  [36, "hardware", "mcq", "Which computer category is a powerful, large computer that supports up to a few thousand connected computers?", ["Personal Computer", "Midrange Server", "Mainframe", "Supercomputer"], 1, "الخادم المتوسط (Midrange Server) حاسوب قوي وكبير يدعم حتى بضعة آلاف من الحواسيب.", "A midrange server is a powerful, large computer supporting up to a few thousand computers.", "supports a few thousand"],
  [37,'hardware','mcq',`Which Western Digital (WD) drive color is designed for everyday general computing and standard desktop storage?`,[`WD Black`,`WD Blue`,`WD Red`,`WD Purple`],1,`قرص WD Blue مخصص للاستخدام اليومي والحوسبة المكتبية العادية.`,`WD Blue is built for everyday general computing and standard desktop use.`,`Blue = everyday`],
  [38,'hardware','mcq',`Which WD drive color focuses on eco-friendly, cool, quiet operation with lower power consumption?`,[`WD Blue`,`WD Green`,`WD Gold`,`WD Black`],1,`قرص WD Green صديق للبيئة وهادئ ومنخفض استهلاك الطاقة.`,`WD Green focuses on eco-friendly, cool, quiet, low-power storage.`,`Green = eco / quiet`],
  [39,'hardware','mcq',`Which WD drive color offers maximum performance for gaming, video editing, and power users?`,[`WD Blue`,`WD Green`,`WD Black`,`WD Red`],2,`قرص WD Black يقدم أعلى أداء للألعاب والمونتاج والمستخدمين المحترفين.`,`WD Black delivers maximum performance for gaming and heavy workloads.`,`Black = performance / gaming`],
  [40,'hardware','mcq',`Which WD drive color is specifically built for NAS (Network Attached Storage) systems running 24/7?`,[`WD Purple`,`WD Red`,`WD Green`,`WD Blue`],1,`قرص WD Red مصمم لأنظمة التخزين الشبكية NAS التي تعمل 24/7.`,`WD Red is engineered for 24/7 NAS (Network Attached Storage) environments.`,`Red = NAS`],
  [41,'hardware','mcq',`How does WD Red Pro differ from standard WD Red?`,[`It is slower and quieter`,`It is designed for medium-to-large enterprise NAS with higher workloads and vibration protection`,`It is only for surveillance cameras`,`It is for laptops only`],1,`قرص WD Red Pro مخصص لأنظمة NAS المتوسطة والكبيرة بمعدل أحمال أعلى وحماية من الاهتزاز.`,`WD Red Pro targets medium-to-large business NAS with higher workload ratings and vibration protection.`,`Red Pro = enterprise NAS`],
  [42,'hardware','mcq',`Which WD drive color is optimized for 24/7 HD surveillance and security camera systems (NVR/DVR)?`,[`WD Gold`,`WD Black`,`WD Purple`,`WD Blue`],2,`قرص WD Purple مخصص لأنظمة كاميرات المراقبة الأمنية عالية الدقة على مدار الساعة.`,`WD Purple is engineered for 24/7 HD surveillance DVR/NVR systems.`,`Purple = Surveillance`],
  [43,'hardware','mcq',`Which WD drive color is built for enterprise data centers requiring maximum reliability and heavy 24/7 workloads?`,[`WD Gold`,`WD Green`,`WD Blue`,`WD Purple`],0,`قرص WD Gold مخصص لمراكز البيانات المؤسسية ذات الاعتمادية القصوى والأحمال الثقيلة.`,`WD Gold is designed for enterprise data centers with maximum reliability.`,`Gold = Data Centers`],
  [44, "hardware", "tf", "An adapter card is a socket on the motherboard that holds an expansion slot.", ["False", "True"], 0, "خطأ: فتحة التوسعة (Expansion slot) هي المقبس على اللوحة الأم، وكرت التوسعة (Adapter card) هو الذي يُثبت فيها.", "False: The expansion slot is the socket on the motherboard; the adapter card is inserted into it.", "slot holds card"],
  [45,'hardware','tf',`Most RAM is nonvolatile, meaning data remains saved even when power is turned off.`,[`False`,`True`],0,`خطأ: معظم ذاكرة RAM متطايرة (Volatile) وتفقد بياناتها عند إطفاء الجهاز.`,`False: Most RAM is volatile and loses data when power is off.`,`RAM is volatile`],
  [46,'hardware','mcq',`Which unit contains adapter cards, processor chips, and memory chips?`,[`Drive Bay`,`System Unit (Motherboard)`,`Power Supply`,`Monitor`],1,`وحدة النظام (System Unit) وتحديداً اللوحة الأم تحتوي بطاقات التوسعة وشرائح المعالج والذاكرة.`,`The System Unit (on its motherboard) contains adapter cards, processor chips, and memory chips.`,`Exam Q24`],
  [47,'hardware','mcq',`In memory hierarchy, how do Registers compare to RAM?`,[`Registers are slower than Hard Disk`,`Registers are inside the CPU and are faster than RAM`,`Registers are external peripherals`,`Registers store files permanently`],1,`المسجلات (Registers) توجد داخل المعالج وهي أسرع من ذاكرة RAM.`,`Registers reside inside the CPU and operate much faster than RAM.`,`inside CPU`],
  [48,'hardware','mcq',`Which of the following is NOT an optical disc format listed in drive bays?`,[`DVD`,`CD`,`Zip disk`,`Processor register`],3,`محركات الأقراص في Drive Bays تشمل DVD و CD و Floppy و Zip، أما مسجل المعالج فداخل CPU.`,`Drive bays hold DVD, CD, Floppy, and Zip drives; processor registers are inside the CPU.`,`drive bays hold disk drives`],
  [49,'hardware','tf',`A bit (binary digit) represents the smallest unit of data, where 0 means OFF and 1 means ON.`,[`True`,`False`],0,`صحيح: البت هو أصغر وحدة بيانات ويمثل 0 (إيقاف) أو 1 (تشغيل).`,`True: A bit is the smallest data unit (0=OFF, 1=ON).`,`0=OFF, 1=ON`],
  [50,'hardware','mcq',`One Byte equals ______ bits, which provides enough combinations to represent ______ distinct characters.`,[`4 bits / 16`,`8 bits / 256`,`16 bits / 65536`,`8 bits / 128`],1,`البايت الواحد يساوي 8 بتات ويوفر 2^8 = 256 تركيبة لتمثيل الحروف والأرقام والرموز.`,`One Byte equals 8 bits, yielding 256 possible combinations for characters.`,`8 bits = 256 chars`],
  [51,'hardware','mcq',`Which component interprets and carries out the basic instructions that operate a computer?`,[`Motherboard`,`CPU (Processor)`,`Adapter Card`,`Hard Drive`],1,`المعالج (CPU) هو من يفسر وينفذ التعليمات الأساسية لتشغيل الحاسوب.`,`The CPU interprets and carries out the basic instructions that operate a computer.`,`interprets & carries out`],
  [52, "hardware", "tf", "Mainframes are the fastest, most powerful, and most expensive computers used for complex scientific calculations.", ["False", "True"], 0, "خطأ: الأسرع والأقوى والأغلى هي الحواسيب الفائقة (Supercomputers) وليست الـ Mainframes.", "False: Supercomputers, not mainframes, are the fastest, most powerful, and most expensive.", "Supercomputer"],
  [53,'hardware','mcq',`Which memory type must be constantly refreshed or it loses data even while power is on, and loses everything when power turns off?`,[`ROM`,`RAM (Dynamic RAM)`,`Flash Memory`,`DVD-R`],1,`ذاكرة RAM الديناميكية متطايرة وتفقد بياناتها عند انقطاع الطاقة.`,`RAM is volatile memory that loses data when power is turned off.`,`RAM volatile`],
  [54,'hardware','tf',`Drive bays are external USB sticks connected to the monitor.`,[`False`,`True`],0,`خطأ: حجرات الأقراص Drive Bays هي مساحات داخل وحدة النظام لتركيب محركات الأقراص.`,`False: Drive bays are open areas inside the system unit for disk drives.`,`inside system unit`],

  // === PORTS & ADAPTER CARDS (24) ===
  [55,'ports','mcq',`Which port transmits one bit of data at a time and connects slow-speed devices like a mouse, keyboard, or modem?`,[`Parallel port`,`Serial port`,`FireWire port`,`SCSI port`],1,`المنفذ التسلسلي (Serial port) ينقل بتاً واحداً في كل مرة للأجهزة البطيئة كالفأرة ولوحة المفاتيح.`,`A Serial port transmits one bit at a time for slow-speed devices like mouse/keyboard/modem.`,`one bit at a time`],
  [56,'ports','mcq',`Which port connects devices that can transfer more than one bit at a time, such as a printer?`,[`Serial port`,`Parallel port`,`MIDI port`,`IrDA port`],1,`المنفذ المتوازي (Parallel port) ينقل أكثر من بت في نفس الوقت ومناسب للطابعات.`,`A Parallel port transfers more than one bit at a time, commonly used for printers.`,`more than one bit / printer`],
  [57,'ports','mcq',`A single USB (Universal Serial Bus) port can connect up to how many different peripherals together in a daisy chain?`,[`15`,`63`,`127`,`256`],2,`منفذ USB يستطيع ربط حتى 127 جهازاً طرفياً عبر التوصيل المتسلسل (Daisy chain).`,`A USB port can connect up to 127 different peripherals via a daisy chain.`,`USB = 127`],
  [58,'ports','mcq',`PCs typically have how many USB ports on the front or back of the system unit?`,[`1 only`,`2 to 4`,`16 to 32`,`63`],1,`عادةً تحتوي الحواسيب الشخصية على منفذين إلى 4 منافذ USB في الأمام أو الخلف.`,`PCs typically feature two to four USB ports on the front or back.`,`2 to 4 USB ports`],
  [59,'ports','mcq',`Which special-purpose high-speed port can connect up to 63 different peripherals such as digital video cameras?`,[`Serial port`,`FireWire port`,`Parallel port`,`MIDI port`],1,`منفذ FireWire منفذ عالي السرعة يربط حتى 63 جهازاً مثل كاميرات الفيديو الرقمية.`,`A FireWire port is a high-speed special-purpose port supporting up to 63 devices.`,`FireWire = 63`],
  [60,'ports','mcq',`Which port is specifically used to connect musical instruments like electronic keyboards?`,[`SCSI`,`MIDI`,`IrDA`,`Parallel`],1,`منفذ MIDI (Musical Instrument Digital Interface) مخصص لربط الآلات الموسيقية الرقمية.`,`The MIDI port connects musical instruments to the computer.`,`musical instruments`],
  [61,'ports','mcq',`Which special-purpose port transmits data wirelessly using infrared light waves?`,[`Bluetooth`,`IrDA`,`FireWire`,`SCSI`],1,`منفذ IrDA (Infrared Data Association) ينقل البيانات لاسلكياً عبر الأشعة تحت الحمراء.`,`IrDA uses infrared light waves to transmit data wirelessly.`,`Infrared wireless`],
  [62,'ports','mcq',`Which adapter card increases processor speed?`,[`Video card`,`Accelerator card`,`Sound card`,`Modem card`],1,`بطاقة المسرّع (Accelerator card) تزيد سرعة المعالج.`,`An Accelerator card increases processor speed.`,`increases processor speed`],
  [63,'ports','mcq',`Which adapter card connects disk drives to the system?`,[`Disk controller card`,`Interface card`,`Network card`,`Game card`],0,`بطاقة متحكم الأقراص (Disk controller card) تربط محركات الأقراص.`,`A Disk controller card connects disk drives.`,`connects disk drives`],
  [64,'ports','mcq',`Which adapter card is used to connect a joystick?`,[`MIDI card`,`Game card`,`TV tuner card`,`I/O card`],1,`بطاقة الألعاب (Game card) تربط عصا التحكم (Joystick).`,`A Game card connects a joystick.`,`joystick`],
  [65,'ports','mcq',`Which adapter card connects input/output devices such as a printer or mouse, though it has been largely phased out?`,[`I/O card`,`Video capture card`,`Sound card`,`USB card`],0,`بطاقة I/O كانت تربط أجهزة الإدخال والإخراج كالطابعة والفأرة وتم الاستغناء عنها تدريجياً.`,`An I/O card connects input/output devices (printer/mouse) and is phased out.`,`I/O = phased out`],
  [66,'ports','mcq',`Which adapter card connects other peripherals such as mouse, CD, DVD, or scanner?`,[`Interface card`,`Accelerator card`,`TV tuner card`,`Modem card`],0,`بطاقة الواجهة (Interface card) تربط ملحقات أخرى مثل الماسح الضوئي و CD/DVD.`,`An Interface card connects peripherals like mouse, CD, DVD, and scanner.`,`scanner / CD / DVD`],
  [67,'ports','mcq',`Which adapter card connects computers via telephone or cable TV lines?`,[`Network card`,`Modem card`,`PC-to-TV converter`,`Sound card`],1,`بطاقة المودم (Modem card) تصل الحواسيب عبر خطوط الهاتف أو كابل التلفاز.`,`A Modem card connects computers via telephone or cable TV lines.`,`telephone / cable TV`],
  [68,'ports','mcq',`Which adapter card connects other computers and peripherals in a network?`,[`Modem card`,`Network card`,`MIDI card`,`USB card`],1,`بطاقة الشبكة (Network card) تربط الحاسوب بحواسيب وملحقات أخرى ضمن شبكة.`,`A Network card connects other computers and peripherals on a network.`,`connects other computers`],
  [69,'ports','mcq',`Which adapter card connects a television as an output display?`,[`TV tuner card`,`PC-to-TV converter card`,`Video capture card`,`Accelerator card`],1,`بطاقة محول PC-to-TV تربط التلفاز لعرض مخرجات الحاسوب.`,`A PC-to-TV converter connects a television.`,`connects a television`],
  [70,'ports','mcq',`Which adapter card allows viewing TV channels directly on the computer monitor?`,[`Video card`,`TV tuner card`,`PC-to-TV converter`,`Video capture card`],1,`بطاقة موالف التلفاز (TV tuner card) تتيح مشاهدة قنوات التلفاز على شاشة الحاسوب.`,`A TV tuner card allows viewing TV channels on the monitor.`,`view TV channels on monitor`],
  [71,'ports','mcq',`Which adapter card connects speakers or a microphone?`,[`MIDI card`,`Sound card`,`Video card`,`Interface card`],1,`بطاقة الصوت (Sound card) تربط السماعات والميكروفون.`,`A Sound card connects speakers or a microphone.`,`speakers or microphone`],
  [72,'ports','mcq',`Which adapter card connects a monitor to the computer?`,[`Video capture card`,`Video card`,`TV tuner card`,`Accelerator card`],1,`بطاقة الفيديو (Video card) تربط شاشة العرض بالحاسوب.`,`A Video card connects a monitor.`,`connects a monitor`],
  [73,'ports','mcq',`Which adapter card connects a video camera (camcorder) to capture video?`,[`Video card`,`Video capture card`,`TV tuner card`,`PC-to-TV converter`],1,`بطاقة التقاط الفيديو (Video capture card) تربط كاميرا الفيديو.`,`A Video capture card connects a video camera (camcorder).`,`video camera / camcorder`],
  [74,'ports','mcq',`Which adapter card specifically adds connections for USB 2.0 devices?`,[`USB card`,`FireWire card`,`SCSI card`,`I/O card`],0,`بطاقة USB card توفر منافذ لتوصيل أجهزة USB 2.0.`,`A USB card connects USB 2.0 devices.`,`USB 2.0 devices`],
  [75,'ports','mcq',`Which of the following is NOT listed among the five special-purpose ports?`,[`FireWire`,`MIDI`,`Bluetooth`,`HDMI`],3,`المنافذ الخاصة الخمسة في المنهج هي: FireWire و MIDI و SCSI و IrDA و Bluetooth.`,`The five special-purpose ports in IT101 are FireWire, MIDI, SCSI, IrDA, and Bluetooth.`,`5 special-purpose ports`],
  [76,'ports','tf',`A SCSI port is a special-purpose port used to attach specialized peripherals like high-speed disk drives and scanners.`,[`True`,`False`],0,`صحيح: منفذ SCSI من المنافذ الخاصة لربط الملحقات المتخصصة كمحركات الأقراص والماسحات.`,`True: SCSI is a special-purpose port for specialized peripherals like disk drives and scanners.`,`SCSI = special-purpose`],
  [77,'ports','tf',`Bluetooth is a wired port that requires a parallel cable.`,[`False`,`True`],0,`خطأ: البلوتوث تقنية لاسلكية لنقل البيانات عبر موجات الراديو قصيرة المدى.`,`False: Bluetooth is a wireless special-purpose port technology.`,`Bluetooth = wireless`],
  [78,'ports','mcq',`Which port is used to attach multiple USB peripherals one after another in a chain?`,[`Parallel daisy chain`,`USB daisy chain`,`Serial ring`,`BIOS port`],1,`منفذ USB يربط الأجهزة تباعاً في سلسلة تسمى Daisy chain.`,`USB supports attaching multiple peripherals in a daisy chain.`,`daisy chain`],

  // === SOFTWARE, OS & C VS C++ (24) ===
  [79,'software','mcq',`______ is a set of programs that coordinates all activities among computer hardware devices and allows users to run application software.`,[`Utility Programs`,`Operating System`,`Spreadsheets programs`,`Media programs`],1,`نظام التشغيل (Operating System) ينسق أنشطة العتاد ويتيح تشغيل البرامج التطبيقية.`,`An Operating System coordinates hardware activities and lets users run application software.`,`Exam Q18`],
  [80,'software','mcq',`Word Processing is considered:`,[`Operating System`,`Utility Programs`,`Application Software`,`Machine Code`],2,`برامج معالجة النصوص مثل Word تُعد من برمجيات التطبيقات (Application Software).`,`Word Processing is Application Software designed for specific user tasks.`,`Word Processing -> Application`],
  [81,'software','mcq',`Which software category performs maintenance-type tasks for the computer?`,[`Application Software`,`Utility Programs`,`Spreadsheets`,`Programming Languages`],1,`برامج الخدمات (Utility Programs) تقوم بمهام الصيانة وإدارة النظام.`,`Utility Programs perform maintenance-type tasks.`,`maintenance tasks`],
  [82,'software','mcq',`Compiled once, run many times (like translating a book to another language) describes:`,[`Interpreted programming language`,`Compiled programming language`,`Assembly script`,`HTML`],1,`اللغة المترجمة (Compiled) تترجم الكود مرة واحدة إلى كود آلة ثم تنفذ بسرعة عدة مرات مثل ترجمة كتاب.`,`A compiled language translates source code once into object code and runs fast many times.`,`Exam Q20: like translating a book`],
  [83,'software','mcq',`Which language type generates machine code on the fly with no compile step, making it slower to run?`,[`Compiled programming language`,`Interpreted programming language`,`C language`,`Machine Code`],1,`اللغة المفسَّرة (Interpreted) تنفذ مباشرة دون خطوة ترجمة مسبقة لكنها أبطأ في التشغيل.`,`Interpreted languages generate machine code on the fly—no compile step, but slower execution.`,`slower, no compile step`],
  [84,'software','tf',`Cracks (pirated software bypasses) are ethical if used for studying.`,[`False`,`True`],0,`خطأ: الكراكات غير أخلاقية (nonethical) وتنتهك حقوق الملكية الفكرية.`,`False: Using software cracks is nonethical.`,`Exam Q21: Cracks are nonethical`],
  [85,'software','mcq',`When users have the right to view and modify the source code freely, the software is:`,[`Closed source`,`Open source`,`Shareware`,`Firmware`],1,`البرمجيات مفتوحة المصدر (Open source) تمنح المستخدم حق الاطلاع على الشيفرة المصدرية وتعديلها مثل لينكس.`,`Open source software provides source code with the right to modify it (e.g., Linux).`,`Exam Q23: right to modify`],
  [86,'software','mcq',`Which file extensions represent compiled machine code rather than editable source code?`,[`.c / .cpp`,`.exe / .app`,`.txt / .py`,`.java / .cs`],1,`ملفات .exe و .app هي ملفات تنفيذية تحتوي كود الآلة وليست كوداً مصدرياً قابلاً للتعديل المباشر.`,`Executable files like .exe and .app contain machine code, whereas source code is editable.`,`editable vs .exe/.app`],
  [87,'software','mcq',`What type of error violates programming language rules (e.g., missing a semicolon ;)?`,[`Logic error`,`Syntax error`,`Runtime overflow`,`Hardware interrupt`],1,`الخطأ النحوي (Syntax error) ينتج عن مخالفة قواعد اللغة مثل نسيان الفاصلة المنقوطة.`,`A Syntax error violates language grammar rules (such as a missing semicolon).`,`missing semicolon`],
  [88,'software','mcq',`What type of error occurs during execution causing wrong output or a crash (e.g., dividing by zero)?`,[`Syntax error`,`Logic / Runtime error`,`Compiler warning`,`Linker error`],1,`الخطأ المنطقي (Logic error) أو خطأ التشغيل يسبب مخرجات خاطئة أو توقفاً مثل القسمة على صفر.`,`A Logic error causes wrong output or a crash during runtime (e.g., division by zero).`,`wrong output / divide by zero`],
  [93,'software','mcq',`Who created the C programming language, where, and in what year?`,[`Bjarne Stroustrup at Microsoft in 1985`,`Dennis Ritchie at Bell Laboratories in 1972`,`James Gosling at Sun in 1995`,`Guido van Rossum in 1991`],1,`أنشأ دينيس ريتشي (Dennis Ritchie) لغة C في مختبرات بيل (Bell Laboratories) عام 1972.`,`Dennis Ritchie created C at Bell Laboratories in 1972.`,`C: 1972 Bell Labs`],
  [94,'software','mcq',`Which operating system is C strongly associated with because C was developed to write it?`,[`Windows 11`,`macOS`,`UNIX`,`MS-DOS`],2,`ترتبط لغة C بقوة بنظام UNIX لأنها طُوّرت خصيصاً لكتابة نظام التشغيل UNIX.`,`C is strongly associated with UNIX, as it was developed to write the UNIX OS.`,`C -> UNIX`],
  [95,'software','mcq',`Why is learning C valuable for programmers?`,[`It is only used for web browsers`,`Its syntax is similar to Java, Python, C++, C# and it is a very fast compiled language`,`It requires no compiler`,`It cannot run on modern CPUs`],1,`لغة C سريعة جداً لأنها لغة مترجمة (Compiled) وصياغتها تشبه لغات Java و C++ و C# و Python.`,`C is a very fast compiled language whose syntax helps in learning Java, Python, C++, and C#.`,`fast compiled + similar syntax`],
  [97,'software','mcq',`What is the key difference between C and C++ mentioned in the introductory slides?`,[`C supports classes and objects while C++ does not`,`C++ is an extension of C that supports classes and objects, whereas C is procedural without classes`,`C++ is interpreted while C is compiled`,`They were created in 1999`],1,`الفرق الجوهري أن C++ امتداد للغة C وتدعم الأصناف والكائنات (Classes & Objects) بينما C إجرائية لا تدعمها.`,`C++ was developed as an extension of C supporting classes and objects, which C lacks.`,`C vs C++: classes & objects`],
  [98,'software','tf',`C is generally faster than interpreted languages like Python because C is a compiled programming language.`,[`True`,`False`],0,`صحيح: لغة C أسرع من اللغات المفسرة مثل بايثون لأنها تُترجم مسبقاً إلى كود الآلة.`,`True: C is very fast because it is a compiled language.`,`C is compiled & fast`],
  [99,'software','mcq',`Which tool graphically depicts the logical steps to carry out a task?`,[`Pseudocode`,`Flowchart`,`Hierarchy chart`,`Compiler`],1,`مخطط التدفق (Flowchart) يوضح رسومياً الخطوات المنطقية لتنفيذ المهمة.`,`A Flowchart graphically depicts logical steps to carry out a task.`,`graphically depicts`],
  [100,'software','mcq',`Which programming tool shows how the different parts (modules) of a program relate to each other?`,[`Flowchart`,`Hierarchy chart`,`Pseudocode`,`Syntax table`],1,`المخطط الهرمي (Hierarchy chart) يوضح علاقة أجزاء البرنامج المختلفة ببعضها.`,`A Hierarchy chart shows how different parts of a program relate to each other.`,`parts relate to each other`],
  [101,'software','mcq',`Which programming tool uses English-like phrases to outline a program's logic?`,[`Machine Code`,`Pseudocode`,`Binary Tree`,`Assembler`],1,`الشيفرة الزائفة (Pseudocode) تستخدم عبارات شبيهة بالإنجليزية لتخطيط البرنامج.`,`Pseudocode uses English-like phrases to outline a program.`,`English-like phrases`],
  [102, "software", "tf", "System software consists of Operating Systems and application programs such as word processors.", ["False", "True"], 0, "خطأ: برمجيات النظام تشمل نظم التشغيل وبرامج الخدمات (Utility Programs)، أما معالج النصوص فهو برنامج تطبيقي.", "False: System software is the OS and Utility Programs; a word processor is application software.", "OS + Utility"],

  // === NUMBERS & ACRONYMS (22) ===
  [103,'numbers','mcq',`One millisecond (ms) equals:`,[`One-thousandth of a second (10^-3 s)`,`One-millionth of a second (10^-6 s)`,`One-billionth of a second (10^-9 s)`,`One-trillionth of a second (10^-12 s)`],0,`الميلي ثانية (Millisecond) تساوي جزءاً من ألف من الثانية (1/1000).`,`A Millisecond is one-thousandth of a second.`,`milli = 10^-3`],
  [104,'numbers','mcq',`One microsecond (µs) equals:`,[`One-thousandth of a second`,`One-millionth of a second (10^-6 s)`,`One-billionth of a second`,`One-trillionth of a second`],1,`الميكروثانية (Microsecond) تساوي جزءاً من مليون من الثانية.`,`A Microsecond is one-millionth of a second.`,`micro = 10^-6`],
  [105,'numbers','mcq',`Memory access time is typically measured in nanoseconds (ns). One nanosecond equals:`,[`One-thousandth of a second`,`One-millionth of a second`,`One-billionth of a second (10^-9 s)`,`One-trillionth of a second`],2,`النانوثانية (Nanosecond) تساوي جزءاً من مليار من الثانية.`,`A Nanosecond is one-billionth of a second.`,`nano = 10^-9`],
  [106,'numbers','mcq',`One picosecond (ps) equals:`,[`One-billionth of a second`,`One-trillionth of a second (10^-12 s)`,`One-hundredth of a second`,`Ten seconds`],1,`البيكوثانية (Picosecond) تساوي جزءاً من تريليون من الثانية.`,`A Picosecond is one-trillionth of a second.`,`pico = 10^-12`],
  [107,'numbers','mcq',`It takes 1/10 of a second to blink your eye; in that same amount of time, a computer can perform up to:`,[`1,000 operations`,`100,000 operations`,`10 million operations`,`10 operations`],2,`في 1/10 من الثانية (رمشة عين) يستطيع الحاسوب تنفيذ ما يصل إلى 10 ملايين عملية.`,`In 1/10 second (eye blink), a computer can perform up to 10 million operations.`,`1/10 sec = 10M ops`],
  [108,'numbers','mcq',`What is the typical storage capacity range of a standard CD?`,[`1.44 MB`,`170 MB`,`673 – 768 MB`,`4.7 – 17.1 GB`],2,`سعة القرص المدمج CD تتراوح بين 673 إلى 768 ميجابايت.`,`A standard CD holds approximately 673 to 768 MB.`,`CD = 673-768 MB`],
  [109,'numbers','mcq',`What is the storage capacity range of a DVD?`,[`673 – 768 MB`,`4.7 – 17.1 GB`,`100 – 250 MB`,`1 – 2 TB`],1,`سعة قرص DVD تتراوح بين 4.7 إلى 17.1 جيجابايت.`,`A DVD capacity ranges from 4.7 GB to 17.1 GB.`,`DVD = 4.7-17.1 GB`],
  [110, "numbers", "mcq", "According to the IT101 slides, a Zip disk is equal in capacity to about how many floppy disks?", ["10", "170", "700", "1000"], 1, "قرص Zip يعادل في السعة حوالي 170 قرصاً مرناً (Floppy).", "A Zip disk holds about as much as 170 floppy disks.", "Zip = 170 floppies"],
  [111,'numbers','mcq',`In the IT101 course grading breakdown, what percentage is allocated to the Final Exam?`,[`20%`,`30%`,`50%`,`70%`],2,`توزيع الدرجات: 50% فاينل + 20% ميدتيرم + 10% كويزات + 20% عملي.`,`Course grading: 50% Final, 20% Midterm, 20% Quizzes, 10% Practical.`,`50% Final`],
  [112,'numbers','mcq',`What does the acronym CPU stand for?`,[`Computer Personal Unit`,`Central Processing Unit`,`Control Program Utility`,`Core Process Unit`],1,`CPU تعني وحدة المعالجة المركزية (Central Processing Unit).`,`CPU = Central Processing Unit.`,`CPU`],
  [113,'numbers','mcq',`What does RAM stand for?`,[`Read Access Memory`,`Random Access Memory`,`Rapid Action Module`,`Readily Available Memory`],1,`RAM تعني ذاكرة الوصول العشوائي (Random Access Memory).`,`RAM = Random Access Memory.`,`RAM`],
  [114,'numbers','mcq',`What does ROM stand for?`,[`Random Only Memory`,`Read-Only Memory`,`Read Output Module`,`Runtime Operation Memory`],1,`ROM تعني ذاكرة القراءة فقط (Read-Only Memory).`,`ROM = Read-Only Memory.`,`ROM`],
  [115,'numbers','mcq',`What does DIP stand for in chip packaging?`,[`Digital Input Port`,`Dual Inline Package`,`Data Interface Processor`,`Direct Internal Pin`],1,`DIP تعني حزمة مزدوجة الصفوف (Dual Inline Package) وتُستخدم لشرائح الذاكرة.`,`DIP = Dual Inline Package (holds memory chips).`,`DIP`],
  [116,'numbers','mcq',`What does PGA stand for in processor packaging?`,[`Program Gate Array`,`Pin Grid Array`,`Peripheral Graphic Adapter`,`Primary General Address`],1,`PGA تعني مصفوفة شبكة الدبابيس (Pin Grid Array) وتحمل شرائح المعالج.`,`PGA = Pin Grid Array (holds processor chips).`,`PGA`],
  [117,'numbers','mcq',`What does USB stand for?`,[`United System Bus`,`Universal Serial Bus`,`Universal Storage Bridge`,`User Service Bus`],1,`USB تعني الناقل التسلسلي العالمي (Universal Serial Bus).`,`USB = Universal Serial Bus.`,`USB`],
  [118,'numbers','mcq',`What does MIDI stand for?`,[`Memory Input Data Interface`,`Musical Instrument Digital Interface`,`Modular Internal Drive Index`,`Media Integrated Device Input`],1,`MIDI تعني الواجهة الرقمية للآلات الموسيقية.`,`MIDI = Musical Instrument Digital Interface.`,`MIDI`],
  [119,'numbers','mcq',`What does SCSI stand for?`,[`Serial Computer System Input`,`Small Computer System Interface`,`Standard Central Storage Index`,`System Control Speed Interface`],1,`SCSI تعني واجهة نظام الحاسوب الصغير (Small Computer System Interface).`,`SCSI = Small Computer System Interface.`,`SCSI`],
  [120,'numbers','mcq',`What does IrDA stand for?`,[`Internal Data Adapter`,`Infrared Data Association`,`Integrated Digital Array`,`Input Register Data Access`],1,`IrDA تعني جمعية البيانات بالأشعة تحت الحمراء (Infrared Data Association).`,`IrDA = Infrared Data Association.`,`IrDA`],
  [121,'numbers','mcq',`What does ASCII stand for?`,[`American Standard Code for Information Interchange`,`Advanced System Coding for Internet Interface`,`Automated Symbol Code for Input Integration`,`All Standard Characters in Information`],0,`ASCII تعني المعيار الأمريكي القياسي لتبادل المعلومات.`,`ASCII = American Standard Code for Information Interchange.`,`ASCII`],
  [122,'numbers','mcq',`What does EBCDIC stand for?`,[`Extended Binary Coded Decimal Interchange Code`,`Electronic Basic Code for Data Input Control`,`External Byte Coding Decimal Interface`,`Enhanced Bit Control Data Code`],0,`EBCDIC تعني شيفرة التبادل العشري المرمز ثنائياً الموسعة.`,`EBCDIC = Extended Binary Coded Decimal Interchange Code.`,`EBCDIC`],
  [123,'numbers','mcq',`What does GUI stand for?`,[`General User Input`,`Graphical User Interface`,`Global Utility Index`,`Guided Unit Integration`],1,`GUI تعني واجهة المستخدم الرسومية (Graphical User Interface).`,`GUI = Graphical User Interface.`,`GUI`],
  [124,'numbers','mcq',`What does NAS stand for in WD Red drives?`,[`Network Attached Storage`,`New Advanced System`,`Node Access Server`,`Nonvolatile Array Storage`],0,`NAS تعني التخزين المرفق بالشبكة (Network Attached Storage).`,`NAS = Network Attached Storage.`,`NAS`],

  // === NUMBER SYSTEMS & BINARY ARITHMETIC (28) ===
  [125,'numsys','mcq',`The binary equivalent of the decimal number 10 is:`,[`0010`,`1001`,`1010`,`1100`],2,`10 ÷ 2 = 5 والباقي 0، ثم 5÷2=2 والباقي 1، 2÷2=1 والباقي 0، 1÷2=0 والباقي 1 => 1010.`,`10 = 8 + 2 = 1010 in binary.`,`8+2 = 1010`],
  [126,'numsys','mcq',`Convert the binary number 10101 to its decimal equivalent:`,[`21`,`12`,`22`,`19`],0,`1×16 + 0×8 + 1×4 + 0×2 + 1×1 = 16 + 4 + 1 = 21.`,`10101₂ = 16 + 4 + 1 = 21₁₀.`,`Exam Bank Q4`],
  [127,'numsys','mcq',`The octal equivalent of the binary number 1100101.001010 is:`,[`624.12`,`145.12`,`154.12`,`145.21`],1,`نقسم 3 بتات من العلامة العشرية: (001)(100)(101).(001)(010) = 145.12₈.`,`Group 3 bits from decimal point: 001 100 101 . 001 010 = 145.12₈.`,`Exam Bank Q2: 3-bit groups`],
  [128,'numsys','mcq',`The hexadecimal representation of binary 1110 is:`,[`7`,`E`,`F`,`15`],1,`1110₂ = 8 + 4 + 2 + 0 = 14 = E في النظام السادس عشر.`,`1110₂ = 14₁₀ = E₁₆.`,`Exam Bank Q3: 14 = E`],
  [129,'numsys','mcq',`Which of the following is NOT a valid binary number?`,[`1111`,`101`,`11E`,`000`],2,`النظام الثنائي يحتوي على 0 و 1 فقط؛ الرمز E ينتمي للنظام السادس عشر.`,`11E contains 'E', which is invalid in base-2 binary.`,`Exam Bank Q5`],
  [130,'numsys','mcq',`Which of the following is a valid binary representation?`,[`(124)₂`,`1110`,`(10A)₂`,`(201)₂`],1,`1110 يحتوي أرقام 0 و 1 فقط؛ أما 2 و 4 و A فغير مسموحة في الثنائي.`,`1110 uses only 0 and 1; digits 2, 4, A are invalid in binary.`,`Exam Bank Q6`],
  [131,'numsys','mcq',`After counting 0, 1, 10, 11 in binary, what is the next binary number?`,[`11`,`100`,`101`,`12`],1,`0 (0)، 1 (1)، 10 (2)، 11 (3)، والعدد التالي هو 4 ويساوي 100 ثنائياً.`,`3₁₀ = 11₂, so 4₁₀ = 100₂.`,`Exam Bank Q8`],
  [132,'numsys','mcq',`What is the addition of the binary numbers (1111)₂ + (1100)₂?`,[`11011`,`10011`,`110110`,`10101`],0,`15 + 12 = 27. وبجمع البتات: 1111 + 1100 = 11011₂.`,`1111₂ (15) + 1100₂ (12) = 11011₂ (27).`,`Exam Bank Q9`],
  [133,'numsys','mcq',`In 2's complement (8-bit signed) representation, the number 11100101 represents which decimal number?`,[`+37`,`-27`,`-31`,`+27`],1,`أول بت 1 إذن سالب. نعكس البتات: 00011010 ثم نضيف 1: 00011011 = 16+8+2+1 = 27 => -27.`,`Sign bit is 1 (negative). Invert: 00011010 + 1 = 00011011 = 27, so -27.`,`Final 2021-2022 Q28`],
  [134,'numsys','mcq',`What is the 2's complement of the 4-bit binary number 1000?`,[`0111`,`0010`,`1000`,`0001`],2,`عكس 1000 هو 0111، وبإضافة 1 نحصل على 1000 مرة أخرى.`,`1's complement of 1000 is 0111; adding 1 gives 1000.`,`Exam Bank Q7`],
  [135,'numsys','mcq',`What is the octal representation of the hexadecimal number (1101.1)₁₆?`,[`10401.04`,`1040.4`,`1040.04`,`1101.1`],0,`نحول كل خانة Hex إلى 4 بتات: 0001 0001 0000 0001 . 0001 (نكمل أصفاراً 000100) ثم نجمع كل 3 بتات: 001 000 100 000 001 . 000 100 = 10401.04₈.`,`1101.1₁₆ = 0001 0001 0000 0001 . 0001₂ -> 3-bit groups: 10401.04₈.`,`Exam Bank Q10`],
  [136,'numsys','mcq',`What is the result of the hexadecimal multiplication (543)₁₆ × (F0A)₁₆?`,[`4F219E`,`4F209A`,`4F019A`,`4E219E`],0,`543₁₆ = 1347₁₀، F0A₁₆ = 3850₁₀، 1347 × 3850 = 5,185,950₁₀ = 4F219E₁₆.`,`543₁₆ (1347) × F0A₁₆ (3850) = 5,185,950₁₀ = 4F219E₁₆.`,`Exam Bank Q11`],
  [137,'numsys','mcq',`What is the base (radix) of the Decimal, Binary, Octal, and Hexadecimal systems respectively?`,[`10, 2, 8, 16`,`2, 8, 10, 16`,`10, 8, 2, 16`,`16, 10, 8, 2`],0,`العشري أساسه 10، الثنائي 2، الثماني 8، والسادس عشر 16.`,`Decimal=10, Binary=2, Octal=8, Hexadecimal=16.`,`Bases: 10, 2, 8, 16`],
  [138,'numsys','mcq',`In Hexadecimal (base 16), which letters represent decimal values 10 through 15?`,[`A=10, B=11, C=12, D=13, E=14, F=15`,`A=11 to F=16`,`H=10 to M=15`,`X=10 to Z=12`],0,`الحروف A..F تمثل القيم 10..15 على التوالي في النظام السادس عشر.`,`A=10, B=11, C=12, D=13, E=14, F=15.`,`Hex A-F`],
  [139,'numsys','mcq',`Convert the fractional binary number (0.101)₂ to decimal:`,[`0.5`,`0.625`,`0.75`,`0.375`],1,`1×(2^-1) + 0×(2^-2) + 1×(2^-3) = 0.5 + 0 + 0.125 = 0.625.`,`0.101₂ = 1/2 + 0/4 + 1/8 = 0.5 + 0.125 = 0.625.`,`Fractional binary`],
  [140,'numsys','mcq',`Convert decimal fraction 0.375 to binary:`,[`0.011`,`0.101`,`0.110`,`0.010`],0,`0.375×2=0.75 (0)، 0.75×2=1.5 (1)، 0.5×2=1.0 (1) => 0.011₂.`,`Multiply by 2: 0.75(0), 1.50(1), 1.00(1) => 0.011₂.`,`Multiply fraction by 2`],
  [141,'numsys','mcq',`Convert hexadecimal (2F)₁₆ to decimal:`,[`39`,`47`,`45`,`52`],1,`2×16 + 15×1 = 32 + 15 = 47.`,`(2F)₁₆ = (2 × 16) + 15 = 47₁₀.`,`2*16 + 15`],
  [142,'numsys','mcq',`Convert decimal 255 to hexadecimal:`,[`FE`,`FF`,`100`,`EF`],1,`255 ÷ 16 = 15 (F) والباقي 15 (F) => FF₁₆.`,`255 = 15×16 + 15 = FF₁₆.`,`255 = FF`],
  [143,'numsys','mcq',`Convert octal (75)₈ to binary:`,[`111101`,`110101`,`101111`,`111011`],0,`7 = 111 و 5 = 101 => 111101₂.`,`Each octal digit = 3 bits: 7=111, 5=101 => 111101₂.`,`7=111, 5=101`],
  [144,'numsys','mcq',`What is the binary subtraction (1010)₂ - (0011)₂?`,[`0111`,`0101`,`1001`,`0110`],0,`10 - 3 = 7، و 7 بالثنائي هي 0111₂.`,`1010₂ (10) - 0011₂ (3) = 0111₂ (7).`,`10 - 3 = 7`],
  [145,'numsys','mcq',`In binary addition, what is 1 + 1?`,[`1 with carry 0`,`0 with carry 1`,`1 with carry 1`,`2`],1,`في الجمع الثنائي: 1 + 1 = 0 ويحمل 1 (أي 10₂).`,`In binary addition, 1 + 1 = 0 with a carry of 1 (10₂).`,`1+1 = 10₂`],
  [146,'numsys','mcq',`In binary addition, what is 1 + 1 + 1 (sum of three 1s)?`,[`0 with carry 1`,`1 with carry 1`,`1 with carry 0`,`0 with carry 0`],1,`1 + 1 + 1 = 3 = 11₂، أي الناتج 1 مع حمل 1.`,`1 + 1 + 1 = 3₁₀ = 11₂ (sum 1, carry 1).`,`1+1+1 = 11₂`],
  [147,'numsys','mcq',`Convert binary 11010110 to hexadecimal:`,[`C6`,`D6`,`D4`,`B6`],1,`1101 = 13 (D)، 0110 = 6 => D6₁₆.`,`4-bit groups: 1101(D) 0110(6) = D6₁₆.`,`4-bit Hex groups`],
  [148,'numsys','mcq',`What is the 1's complement of 10110010?`,[`01001101`,`01001110`,`10110011`,`01010101`],0,`المكمل الأول يعكس كل بت (0 إلى 1 و 1 إلى 0): 01001101.`,`1's complement flips every bit: 10110010 -> 01001101.`,`Flip all bits`],
  [149,'numsys','mcq',`What is the 2's complement of 00101100?`,[`11010011`,`11010100`,`11010101`,`00101101`],1,`المكمل الأول = 11010011، نضيف 1 => 11010100.`,`Invert (11010011) + 1 = 11010100.`,`1's comp + 1`],
  [150,'numsys','mcq',`Perform binary addition: (10110)₂ + (01101)₂ = ?`,[`100011`,`100101`,`110011`,`011111`],0,`22 + 13 = 35 = 32 + 2 + 1 = 100011₂.`,`10110₂ (22) + 01101₂ (13) = 100011₂ (35).`,`22 + 13 = 35`],
  [151,'numsys','mcq',`Subtract using 2's complement (4-bit): (0111)₂ - (0010)₂ = ?`,[`0101`,`0110`,`0011`,`1101`],0,`7 - 2 = 5 = 0101₂. بالمكمل: 0111 + 1110 = (1)0101 نهمل الحمل => 0101.`,`0111 + (2's comp of 0010 = 1110) = 10101 -> discard carry = 0101 (5).`,`7 - 2 = 5`],
  [152, "numsys", "tf", "To convert an integer from decimal to binary, we repeatedly divide by 2 and read remainders from top to bottom.", ["False", "True"], 0, "خطأ: نقسم على 2 تكراراً ونقرأ البواقي من الأسفل للأعلى.", "False: The remainders are read from bottom to top.", "bottom to top"],

  // === LOGIC GATES & BOOLEAN ALGEBRA (26) ===
  [153,'logic','mcq',`How many possible input combinations exist for a logic gate with n inputs?`,[`2n`,`n + 1`,`2^n`,`n^2`],2,`عدد التركيبات الممكنة لجدول الحقيقة لبوابة لها n مدخلات هو 2^n.`,`A gate with n inputs has 2^n possible input combinations.`,`Exam Bank Q12: 2^n`],
  [154,'logic','mcq',`What determines the output of a combinational circuit?`,[`Its input values only`,`Its input values and previous output history`,`The clock signal only`,`Only the power source`],0,`الدائرة التوافقية (Combinational circuit) يعتمد خرجها على قيم المدخلات الحالية فقط.`,`A combinational circuit's output depends solely on its current input values.`,`Exam Bank Q13`],
  [155,'logic','mcq',`According to DeMorgan's Theorems, what is (AB)' equal to?`,[`A' · B'`,`A' + B'`,`A + B`,`A' · B`],1,`قانون دي مورجان الأول: نفي الضرب يتحول لجمع المنفيين (AB)' = A' + B'.`,`DeMorgan's Theorem: (AB)' = A' + B'.`,`DeMorgan: (AB)' = A'+B'`],
  [156,'logic','mcq',`According to DeMorgan's Theorems, what is (A + B)' equal to?`,[`A' + B'`,`A' · B'`,`AB`,`A + B'`],1,`قانون دي مورجان الثاني: نفي الجمع يتحول لضرب المنفيين (A + B)' = A' · B'.`,`DeMorgan's Theorem: (A + B)' = A' · B'.`,`DeMorgan: (A+B)' = A'B'`],
  [157,'logic','mcq',`According to Boolean laws, what does (A + B)(A' · B') equal?`,[`1`,`0`,`AB`,`AB'`],1,`من دي مورجان A'·B' = (A+B)'. إذن المقدار هو X · X' = 0 دائماً.`,`Since A'·B' = (A+B)', the expression is (A+B)(A+B)' = 0.`,`Final 2021-2022: X·X' = 0`],
  [158,'logic','mcq',`Exclusive-OR (XOR) logic gates can be constructed from which basic logic gates?`,[`OR gates only`,`AND gates and NOT gates only`,`AND gates, OR gates, and NOT gates`,`Buffer gates only`],2,`بوابة XOR (A'B + AB') يمكن بناؤها باستخدام بوابات AND و OR و NOT.`,`XOR = A'B + AB', so it can be constructed from AND, OR, and NOT gates.`,`Final 2021-2022 Q27`],
  [159,'logic','mcq',`Which gate outputs 1 ONLY when all inputs are 1?`,[`OR`,`AND`,`XOR`,`NAND`],1,`بوابة AND تعطي 1 فقط عندما يكون كلا المدخلين 1.`,`The AND gate outputs 1 only when both inputs are 1.`,`AND rule`],
  [160,'logic','mcq',`Which gate outputs 1 if AT LEAST ONE input is 1?`,[`AND`,`OR`,`NOR`,`XNOR`],1,`بوابة OR تعطي 1 إذا كان أحد المدخلات على الأقل 1.`,`The OR gate outputs 1 if at least one input is 1.`,`OR rule`],
  [161,'logic','mcq',`Which gate inverts its single input (0 becomes 1, 1 becomes 0)?`,[`Buffer`,`NOT (Inverter)`,`AND`,`XOR`],1,`بوابة NOT (العاكس) تعكس قيمة المدخل.`,`The NOT gate (Inverter) flips the input value.`,`NOT flips input`],
  [162,'logic','mcq',`Which gate outputs the exact same logic value as its single input (X = A)?`,[`NOT`,`Buffer`,`NAND`,`NOR`],1,`بوابة العازل (Buffer) تمرر نفس قيمة المدخل (X = A).`,`A Buffer outputs the same value as its input (X = A).`,`Buffer: X = A`],
  [163,'logic','mcq',`What is the Boolean expression and output sequence (for 00, 01, 10, 11) of a NAND gate?`,[`X = (AB)' -> 1, 1, 1, 0`,`X = (AB)' -> 0, 0, 0, 1`,`X = (A+B)' -> 1, 0, 0, 0`,`X = A'B+AB' -> 0, 1, 1, 0`],0,`بوابة NAND هي نفي AND، فتكون معادلتها (AB)' ومخرجاتها 1, 1, 1, 0.`,`NAND is the inverse of AND: X = (AB)', outputs 1, 1, 1, 0.`,`NAND = (AB)'`],
  [164,'logic','mcq',`What is the Boolean expression and output sequence (for 00, 01, 10, 11) of a NOR gate?`,[`X = (A+B)' -> 1, 0, 0, 0`,`X = (AB)' -> 1, 1, 1, 0`,`X = A+B -> 0, 1, 1, 1`,`X = (A⊕B)' -> 1, 0, 0, 1`],0,`بوابة NOR هي نفي OR، معادلتها (A+B)' ومخرجاتها 1, 0, 0, 0.`,`NOR is the inverse of OR: X = (A+B)', outputs 1, 0, 0, 0.`,`NOR = (A+B)'`],
  [165,'logic','mcq',`What is the Boolean expression and output rule for an XOR gate?`,[`X = A'B + AB' -> 1 when inputs are DIFFERENT (0, 1, 1, 0)`,`X = A'B' + AB -> 1 when inputs are EQUAL (1, 0, 0, 1)`,`X = AB -> 0, 0, 0, 1`,`X = (AB)' -> 1, 1, 1, 0`],0,`بوابة XOR تعطي 1 عندما يختلف المدخلان (A != B)، ومعادلتها A'B + AB'.`,`XOR outputs 1 when inputs differ: X = A'B + AB' (0, 1, 1, 0).`,`XOR = different inputs`],
  [166,'logic','mcq',`What is the Boolean expression and output rule for an XNOR gate?`,[`X = (A ⊕ B)' = A'B' + AB -> 1 when inputs are EQUAL (1, 0, 0, 1)`,`X = A'B + AB' -> 0, 1, 1, 0`,`X = (A+B)' -> 1, 0, 0, 0`,`X = AB -> 0, 0, 0, 1`],0,`بوابة XNOR هي نفي XOR وتعطي 1 عندما يتساوى المدخلان (A == B)، ومعادلتها A'B' + AB.`,`XNOR is (A ⊕ B)' = A'B' + AB, outputting 1 when inputs are equal (1, 0, 0, 1).`,`XNOR = equal inputs`],
  [167,'logic','mcq',`Which Boolean law is represented by A(B + C) = AB + AC?`,[`Associative Law`,`Commutative Law`,`Distributive Law`,`DeMorgan's Law`],2,`قانون التوزيع (Distributive Law) يوزع الضرب على الجمع: A(B+C) = AB + AC.`,`A(B + C) = AB + AC is the Distributive Law.`,`Distributive`],
  [168,'logic','mcq',`Which Boolean law is represented by A + (B + C) = (A + B) + C?`,[`Distributive Law`,`Associative Law`,`Commutative Law`,`Identity Law`],1,`قانون الدمج/التجميع (Associative Law): A + (B + C) = (A + B) + C.`,`A + (B + C) = (A + B) + C is the Associative Law.`,`Associative`],
  [169,'logic','mcq',`Which Boolean law is represented by A + B = B + A?`,[`Commutative Law`,`Associative Law`,`Distributive Law`,`Complement Law`],0,`قانون التبديل (Commutative Law): A + B = B + A.`,`A + B = B + A is the Commutative Law.`,`Commutative`],
  [170,'logic','mcq',`Solve for X in a circuit where A and B feed an OR gate, its output and C feed an AND gate, and that output with D feeds a final OR gate:`,[`A + BC + D`,`((A + B)C) + D`,`D(A + B + C)`,`(AC + BC)D`],1,`الخرج من (A OR B) يدخل مع C في AND ليعطي (A+B)C، ثم يدخل مع D في OR ليعطي ((A+B)C) + D.`,`OR(A,B) -> AND with C -> OR with D yields ((A + B)C) + D.`,`Final 2021-2022 circuit`],
  [171,'logic','mcq',`If a circuit realizes Y = (A' + B')C + (DE)' using DeMorgan's theorem, which expression is equivalent?`,[`Y = (AB)'C + D' + E'`,`Y = AB + C + DE`,`Y = A'B'C + DE`,`Y = A + B + C + D + E`],0,`بتطبيق دي مورجان: (AB)' = A'+B' و (DE)' = D'+E'. إذن Y = (AB)'C + D' + E'.`,`By DeMorgan's laws, (A'+B')=(AB)' and (DE)'=D'+E'.`,`DeMorgan expansion`],
  [172,'logic','mcq',`Simplify the Boolean expression: A + A'`,[`0`,`1`,`A`,`A'`],1,`أي متغير أو نفيه يساوي دائماً 1 لأن أحدهما حتماً 1.`,`A + A' = 1 always (Complement Law).`,`A + A' = 1`],
  [173,'logic','mcq',`Simplify the Boolean expression: A · A'`,[`0`,`1`,`A`,`2A`],0,`أي متغير مضروب في نفيه يساوي دائماً 0 لأن أحدهما حتماً 0.`,`A · A' = 0 always (Complement Law).`,`A · A' = 0`],
  [174,'logic','mcq',`Simplify the Boolean expression: A + 1`,[`A`,`0`,`1`,`A'`],2,`في الجبر البولياني، جمع أي متغير مع 1 يعطي 1 دائماً (Annulment Law).`,`In Boolean algebra, A + 1 = 1.`,`A + 1 = 1`],
  [175,'logic','mcq',`Simplify the Boolean expression: A · 0`,[`A`,`1`,`0`,`A'`],2,`ضرب أي متغير في 0 يعطي 0 دائماً.`,`In Boolean algebra, A · 0 = 0.`,`A · 0 = 0`],
  [176,'logic','mcq',`If A = 1 and B = 0, what are the outputs of (AND, OR, XOR, XNOR) respectively?`,[`(0, 1, 1, 0)`,`(1, 1, 0, 1)`,`(0, 0, 1, 0)`,`(0, 1, 0, 1)`],0,`للمدخلين (1, 0): AND=0، OR=1، XOR=1 (مختلفان)، XNOR=0.`,`For A=1, B=0: AND=0, OR=1, XOR=1, XNOR=0.`,`A=1, B=0`],
  [177,'logic','mcq',`If A = 1 and B = 1, what are the outputs of (NAND, NOR, XOR, XNOR) respectively?`,[`(0, 0, 0, 1)`,`(1, 0, 1, 0)`,`(0, 1, 0, 1)`,`(1, 1, 0, 1)`],0,`للمدخلين (1, 1): NAND=0، NOR=0، XOR=0 (متساويان)، XNOR=1.`,`For A=1, B=1: NAND=0, NOR=0, XOR=0, XNOR=1.`,`A=1, B=1`],
  [178, "logic", "tf", "Double negation (A')' always equals A'.", ["False", "True"], 0, "خطأ: نفي النفي إثبات، أي (A')' = A.", "False: (A')' equals A, not A'.", "(A')' = A"],

  // === ALGORITHMS & FLOWCHARTS (22) ===
  [179,'algo','mcq',`Which of the following is NOT a standard way to represent algorithms?`,[`Pseudocodes`,`Syntax`,`Programs`,`Flowcharts`],1,`يمكن تمثيل الخوارزميات بشيفرة زائفة أو برامج أو مخططات تدفق، أما Syntax فهي قواعد اللغة.`,`Algorithms are represented as pseudocodes, programs, or flowcharts—not "syntax".`,`Final 2021-2022 Q32`],
  [180,'algo','mcq',`When an algorithm is written in the form of a programming language, it becomes a:`,[`Flowchart`,`Program`,`Pseudocode`,`Syntax`],1,`عندما تُكتب الخوارزمية بلغة برمجة تصبح برنامجاً (Program).`,`An algorithm written in a programming language becomes a Program.`,`Final 2021-2022 Q33`],
  [181,'algo','mcq',`A ______ is a diagram that depicts the flow of a program.`,[`Algorithm`,`Hash Table`,`Flowchart`,`Compiler`],2,`مخطط التدفق (Flowchart) هو رسم تخطيطي يوضح مسار تدفق البرنامج.`,`A Flowchart is a diagram depicting the flow of a program.`,`Final 2021-2022 Q34`],
  [182,'algo','mcq',`In a flowchart, which operations are represented by a parallelogram?`,[`Input / Output`,`Assignment / Process`,`Comparison / Decision`,`Start / Stop`],0,`متوازي الأضلاع (Parallelogram) يمثل عمليات الإدخال والإخراج (Input/Output).`,`Parallelograms represent Input/Output operations in flowcharts.`,`Final 2021-2022 Q35`],
  [183,'algo','mcq',`In a flowchart, which symbol represents a Decision / Condition (branching)?`,[`Rectangle`,`Diamond`,`Oval / Terminal`,`Parallelogram`],1,`المعين (Diamond) يمثل القرار أو الشرط (Decision/Condition).`,`A Diamond represents a decision or condition.`,`Diamond = Decision`],
  [184,'algo','mcq',`In a flowchart, which symbol represents Start and Stop (Terminal)?`,[`Rectangle`,`Diamond`,`Oval / Rounded Terminal`,`Circle`],2,`الشكل البيضاوي (Oval/Terminal) يمثل بداية ونهاية المخطط.`,`An Oval (Terminal) represents Start and Stop.`,`Oval = Start/Stop`],
  [185,'algo','mcq',`In a flowchart, which symbol represents Processing / Calculation / Assignment?`,[`Rectangle`,`Parallelogram`,`Diamond`,`Hexagon`],0,`المستطيل (Rectangle) يمثل عمليات المعالجة والحساب والتعيين.`,`A Rectangle represents processing or assignment steps.`,`Rectangle = Process`],
  [186,'algo','mcq',`If you know the exact repetition boundaries in advance, which loop construct should you use?`,[`While`,`For`,`Do-while`,`If-else`],1,`عند معرفة حدود التكرار مسبقاً يُفضل استخدام حلقة For.`,`Use a For construct when repetition boundaries are known.`,`Midterm 2023 Q16`],
  [187,'algo','mcq',`What is the output of this algorithm when a = 3 and b = 4?\nStep 1: Get values for a and b\nStep 2: loop until a > b\nStep 3: Print the values of a, b\nStep 4: Add 1 to a\nStep 5: End loop`,[`3 4 4 4`,`3 4 3 4`,`4 4 4 4`,`3 4 4 3`],0,`الدورة 1: a=3<=4 يطبع 3 4 ويصبح a=4. الدورة 2: a=4<=4 يطبع 4 4 ويصبح a=5. يتوقف عند a>b. الناتج: 3 4 4 4.`,`Iter 1 (3<=4): prints 3 4, a->4. Iter 2 (4<=4): prints 4 4, a->5. Loop ends (5>4). Output: 3 4 4 4.`,`Final 2021-2022 Trace`],
  [188,'algo','mcq',`What does the following algorithm do?\nSet sum=0, i=1\nLoop until i > 5: read n; sum = sum + n; i = i + 1\nPrint sum`,[`Finds the average of 5 numbers`,`Reads 5 numbers and prints their sum`,`Prints numbers 1 to 5`,`Finds the largest of 5 numbers`],1,`الحلقة تتكرر 5 مرات (i من 1 إلى 5) لقراءة 5 أرقام وجمعها ثم طباعة المجموع sum.`,`It loops 5 times (i=1..5), reads 5 numbers, and prints their sum.`,`Final 2021-2022 Q38`],
  [189,'algo','mcq',`What is the output of this algorithm for a = 3 and b = 4?\nWhile a < b do\n  Print the values of a, b\n  Add 2 to a\nEnd loop`,[`3 4`,`3 4 5 4`,`4 4`,`Nothing`],0,`عند a=3 و b=4 الشرط a < b صحيح فيطبع 3 4، ثم تصبح a=5 فيختل الشرط (5 < 4 خطأ) وتتوقف الحلقة.`,`When a=3, b=4: 3<4 is true -> prints 3 4, a becomes 5 -> 5<4 is false -> stops. Output: 3 4.`,`Final 2022-2023 Trace`],
  [190,'algo','mcq',`After the following code executes, what will product equal?\nproduct = 2;\nwhile (product <= 1000)\n  product = 2 * product;`,[`1000`,`1024`,`512`,`2000`],1,`تتضاعف القيمة: 2, 4, 8, 16, 32, 64, 128, 256, 512، ولأن 512 <= 1000 يضرب في 2 ليصبح 1024 ويتوقف.`,`Powers of 2: 512 <= 1000 so it multiplies once more to 1024, then stops.`,`Exam Bank Q85: 1024`],
  [191,'algo','tf',`After executing: x = 20; while (x <= 100) { x = x + 1; } x = x + 99; x = x - 200; the final value of x equals 1000.`,[`False`,`True`],0,`خطأ: تنتهي الحلقة عند x=101، ثم 101+99=200، ثم 200-200 = 0 (وليس 1000).`,`False: Loop ends at x=101, then 101+99=200, then 200-200=0.`,`Exam Bank Q87: x = 0`],
  [192,'algo','tf',`The statements x = 5; x = x + 1; set x to 5 first, then take 5, add 1, and set x to 6.`,[`True`,`False`],0,`صحيح: هذا معنى التعيين المتسلسل في البرمجة.`,`True: x is assigned 5, then updated to 5 + 1 = 6.`,`Exam Bank Q86`],
  [193,'algo','tf',`Any algorithm is automatically a computer program.`,[`False`,`True`],0,`خطأ: الخوارزمية خطة منطقية لحل مشكلة، وتصبح برنامجاً فقط عند كتابتها بلغة برمجة.`,`False: An algorithm becomes a program only when written in a programming language.`,`Exam Bank Q88`],
  [194,'algo','tf',`In computer science, an algorithm refers to a special step-by-step method useable by a computer for solving a problem.`,[`True`,`False`],0,`صحيح: الخوارزمية طريقة خطوة بخطوة لحل مشكلة.`,`True: An algorithm is a step-by-step method for solving a problem.`,`Exam Bank Q87b`],
  [195,'algo','mcq',`In the Postage Stamps problem ("1 stamp for every 5 sheets or fraction"), how many stamps are needed for 12 sheets?`,[`2`,`3`,`4`,`12`],1,`12 ÷ 5 = 2.4، وبأخذ السقف (Ceiling) نحتاج 3 طوابع.`,`12 / 5 = 2.4, rounded up (ceiling) = 3 stamps.`,`Stamps = ceil(sheets/5)`],
  [196,'algo','mcq',`In the NYC Streets problem (finding whether a numbered street is Eastbound or Westbound), what decides the direction?`,[`Even/Odd street number (Even = Eastbound, Odd = Westbound)`,`Only GPS`,`Alphabetical order`,`Traffic lights`],0,`الشوارع الزوجية تتجه شرقاً والفردية تتجه غرباً في مثال شوارع نيويورك.`,`Even-numbered streets are one-way Eastbound; odd-numbered streets are Westbound.`,`NYC Streets rule`],
  [197,'algo','mcq',`In the Quadratic Roots algorithm for ax^2 + bx + c = 0, what does the discriminant (b^2 - 4ac) < 0 indicate?`,[`Two equal real roots`,`Two distinct real roots`,`No real roots (complex roots)`,`Division by zero`],2,`عندما يكون المميز سالباً (b^2 - 4ac < 0) لا توجد جذور حقيقية للمعادلة.`,`If b^2 - 4ac < 0, there are no real roots.`,`Discriminant < 0`],
  [198,'algo','mcq',`Which relational operator represents "Not equal to" in standard flowchart/pseudocode notation?`,[`==`,`!=`,`>=`,`<=`],1,`المعامل != يمثل "لا يساوي".`,`The operator != represents "Not equal to" in pseudocode/flowcharts.`,`!= means Not Equal`],
  [199,'algo','mcq',`What are the three fundamental control structures in structured programming?`,[`Sequence, Decision (Selection), and Repetition (Loop)`,`Input, Output, and Storage`,`Pointer, Array, and Struct`,`Goto, Jump, and Halt`],0,`هياكل التحكم الثلاثة الأساسية هي: التتابع (Sequence) والاختيار (Decision) والتكرار (Repetition).`,`The three basic control structures are Sequence, Decision, and Repetition.`,`3 Control Structures`],
  [200, "algo", "mcq", "In the \"Class Average\" pseudocode from the lecture, when does the Do While loop stop reading grades?", ["When there are no more data", "When a grade equals 100", "After exactly 10 grades", "When the average reaches 50"], 0, "الحلقة مكتوبة Do While there are more data، فتتوقف عندما لا توجد بيانات أخرى.", "The loop runs Do While there are more data, so it stops when no data remain.", "Do While more data"],
];

// === Past-exam supplement (ids 201-247) ===
(function(){
const M=(id,c,q,o,a,ar,en,cl)=>RAW_QUESTIONS.push([id,c,'mcq',q,o,a,ar,en,cl]);
const T=(id,c,q,v,ar,en,cl)=>RAW_QUESTIONS.push([id,c,'tf',q,['True','False'],v?0:1,ar,en,cl]);
const CIRC=`Circuit with inputs a, b, c: x = (a + b')' + b'·c and y = b'·c. `;
M(201,'logic',CIRC+`For a=1, b=0, c=1, what are x and y?`,[`x=0, y=0`,`x=0, y=1`,`x=1, y=1`,`x=1, y=0`],2,`b'=1، فـ y = 1·1 = 1. وa+b' = 1 فيكون (a+b')' = 0، ثم x = 0 + 1 = 1.`,`b'=1, y=1·1=1; (a+b')'=0; x=0+1=1.`,`Final 2021-22 / 2022-23 circuit`);
M(202,'logic',CIRC+`For a=0, b=0, c=0, what are x and y?`,[`x=0, y=0`,`x=1, y=0`,`x=0, y=1`,`x=1, y=1`],0,`b'=1 فـ y = 1·0 = 0. وa+b' = 1 فيكون (a+b')'=0، فـ x = 0+0 = 0.`,`y=1·0=0; (0+1)'=0; x=0+0=0.`,`Final 2021-22 / 2022-23 circuit`);
M(203,'logic',CIRC+`Which expression is x after simplification?`,[`a'b + b'c`,`ab + b'c`,`a'b' + bc`,`a + b'c`],0,`بتطبيق De Morgan: (a+b')' = a'·b، فتصبح x = a'b + b'c.`,`De Morgan: (a+b')' = a'b, so x = a'b + b'c.`,`De Morgan`);
M(204,'logic',`A NAND-only circuit: AB goes to a NAND, its output goes with C into a second NAND; D and E go to a NAND whose output is inverted by another NAND; the two branches meet in a final NAND giving Y. What is Y?`,[`(A' + B')C + (DE)'`,`ABC + DE`,`(A + B)C + DE`,`(AB)'C' + DE`],0,`الفرع الأول (AB)'·C ثم نفيه، والفرع الثاني DE. البوابة الأخيرة: Y = [((AB)'C)' · DE]' = (AB)'C + (DE)' = (A'+B')C + (DE)'.`,`Y = [((AB)'·C)'·(DE)]' = (AB)'C + (DE)' = (A'+B')C + (DE)'.`,`Final 2021-22 NAND circuit`);
M(205,'logic',`A 3-variable truth table (A, B, C) has Y = 1 in every row where B = 0 and Y = 0 in every row where B = 1. What is Y?`,[`B'`,`B`,`A'C`,`A + C`],0,`Y تعتمد على B فقط وتعاكسه، إذن Y = B' (NOT B).`,`Y depends only on B and is its inverse: Y = B'.`,`Final: Y = NOT(B)`);
M(206,'logic',`A circuit has an upper branch computing A'B' and a lower branch computing AB, joined by an OR gate. Which gate does it realize?`,[`XOR`,`XNOR`,`NAND`,`NOR`],1,`X = A'B' + AB تساوي 1 عندما يتساوى المدخلان، وهذه هي XNOR.`,`X = A'B' + AB is 1 when inputs are equal: XNOR.`,`Bank 2020-21 circuit`);
M(207,'logic',`Circuit: A and B enter an OR gate, its output enters an AND gate with C, and that output enters an OR gate with D. What is X?`,[`(A + B)C + D`,`(A + B)(C + D)`,`ABC + D`,`A + BC + D`],0,`OR ثم AND مع C ثم OR مع D: X = ((A + B)C) + D.`,`OR → AND with C → OR with D: X = (A+B)C + D.`,`Midterm 2023 circuit`);
T(208,'logic',`According to Boolean laws, (A OR B) OR (A' AND B') = 1.`,true,`A'B' = (A+B)' بحسب De Morgan. وبفرض Z = A+B تصبح المعادلة Z + Z' = 1.`,`A'B' = (A+B)' (De Morgan); with Z = A+B it becomes Z + Z' = 1.`,`Final 2022-23`);
M(209,'logic',`A(A + B) = ?`,[`A`,`B`,`A + B`,`AB`],0,`قانون الامتصاص: A(A+B) = AA + AB = A + AB = A.`,`Absorption law: A(A+B) = A.`,`Absorption`);
M(210,'logic',`(A + B)(A' · B') = ?`,[`0`,`1`,`A`,`B`],0,`A'B' = (A+B)'، فالناتج Z·Z' = 0.`,`A'B' = (A+B)', so the product is Z·Z' = 0.`,`Final 2021-22`);
T(211,'logic',`The truth table 00→0, 01→1, 10→1, 11→0 describes a NOR gate.`,false,`خطأ: هذا الجدول لبوابة XOR، أما NOR فمخرجها 1 فقط عند 00.`,`False: that table is XOR; NOR outputs 1 only for 00.`,`XOR vs NOR`);
M(212,'logic',`(A + B)'(A' + B')' = ?`,[`0`,`1`,`AB`,`A + B`],0,`(A+B)' = A'B' و(A'+B')' = AB، فالناتج (A'B')(AB) = 0.`,`(A'B')(AB) = 0.`,`Sheet 2`);
M(213,'logic',`(X + Y)(X + Y') = ?`,[`X`,`Y`,`XY`,`X + Y`],0,`X + YY' = X + 0 = X.`,`X + YY' = X.`,`Sheet 2`);
M(214,'logic',`XY + XY' = ?`,[`X`,`Y`,`X + Y`,`0`],0,`X(Y + Y') = X·1 = X.`,`X(Y+Y') = X.`,`Sheet 2`);
const FINE=`Fine rules: if D <= 10 then Fine = 0.4·D; if 10 < D <= 20 then Fine = 0.4·10 + (D-10)·0.6; if D > 20 then Fine = 0.4·10 + 0.6·10 + (D-20)·0.8. `;
M(215,'algo',FINE+`What is Fine for D = 12?`,[`4.8`,`5.2`,`7.2`,`4.6`],1,`10 < 12 <= 20: 4 + (12-10)·0.6 = 4 + 1.2 = 5.2.`,`4 + 2·0.6 = 5.2.`,`Fine flowchart`);
M(216,'algo',FINE+`What is Fine for D = 21?`,[`10.8`,`10`,`8.4`,`16.8`],0,`D > 20: 4 + 6 + (21-20)·0.8 = 10.8.`,`4 + 6 + 0.8 = 10.8.`,`Fine flowchart`);
M(217,'algo',FINE+`What is Fine for D = 10?`,[`4`,`6`,`4.6`,`10`],0,`D <= 10: 0.4·10 = 4.`,`0.4·10 = 4.`,`Fine flowchart`);
M(218,'algo',`Flowchart: Input a, b; m = 0; while a >= b: a = a - b, m = m + 1; Print m, a. What is printed for a = 17, b = 5?`,[`3 2`,`2 3`,`4 2`,`3 0`],0,`تُطرح 5 ثلاث مرات (17→12→7→2) فتكون m=3 وa=2؛ أي ناتج القسمة والباقي.`,`17→12→7→2: m=3, a=2 (quotient and remainder).`,`Division by subtraction`);
M(219,'algo',`A flowchart tests whether A is divisible by 2 and/or 5. What does it print for A = 17?`,[`divisible by 2`,`divisible by 5`,`divisible by 2 and 5`,`neither divisible by 2 nor 5`],3,`17 لا تقبل القسمة على 2 ولا على 5.`,`17 is divisible by neither 2 nor 5.`,`Divisibility flowchart`);
T(220,'algo',`The flow chart accepts the age of a person and checks whether he/she is 18 years or more. (The decision box in the figure reads "Is age =< 18?")`,false,`حسب نموذج الإجابة الرسمي (Final 2021-2022 وبنك 2020-2021) الإجابة False.`,`The official answer key marks this False.`,`Age flowchart trap`);
M(221,'algo',`What is the purpose of a flowchart that reads A, B, C and compares them, ending with an output named LARGEST?`,[`Find the largest value of A, B and C`,`Find the sum`,`Sort the numbers`,`Find the average`],0,`المخرج LARGEST يدل على إيجاد أكبر قيمة بين الأرقام الثلاثة.`,`Output LARGEST means it finds the largest of three numbers.`,`Largest of 3`);
const R=`Result = 1; loop: Result = Result * N; N = N - 1; until N <= 0; Print Result, N. `;
M(222,'algo',R+`What is printed for N = 4?`,[`24 0`,`0 24`,`10 0`,`24 4`],0,`4·3·2·1 = 24 وتنتهي الحلقة عند N=0.`,`4·3·2·1 = 24, N ends at 0.`,`Bank 2020-21 trace`);
M(223,'algo',R+`What is printed for N = 0?`,[`0 -1`,`-1 0`,`1 0`,`0 0`],0,`الحلقة تنفذ مرة: Result = 1·0 = 0 ثم N = -1، فيطبع 0 -1.`,`Result = 0, N = -1: prints 0 -1.`,`Bank 2020-21 trace`);
const X=`x = 0; repeat until n < 1: x = x + n; Print n, x; n = n - 1; end loop; Print n, x. `;
M(224,'algo',X+`For n = 3, what is the last line printed?`,[`0 6`,`1 6`,`0 5`,`3 3`],0,`الأسطر: 3 3 ثم 2 5 ثم 1 6، وبعد الحلقة n=0 وx=6 فيطبع 0 6.`,`Lines: 3 3 / 2 5 / 1 6 / then 0 6.`,`Final 2021-22 trace`);
const Y=`x = 5; loop: if x > n then x = x - 2; Print n, x; n = n - 1; until n < 1; Print n, x. `;
M(225,'algo',Y+`For n = 3, which sequence of lines is printed?`,[`3 3 / 2 1 / 1 1 / 0 1`,`3 5 / 2 3 / 1 1 / 0 1`,`3 3 / 2 3 / 1 1 / 0 0`,`3 1 / 2 1 / 1 1 / 0 1`],0,`x=5>3 فتصبح 3 (3 3)؛ 3>2 فتصبح 1 (2 1)؛ 1>1 خطأ (1 1)؛ ثم 0 1.`,`3 3, 2 1, 1 1, then 0 1.`,`Final 2021-22 trace`);
M(226,'algo',Y+`For n = 0, what is the last line printed?`,[`-1 3`,`0 3`,`-1 5`,`0 5`],0,`x=5>0 فتصبح 3 ويطبع 0 3، ثم n=-1 وتنتهي الحلقة فيطبع -1 3.`,`Prints 0 3, then n = -1, final line -1 3.`,`Final 2021-22 trace`);
T(229,'algo',`In: if (grade>=90) A; if (grade>=80) B; if (grade>=70) C; if (grade>=60) D; else F — the letter D is printed only when the grade is between 60 and 70.`,false,`خطأ: لا يوجد else if، فالدرجة 95 مثلاً تطبع A وB وC وD معاً.`,`False: with no else-if, a grade of 95 prints A, B, C and D.`,`Missing else if`);
M(230,'numsys',`101111 - 010101 (binary) = ?`,[`011010`,`011000`,`010110`,`100010`],0,`47 - 21 = 26 = 011010.`,`47 - 21 = 26 = 011010.`,`Final 2021-22`);
M(231,'numsys',`101101 - 010101 (binary) = ?`,[`011000`,`011010`,`010100`,`100100`],0,`45 - 21 = 24 = 011000 (خيارات النسخة الأصلية فيها خطأ مطبعي).`,`45 - 21 = 24 = 011000.`,`Final 2022-23`);
M(232,'numsys',`01001 × 01011 (binary) = ?`,[`001100011`,`001100001`,`001110011`,`001010011`],0,`9 × 11 = 99 = 1100011.`,`9 × 11 = 99 = 1100011.`,`Midterm 2023`);
M(233,'numsys',`(10.10)₂ × (01.01)₂ = ?`,[`011.0010`,`010.0101`,`101.0010`,`011.1010`],0,`2.5 × 1.25 = 3.125 = 11.001.`,`2.5 × 1.25 = 3.125 = 11.001.`,`Bank 2020-21`);
M(234,'numsys',`(0.101)₂ × (0.01)₂ = ?`,[`0.00101`,`0.0101`,`0.01101`,`0.101`],0,`الضرب في 0.01 يزيح الفاصلة خانتين: 0.625 × 0.25 = 0.15625 = 0.00101.`,`0.625 × 0.25 = 0.15625 = 0.00101.`,`Sheet 2`);
M(235,'numsys',`(1E.53)₁₆ = (?)₈`,[`36.246`,`36.532`,`74.246`,`35.246`],0,`1E.53 = 0001 1110 . 0101 0011، ثم نجمع كل 3 بت: 011 110 . 010 100 110 = 36.246.`,`Hex → binary → groups of 3 bits: 36.246.`,`Bank 2020-21`);
T(236,'hardware',`Windows ReadyBoost can allocate available space on removable flash memory devices as additional cache.`,true,`صحيح: يستخدم مساحة من الفلاشة كذاكرة كاش إضافية.`,`True.`,`ReadyBoost`);
T(237,'hardware',`Flash memory is a nonvolatile memory that can be erased electronically and rewritten.`,true,`صحيح: ذاكرة غير متطايرة يمكن مسحها وإعادة الكتابة عليها إلكترونياً.`,`True.`,`Flash memory`);
M(238,'hardware',`Which component generates regular electronic pulses, or ticks, that set the operating pace of the system unit components?`,[`System Clock`,`Control Unit`,`Register`,`Bus`],0,`الـ System Clock تولد نبضات منتظمة تضبط وتيرة عمل المكونات.`,`The system clock sets the pace.`,`ticks / pace`);
M(239,'hardware',`Using multiple processors simultaneously to execute a program faster is called ______.`,[`Parallel processing`,`Pipelining`,`Multitasking`,`Caching`],0,`المعالجة المتوازية تستخدم عدة معالجات في وقت واحد.`,`Parallel processing.`,`multiple processors`);
M(240,'hardware',`What is the correct order of the instruction (machine) cycle?`,[`Fetch → Decode → Execute → Store`,`Store → Execute → Decode → Fetch`,`Decode → Fetch → Execute → Store`,`Fetch → Execute → Decode → Store`],0,`الترتيب الصحيح: Fetch ثم Decode ثم Execute ثم Store.`,`Fetch, Decode, Execute, Store.`,`Midterm 2023`);
T(241,'keywords',`Computers recognize three discrete states: on, off, and intermediate.`,false,`خطأ: الحاسوب يميز حالتين فقط: ON وOFF.`,`False: only ON and OFF.`,`Midterm 2023 trap`);
T(242,'keywords',`ASCII stands for American Standard Code for Internet Interchange.`,false,`خطأ: الصحيح Information Interchange وليس Internet.`,`False: it is Information Interchange.`,`ASCII trap`);
M(243,'hardware',`Which component interprets and carries out the basic instructions that operate a computer?`,[`Processor`,`Storage device`,`Registers`,`Control unit`],0,`المعالج (Processor) يفسر وينفذ التعليمات الأساسية.`,`The processor.`,`Match A–B`);
M(244,'hardware',`Which component records (writes) and/or retrieves (reads) items to and from storage media?`,[`Storage device`,`Processor`,`Control unit`,`Registers`],0,`وحدة التخزين تكتب وتقرأ من وسائط التخزين.`,`The storage device.`,`Match A–B`);
M(245,'keywords',`An online community that encourages members to share interests, photos and videos is called ______.`,[`An online social network`,`Application software`,`A storage device`,`A processor`],0,`الشبكة الاجتماعية الإلكترونية.`,`An online social network.`,`Match A–B`);
M(246,'keywords',`Programs designed to make users more productive and/or assist them with personal tasks are called ______.`,[`Application software`,`System software`,`Firmware`,`A processor`],0,`برمجيات التطبيقات (Application software).`,`Application software.`,`Match A–B`);
M(247,'hardware',`Which are high-speed storage locations inside the processor that temporarily hold data and instructions?`,[`Registers`,`Cache`,`RAM`,`Control unit`],0,`المسجلات (Registers) داخل المعالج.`,`Registers.`,`Match A–B`);
M(248,'hardware',`Which component of the processor directs and coordinates most of the operations in the computer?`,[`Control unit`,`ALU`,`Registers`,`Bus`],0,`وحدة التحكم (Control unit) توجه وتنسق العمليات.`,`The control unit.`,`Match A–B`);
})();

const QUESTIONS = RAW_QUESTIONS.map(r => ({
  id: r[0], cat: r[1], type: r[2], q: r[3], opts: r[4], ans: r[5],
  expAr: r[6], expEn: r[7], clue: r[8]
}));

// === FLASHCARDS (96 Cards) ===
const FLASHCARDS = [
  // 24 Core Definitions
  {id:'f1',cat:'def',term:`Computer`,defAr:`جهاز إلكتروني يعمل تحت تحكم تعليمات مخزنة في ذاكرته؛ يستقبل البيانات ويعالجها إلى معلومات وينتج ويخزن النتائج.`,defEn:`Electronic device operating under control of instructions stored in its own memory; accepts data, processes it into information, produces and stores results.`,clue:`electronic device / stored instructions`},
  {id:'f2',cat:'def',term:`Data vs. Information`,defAr:`البيانات: حقائق وأرقام ورموز خام. المعلومات: بيانات منظمة وذات معنى ومفيدة.`,defEn:`Data: raw facts, figures, and symbols. Information: data that is organized, meaningful, and useful.`,clue:`raw facts / organized, meaningful`},
  {id:'f3',cat:'def',term:`Hardware & Software`,defAr:`العتاد: المكونات المادية للحاسوب والملحقات. البرمجيات: سلسلة تعليمات تخبر الحاسوب ماذا يفعل.`,defEn:`Hardware: physical components (peripherals, CPU, disk drives). Software (Program): series of instructions telling computer what to do.`,clue:`physical components / instructions`},
  {id:'f4',cat:'def',term:`Programmer vs. User`,defAr:`المبرمج: يحل المشكلات بكتابة واختبار البرامج. المستخدم: أي شخص يستخدم البرنامج.`,defEn:`Programmer: solves problems by writing/testing programs. User: any person who uses a program.`,clue:`writing programs / uses a program`},
  {id:'f5',cat:'def',term:`System Unit (Chassis)`,defAr:`الصندوق الذي يحتوي المكونات الإلكترونية للحاسوب المستخدمة في معالجة البيانات.`,defEn:`Case that contains electronic components of the computer used to process data (sometimes called the chassis).`,clue:`case / electronic components / chassis`},
  {id:'f6',cat:'def',term:`Chip, DIP & PGA`,defAr:`الشريحة: مادة شبه موصلة محفور عليها دوائر متكاملة. DIP للذاكرة و PGA للمعالج.`,defEn:`Chip: small semi-conducting material with integrated circuits etched. DIP holds memory chips; PGA holds processor chips.`,clue:`DIP=memory / PGA=processor`},
  {id:'f7',cat:'def',term:`CPU (Processor)`,defAr:`"عقل" الحاسوب؛ يفسر وينفذ التعليمات الأساسية؛ يحتوي مسجلات ويتكون من CU و ALU.`,defEn:`"Brain" of computer; interprets and carries out basic instructions; contains registers; consists of CU and ALU.`,clue:`brain / CU + ALU / registers`},
  {id:'f8',cat:'def',term:`CU vs. ALU`,defAr:`CU (وحدة التحكم): توجه وتنسق العمليات. ALU (الحساب والمنطق): تنفذ العمليات الحسابية والمقارنات والمنطقية.`,defEn:`CU directs and coordinates operations. ALU performs arithmetic, comparison, and logical operations.`,clue:`coordinates / arithmetic & logical`},
  {id:'f9',cat:'def',term:`Machine Cycle & Pipelining`,defAr:`دورة الآلة: 4 عمليات (جلب، فك تشفير، تنفيذ، تخزين). Pipelining: جلب التعليمة الثانية قبل إنهاء الأولى.`,defEn:`Machine cycle: Fetch, Decode, Execute, Store. Pipelining: CPU begins fetching second instruction before completing first.`,clue:`four operations / fetch before complete`},
  {id:'f10',cat:'def',term:`Memory & Address`,defAr:`رقائق على اللوحة الأم لتخزين البيانات؛ كل بايت في موقع فريد يُسمى عنواناً.`,defEn:`Chips on motherboard storing data. Each byte stored in unique location called an address.`,clue:`unique location called an address`},
  {id:'f11',cat:'def',term:`Volatile vs. Nonvolatile`,defAr:`المتطايرة: تُفقد عند إطفاء الكهرباء (RAM). غير المتطايرة: تبقى محفوظة (ROM, MRAM, Flash).`,defEn:`Volatile: lost when power is turned off (most RAM). Nonvolatile: NOT lost when power is turned off (ROM, MRAM).`,clue:`lost when power off / NOT lost`},
  {id:'f12',cat:'def',term:`Access Time`,defAr:`الزمن الذي يستغرقه المعالج لقراءة البيانات من الذاكرة، ويُقاس بالنانوثانية (ns).`,defEn:`Amount of time it takes processor to read data from memory, measured in nanoseconds (ns).`,clue:`time to read / nanoseconds (ns)`},
  {id:'f13',cat:'def',term:`Adapter Card & Expansion Slot`,defAr:`بطاقة التوسعة تحسن وحدة النظام أو تصل الملحقات؛ وفتحة التوسعة مقبس على اللوحة الأم يحملها.`,defEn:`Adapter Card enhances system unit or connects peripherals. Expansion Slot is socket on motherboard holding a card.`,clue:`enhances system unit / socket`},
  {id:'f14',cat:'def',term:`Plug and Play vs. Hot Plugging`,defAr:`Plug and Play: تهيئة تلقائية عند التركيب. Hot Plugging: تركيب وإزالة البطاقات أثناء تشغيل الجهاز.`,defEn:`Plug and Play: auto-configures devices on install. Hot Plugging: insert/remove cards while computer is running.`,clue:`auto configures / while running`},
  {id:'f15',cat:'def',term:`PC Card vs. Flash Memory Card`,defAr:`PC Card تضيف ذاكرة/صوت/مودم للحاسوب المحمول؛ Flash Memory Card تنقل البيانات من الأجهزة المحمولة للمكتبي.`,defEn:`PC card adds memory/sound/modem to notebooks. Flash memory card transfers data from mobile devices to desktops.`,clue:`notebook / transfer from mobile`},
  {id:'f16',cat:'def',term:`Port vs. Connector`,defAr:`المنفذ (Port) يربط الجهاز الخارجي بوحدة النظام؛ الموصل (Connector) يصل الكابل بالملحق.`,defEn:`Port connects external devices to system unit. Connector joins cable to peripheral.`,clue:`external devices / cable to peripheral`},
  {id:'f17',cat:'def',term:`Bus, System Bus & Expansion Bus`,defAr:`الناقل قناة تواصل داخلية؛ System Bus يربط CPU و RAM؛ Expansion Bus للملحقات.`,defEn:`Bus: communication channel. System bus connects CPU and RAM. Expansion bus connects peripherals.`,clue:`channel / CPU & RAM / peripherals`},
  {id:'f18',cat:'def',term:`Bus Width & Word Size`,defAr:`عرض الناقل: عدد البتات المنقولة مرة واحدة. حجم الكلمة: البتات التي يفسرها وينفذها المعالج في وقت واحد.`,defEn:`Bus width: bits transmitted at one time. Word size: bits processor can interpret and execute at a given time.`,clue:`bits transmitted / interpret & execute`},
  {id:'f19',cat:'def',term:`Bay (Drive Bay)`,defAr:`مساحة مفتوحة داخل وحدة النظام لتركيب معدات إضافية ومحركات الأقراص.`,defEn:`Open area inside system unit to install additional equipment; typically holds disk drives.`,clue:`open area / hold disk drives`},
  {id:'f20',cat:'def',term:`Bit & Byte`,defAr:`البت رقم ثنائي (0 أو 1). البايت = 8 بتات ويمثل 256 حرفاً ورمزاً.`,defEn:`Bit: binary digit (0=OFF, 1=ON). Byte: 8 bits providing combinations for 256 characters.`,clue:`binary digit / 8 bits / 256 chars`},
  {id:'f21',cat:'def',term:`ASCII, EBCDIC & Unicode`,defAr:`ثلاثة أنظمة ترميز شهيرة؛ و Unicode يمثل جميع لغات العالم.`,defEn:`Three popular coding systems: ASCII, EBCDIC, and Unicode (capable of representing all world languages).`,clue:`coding / all languages (Unicode)`},
  {id:'f22',cat:'def',term:`GUI, Utility & Suite`,defAr:`GUI واجهة أيقونات ورسومات؛ Utility للصيانة؛ Suite حزمة تطبيقات مجمعة.`,defEn:`GUI: interact via icons. Utility Programs: maintenance tasks. Suite: bundled software applications.`,clue:`icons / maintenance / bundled`},
  {id:'f23',cat:'def',term:`Source Code & Open Source`,defAr:`الكود المصدري قابل للتعديل؛ مفتوح المصدر يمنح حق التعديل دون قيود ترخيص (مثل لينكس).`,defEn:`Source code is editable (.exe/.app are machine code). Open Source grants right to modify (led to Linux).`,clue:`editable / right to modify`},
  {id:'f24',cat:'def',term:`Divide-and-Conquer & Structured`,defAr:`تقسيم المشكلة الكبيرة لوحدات أصغر؛ والبرمجة المهيكلة تعتمد التتابع والقرار والتكرار وتمنع Goto.`,defEn:`Break large problem into modules. Structured programming uses sequence, decision, loop; forbids Goto.`,clue:`modules / forbids unconditional branch`},

  // 19 Acronyms
  {id:'a1',cat:'acr',term:`CPU`,defAr:`وحدة المعالجة المركزية`,defEn:`Central Processing Unit`,clue:`Processor / Brain`},
  {id:'a2',cat:'acr',term:`CU`,defAr:`وحدة التحكم داخل المعالج`,defEn:`Control Unit`,clue:`Directs & coordinates`},
  {id:'a3',cat:'acr',term:`ALU`,defAr:`وحدة الحساب والمنطق`,defEn:`Arithmetic Logic Unit`,clue:`Arithmetic & Logic`},
  {id:'a4',cat:'acr',term:`RAM`,defAr:`ذاكرة الوصول العشوائي (متطايرة)`,defEn:`Random Access Memory`,clue:`Volatile memory`},
  {id:'a5',cat:'acr',term:`ROM`,defAr:`ذاكرة القراءة فقط (غير متطايرة)`,defEn:`Read-Only Memory`,clue:`Nonvolatile memory`},
  {id:'a6',cat:'acr',term:`MRAM`,defAr:`الذاكرة العشوائية المغناطيسية المقاومة`,defEn:`Magnetoresistive RAM`,clue:`Nonvolatile RAM`},
  {id:'a7',cat:'acr',term:`DIP`,defAr:`حزمة مزدوجة الصفوف (لشرائح الذاكرة)`,defEn:`Dual Inline Package`,clue:`Memory chips`},
  {id:'a8',cat:'acr',term:`PGA`,defAr:`مصفوفة شبكة الدبابيس (لشرائح المعالج)`,defEn:`Pin Grid Array`,clue:`Processor chips`},
  {id:'a9',cat:'acr',term:`USB`,defAr:`الناقل التسلسلي العالمي (حتى 127 جهازاً)`,defEn:`Universal Serial Bus`,clue:`127 peripherals`},
  {id:'a10',cat:'acr',term:`MIDI`,defAr:`الواجهة الرقمية للآلات الموسيقية`,defEn:`Musical Instrument Digital Interface`,clue:`Musical instruments`},
  {id:'a11',cat:'acr',term:`SCSI`,defAr:`واجهة نظام الحاسوب الصغير`,defEn:`Small Computer System Interface`,clue:`Special-purpose port`},
  {id:'a12',cat:'acr',term:`IrDA`,defAr:`جمعية البيانات بالأشعة تحت الحمراء`,defEn:`Infrared Data Association`,clue:`Wireless infrared`},
  {id:'a13',cat:'acr',term:`ASCII`,defAr:`المعيار الأمريكي القياسي لتبادل المعلومات`,defEn:`American Standard Code for Information Interchange`,clue:`Coding system`},
  {id:'a14',cat:'acr',term:`EBCDIC`,defAr:`شيفرة التبادل العشري المرمز ثنائياً الموسعة`,defEn:`Extended Binary Coded Decimal Interchange Code`,clue:`Mainframe coding`},
  {id:'a15',cat:'acr',term:`GUI`,defAr:`واجهة المستخدم الرسومية`,defEn:`Graphical User Interface`,clue:`Icons & graphics`},
  {id:'a16',cat:'acr',term:`OS`,defAr:`نظام التشغيل`,defEn:`Operating System`,clue:`Coordinates hardware`},
  {id:'a17',cat:'acr',term:`NAS`,defAr:`التخزين المرفق بالشبكة`,defEn:`Network Attached Storage`,clue:`WD Red drives`},
  {id:'a18',cat:'acr',term:`NVR / DVR`,defAr:`مسجل فيديو شبكي / مسجل فيديو رقمي`,defEn:`Network Video Recorder / Digital Video Recorder`,clue:`WD Purple surveillance`},
  {id:'a19',cat:'acr',term:`I/O`,defAr:`الإدخال والإخراج`,defEn:`Input / Output`,clue:`Adapter card / Parallelogram`},

  // 7 WD Drive Colors
  {id:'w1',cat:'wd',term:`WD Blue`,defAr:`الاستخدام اليومي والحوسبة المكتبية العادية والموثوقة.`,defEn:`Everyday general computing and standard desktop storage.`,clue:`Everyday desktop`},
  {id:'w2',cat:'wd',term:`WD Green`,defAr:`صديق للبيئة، هادئ، حرارة منخفضة، واستهلاك طاقة أقل.`,defEn:`Eco-friendly, cool, quiet operation with lower power draw.`,clue:`Eco / Quiet / Low power`},
  {id:'w3',cat:'wd',term:`WD Black`,defAr:`أعلى أداء للألعاب، تحرير الفيديو، ومحطات العمل القوية.`,defEn:`Maximum performance for gaming, video editing, and power users.`,clue:`Max performance / Gaming`},
  {id:'w4',cat:'wd',term:`WD Red`,defAr:`مصمم لأنظمة التخزين الشبكية NAS العاملة 24/7 في المنازل والمكاتب الصغيرة.`,defEn:`Built for 24/7 home and small-office NAS systems.`,clue:`Standard NAS 24/7`},
  {id:'w5',cat:'wd',term:`WD Red Pro`,defAr:`لأنظمة NAS للشركات المتوسطة والكبيرة بأحمال أعلى وحماية من الاهتزاز.`,defEn:`Enterprise/medium-to-large NAS with high workload and vibration protection.`,clue:`Enterprise NAS`},
  {id:'w6',cat:'wd',term:`WD Purple`,defAr:`مصمم لأنظمة كاميرات المراقبة الأمنية عالية الدقة DVR/NVR على مدار الساعة.`,defEn:`Optimized for 24/7 HD surveillance security camera systems.`,clue:`Surveillance DVR/NVR`},
  {id:'w7',cat:'wd',term:`WD Gold`,defAr:`لمراكز البيانات المؤسسية التي تتطلب أعلى اعتمادية وتحمل للأحمال الثقيلة.`,defEn:`Enterprise data centers requiring maximum reliability and heavy workloads.`,clue:`Data Centers`},

  // 14 Adapter Cards
  {id:'c1',cat:'adapter',term:`1. Accelerator Card`,defAr:`يزيد سرعة المعالج.`,defEn:`Increases processor speed.`,clue:`CPU speed`},
  {id:'c2',cat:'adapter',term:`2. Disk Controller Card`,defAr:`يربط محركات الأقراص.`,defEn:`Connects disk drives.`,clue:`Disk drives`},
  {id:'c3',cat:'adapter',term:`3. Game Card`,defAr:`يربط عصا التحكم (Joystick).`,defEn:`Connects a joystick.`,clue:`Joystick`},
  {id:'c4',cat:'adapter',term:`4. I/O Card`,defAr:`يربط أجهزة الإدخال والإخراج (طابعة/ماوس — تم الاستغناء عنه).`,defEn:`Connects input/output devices (printer/mouse; phased out).`,clue:`Phased out I/O`},
  {id:'c5',cat:'adapter',term:`5. Interface Card`,defAr:`يربط ملحقات أخرى (ماوس، CD، DVD، ماسح ضوئي).`,defEn:`Connects other peripherals (mouse, CD, DVD, scanner).`,clue:`Scanner / CD / DVD`},
  {id:'c6',cat:'adapter',term:`6. MIDI Card`,defAr:`يربط الآلات الموسيقية.`,defEn:`Connects musical instruments.`,clue:`Musical instruments`},
  {id:'c7',cat:'adapter',term:`7. Modem Card`,defAr:`يصل الحواسيب عبر الهاتف أو كابل التلفاز.`,defEn:`Connects computers via telephone or cable TV lines.`,clue:`Phone / Cable TV`},
  {id:'c8',cat:'adapter',term:`8. Network Card`,defAr:`يربط الحاسوب بحواسيب وملحقات أخرى في الشبكة.`,defEn:`Connects other computers and peripherals.`,clue:`Network`},
  {id:'c9',cat:'adapter',term:`9. PC-to-TV Converter`,defAr:`يربط جهاز التلفاز.`,defEn:`Connects a television.`,clue:`Output to TV`},
  {id:'c10',cat:'adapter',term:`10. Sound Card`,defAr:`يربط السماعات أو الميكروفون.`,defEn:`Connects speakers or a microphone.`,clue:`Audio`},
  {id:'c11',cat:'adapter',term:`11. TV Tuner Card`,defAr:`يتيح مشاهدة قنوات التلفاز على شاشة الحاسوب.`,defEn:`Allows viewing TV channels on the monitor.`,clue:`TV on monitor`},
  {id:'c12',cat:'adapter',term:`12. USB Card`,defAr:`يربط أجهزة USB 2.0.`,defEn:`Connects USB 2.0 devices.`,clue:`USB 2.0`},
  {id:'c13',cat:'adapter',term:`13. Video Card`,defAr:`يربط شاشة العرض (Monitor).`,defEn:`Connects a monitor.`,clue:`Monitor`},
  {id:'c14',cat:'adapter',term:`14. Video Capture Card`,defAr:`يربط كاميرا الفيديو (Camcorder).`,defEn:`Connects a video camera (camcorder).`,clue:`Camcorder`},

  // 9 Flowchart Symbols
  {id:'fl1',cat:'flow',term:`Oval / Terminal`,defAr:`بداية أو نهاية المخطط (Start / Stop).`,defEn:`Marks the Start or End (Stop) of a flowchart.`,clue:`Start / Stop`},
  {id:'fl2',cat:'flow',term:`Parallelogram`,defAr:`عمليات الإدخال والإخراج (Read / Print / Input / Output).`,defEn:`Represents Input or Output operations.`,clue:`Input / Output`},
  {id:'fl3',cat:'flow',term:`Rectangle`,defAr:`المعالجة والحساب وتعيين القيم (Process / Assignment).`,defEn:`Represents processing, calculation, or variable assignment.`,clue:`Process / Math`},
  {id:'fl4',cat:'flow',term:`Diamond`,defAr:`القرار والشرط (نعم/لا أو صحيح/خطأ).`,defEn:`Represents a Decision / Condition with branching paths.`,clue:`Condition / Branch`},
  {id:'fl5',cat:'flow',term:`Flowline (Arrow)`,defAr:`توضح اتجاه تدفق الخطوات وتسلسلها.`,defEn:`Shows the direction of logic flow between symbols.`,clue:`Direction`},
  {id:'fl6',cat:'flow',term:`Small Circle (On-Page Connector)`,defAr:`نقطة وصل داخل نفس الصفحة لتجنب تقاطع الخطوط.`,defEn:`Connects separate flow sections within the same page.`,clue:`Same-page link`},
  {id:'fl7',cat:'flow',term:`Pentagon (Off-Page Connector)`,defAr:`نقطة وصل للانتقال إلى صفحة أخرى في المخطط.`,defEn:`Connects the flowchart across different pages.`,clue:`Cross-page link`},
  {id:'fl8',cat:'flow',term:`Predefined Process (Double-barred Rectangle)`,defAr:`استدعاء دالة أو إجراء فرعي معرف مسبقاً.`,defEn:`Represents a subroutine or predefined module call.`,clue:`Subroutine / Function`},
  {id:'fl9',cat:'flow',term:`Hexagon (Preparation / Loop Init)`,defAr:`تهيئة عداد الحلقة أو إعداد متغيرات قبل الدخول في التكرار.`,defEn:`Preparation step, often used for loop initialization.`,clue:`Loop setup`},

  // 5 OS Termination States
  {id:'os1',cat:'os',term:`Shut Down`,defAr:`إغلاق كل البرامج ونظام التشغيل وفصل الطاقة بالكامل.`,defEn:`Closes all programs and OS, powering off the computer completely.`,clue:`Full power off`},
  {id:'os2',cat:'os',term:`Restart (Reboot)`,defAr:`إغلاق النظام وإعادة تشغيله فوراً لتطبيق التحديثات أو حل الأعطال.`,defEn:`Shuts down and immediately starts up again.`,clue:`Reboot`},
  {id:'os3',cat:'os',term:`Sleep (Standby)`,defAr:`حفظ الجلسة في الذاكرة RAM بوضع طاقة منخفض للاستيقاظ الفوري.`,defEn:`Keeps session in RAM in low-power state for instant resume.`,clue:`RAM + Low power`},
  {id:'os4',cat:'os',term:`Hibernate`,defAr:`نقل محتوى RAM إلى القرص الصلب وإطفاء الكهرباء كلياً دون ضياع البرامج المفتوحة.`,defEn:`Saves RAM contents to hard disk and turns power completely off.`,clue:`Disk + Zero power`},
  {id:'os5',cat:'os',term:`Log Off / Sign Out`,defAr:`إغلاق حساب وبرامج المستخدم الحالي مع بقاء الحاسوب يعمل لمستخدم آخر.`,defEn:`Closes user session and programs while keeping computer running.`,clue:`Switch session`},

  // 10 Number Systems & Binary Arithmetic
  {id:'ns1',cat:'numsys',term:`Number System Bases`,defAr:`الثنائي = 2 (0,1)، الثماني = 8 (0..7)، العشري = 10 (0..9)، السادس عشر = 16 (0..9, A..F).`,defEn:`Binary=2, Octal=8, Decimal=10, Hexadecimal=16.`,clue:`Bases 2, 8, 10, 16`},
  {id:'ns2',cat:'numsys',term:`Hex Digits A–F`,defAr:`A=10, B=11, C=12, D=13, E=14, F=15.`,defEn:`A=10, B=11, C=12, D=13, E=14, F=15.`,clue:`10 to 15`},
  {id:'ns3',cat:'numsys',term:`Decimal Int -> Binary`,defAr:`القسمة المتكررة على 2 وأخذ الباقي من الأسفل للأعلى.`,defEn:`Repeatedly divide integer by 2 and read remainders bottom-to-top.`,clue:`Divide by 2`},
  {id:'ns4',cat:'numsys',term:`Decimal Fraction -> Binary`,defAr:`الضرب المتكرر للجزء الكسري في 2 وأخذ الجزء الصحيح من الأعلى للأسفل.`,defEn:`Repeatedly multiply fractional part by 2 and take integer parts top-to-bottom.`,clue:`Multiply by 2`},
  {id:'ns5',cat:'numsys',term:`Binary <-> Octal Rule`,defAr:`كل رقم ثماني يقابله 3 بتات ثنائية (نبدأ التجميع من الفاصلة العشرية).`,defEn:`Each octal digit corresponds to 3 binary bits grouped from the radix point.`,clue:`3-bit groups`},
  {id:'ns6',cat:'numsys',term:`Binary <-> Hex Rule`,defAr:`كل رقم سادس عشر يقابله 4 بتات ثنائية (نبدأ التجميع من الفاصلة العشرية).`,defEn:`Each hexadecimal digit corresponds to 4 binary bits grouped from the radix point.`,clue:`4-bit groups`},
  {id:'ns7',cat:'numsys',term:`1's Complement`,defAr:`عكس كل بت: 0 يصبح 1 و 1 يصبح 0.`,defEn:`Invert every bit: 0 -> 1 and 1 -> 0.`,clue:`Bitwise flip`},
  {id:'ns8',cat:'numsys',term:`2's Complement`,defAr:`أخذ المكمل الأول (عكس البتات) ثم إضافة 1.`,defEn:`Take 1's complement (invert bits) then add 1.`,clue:`Flip + 1`},
  {id:'ns9',cat:'numsys',term:`Binary Addition Rules`,defAr:`0+0=0, 0+1=1, 1+0=1, 1+1=0 (carry 1), 1+1+1=1 (carry 1).`,defEn:`0+0=0, 0+1=1, 1+1=10₂ (0 carry 1), 1+1+1=11₂ (1 carry 1).`,clue:`1+1 = 10₂`},
  {id:'ns10',cat:'numsys',term:`Binary Subtraction via 2's Comp`,defAr:`لإيجاد A - B نحسب A + (المكمل الثاني لـ B) ونهمل الحمل الزائد عند اليسار.`,defEn:`Compute A - B as A + (2's complement of B) and discard overflow carry.`,clue:`A + (-B)`},

  // 8 Logic Gates & Boolean Laws
  {id:'lg1',cat:'logic',term:`AND & OR Gates`,defAr:`AND (X = A·B): تعطي 1 فقط إذا كان الكل 1. OR (X = A+B): تعطي 1 إذا كان واحد على الأقل 1.`,defEn:`AND (X=AB): 1 only if both 1. OR (X=A+B): 1 if at least one is 1.`,clue:`0001 / 0111`},
  {id:'lg2',cat:'logic',term:`NOT & Buffer Gates`,defAr:`NOT (X = A'): تعكس المدخل. Buffer (X = A): تعطي نفس المدخل.`,defEn:`NOT (X=A'): flips input. Buffer (X=A): output equals input.`,clue:`Inverter vs Identity`},
  {id:'lg3',cat:'logic',term:`NAND Gate`,defAr:`X = (AB)' — عكس بوابة AND؛ مخرجاتها: 1, 1, 1, 0.`,defEn:`X = (AB)' — inverse of AND; outputs 1, 1, 1, 0.`,clue:`Inverse of AND`},
  {id:'lg4',cat:'logic',term:`NOR Gate`,defAr:`X = (A + B)' — عكس بوابة OR؛ مخرجاتها: 1, 0, 0, 0.`,defEn:`X = (A + B)' — inverse of OR; outputs 1, 0, 0, 0.`,clue:`Inverse of OR`},
  {id:'lg5',cat:'logic',term:`XOR Gate`,defAr:`X = A'B + AB' — تعطي 1 عند اختلاف المدخلات؛ مخرجاتها: 0, 1, 1, 0.`,defEn:`X = A'B + AB' — outputs 1 when inputs differ (0, 1, 1, 0).`,clue:`Different = 1`},
  {id:'lg6',cat:'logic',term:`XNOR Gate`,defAr:`X = (A ⊕ B)' = A'B' + AB — تعطي 1 عند تساوي المدخلات؛ مخرجاتها: 1, 0, 0, 1.`,defEn:`X = (A ⊕ B)' = A'B' + AB — outputs 1 when inputs are equal (1, 0, 0, 1).`,clue:`Equal = 1`},
  {id:'lg7',cat:'logic',term:`DeMorgan's Theorems`,defAr:`(A + B)' = A' · B'  |  (AB)' = A' + B'. نفي الجمع يتحول لضرب، ونفي الضرب يتحول لجمع.`,defEn:`(A + B)' = A' · B' and (AB)' = A' + B'. Break the line, change the sign.`,clue:`Break line, change sign`},
  {id:'lg8',cat:'logic',term:`Boolean Algebraic Laws`,defAr:`التبديل: A+B=B+A | الدمج: A+(B+C)=(A+B)+C | التوزيع: A(B+C)=AB+AC.`,defEn:`Commutative: A+B=B+A | Associative: A+(B+C)=(A+B)+C | Distributive: A(B+C)=AB+AC.`,clue:`3 Fundamental Laws`}
];

const CAT_LABELS = {
  all: { ar:'الكل', en:'All' },
  keywords: { ar:'المصطلحات والتعريفات', en:'Keywords & Definitions' },
  hardware: { ar:'العتاد والذاكرة وألوان WD', en:'Hardware, Memory & WD Colors' },
  ports: { ar:'المنافذ وبطاقات التوسعة', en:'Ports & Adapter Cards' },
  software: { ar:'البرمجيات والنظم و C vs C++', en:'Software, OS & C vs C++' },
  numbers: { ar:'الأرقام الحرجة والاختصارات', en:'Numbers & Acronyms' },
  numsys: { ar:'أنظمة العد والحساب الثنائي', en:'Number Systems & Binary Arithmetic' },
  logic: { ar:'البوابات المنطقية والجبر البولياني', en:'Logic Gates & Boolean Algebra' },
  algo: { ar:'الخوارزميات ومخططات التدفق', en:'Algorithms & Flowcharts' }
};

const I18N = {
  ar: {
    navDash:'الرئيسية', navQuiz:'الاختبارات والامتحان', navMistakes:'بنك الأخطاء',
    navCards:'البطاقات التعليمية', navLab:'مختبر البوابات المنطقية', navSum:'الملخصات الدراسية', navCheat:'الورقة السريعة',
    btnBackupExport:'تصدير نسخة احتياطية', btnBackupImport:'استعادة نسخة',
    examHistoryTitle:'سجل الامتحانات والتقدم', examHistoryDesc:'متابعة آخر النتائج ومتوسط الأداء والمحور الأضعف في كل محاولة.',
    kpiSolved:'الأسئلة المجابة', kpiAccuracy:'نسبة الدقة', kpiHigh:'أعلى درجة امتحان',
    kpiMistakes:'بنك الأخطاء النشط', kpiMistakesHint:'يُحذف السؤال بعد إجابته صحيحاً مرتين متتاليتين', kpiCards:'إتقان البطاقات',
    catBreakdown:'التقدم حسب المحاور الثمانية', quickActions:'إجراءات سريعة للمذاكرة',
    quickDesc:'ملاحظة المنهج: جميع أسئلة الامتحان وخياراتها باللغة الإنجليزية دائماً مطابقةً للامتحانات الرسمية، مع إمكانية تبديل لغة الشرح بين العربية والإنجليزية.',
    btnStartExam50:'بدء محاكاة امتحان', btnStartPractice:'تدريب حر بالشرح الفوري',
    btnGoMistakes:'مراجعة الأخطاء', btnGoLab:'مختبر البوابات',
    cScopeTitle:'توزيع درجات المقرر ونطاق لغة C:',
    cScope1:'التقييم: 50% امتحان نهائي + 20% ميدتيرم + 10% كويزات + 20% عملي.',
    cScope2:'أسئلة لغة C مقتصرة حصرياً على أول 5 شرائح: ما هي C، لماذا نتعلم C، والفرق بين C و C++.',
    lblMode:'الوضع', lblCat:'المحور', lblType:'نوع السؤال', btnNewExam:'بدء امتحان جديد', btnShuffleQ:'ترتيب عشوائي',
    examStatusTitle:'وضع الامتحان النهائي', btnSubmitExam:'تسليم الامتحان',
    mistakesTitle:'بنك الأخطاء الذكي', mistakesDesc:'كل إجابة خاطئة في التدريب أو الامتحان تُضاف هنا تلقائياً، ولا تُحذف إلا بعد الإجابة عليها بشكل صحيح مرتين متتاليتين.',
    lblFcCat:'تصنيف البطاقات', btnReverse:'الوضع العكسي: إظهار المصطلح أولاً', btnShuffleFc:'خلط البطاقات',
    tapToFlip:'اضغط على البطاقة لقلبها ورؤية الإجابة', btnPrev:'السابق', btnReviewAgain:'أعد المراجعة', btnGotIt:'أتقنتها ✓', btnNext:'التالي',
    labTitle:'مختبر البوابات المنطقية التفاعلي (8 بوابات)', labDesc:'اختر البوابة المنطقية وبدّل قيم المدخلات A و B لمشاهدة سريان الإشارة في الدائرة، المعادلة البوليانية، والصف النشط في جدول الحقيقة.',
    labTruthTitle:'جدول الحقيقة (Truth Table)', lblSearchCheat:'بحث فوري في الورقة السريعة (أرقام، وحدات، معاملات، قوانين، أمثلة)'
  },
  en: {
    navDash:'Dashboard', navQuiz:'Quiz & Exam', navMistakes:'Mistakes Bank',
    navCards:'Flashcards', navLab:'Logic Gates Lab', navSum:'Summaries', navCheat:'Cheat-Sheet',
    btnBackupExport:'Export Backup', btnBackupImport:'Restore Backup',
    examHistoryTitle:'Exam History & Progress', examHistoryDesc:'Track recent scores, average performance, and the weakest category in each attempt.',
    kpiSolved:'Questions Solved', kpiAccuracy:'Accuracy Rate', kpiHigh:'Best Exam Score',
    kpiMistakes:'Active Mistakes', kpiMistakesHint:'Removed only after 2 consecutive correct answers', kpiCards:'Flashcards Mastered',
    catBreakdown:'Progress Across 8 Categories', quickActions:'Quick Study Actions',
    quickDesc:'Course Rule: All exam questions and options remain strictly in English to match official exams, while explanations and UI labels toggle between Arabic & English.',
    btnStartExam50:'Start Exam Simulator', btnStartPractice:'Free Practice Mode',
    btnGoMistakes:'Review Mistakes', btnGoLab:'Open Logic Lab',
    cScopeTitle:'Course Grading & C Language Scope:',
    cScope1:'Grading: 50% Final + 20% Midterm + 10% Quizzes + 20% Practical.',
    cScope2:'C language questions are strictly limited to the first 5 slides: What is C, Why Learn C, and C vs C++.',
    lblMode:'Mode', lblCat:'Category', lblType:'Question Type', btnNewExam:'Start New Exam', btnShuffleQ:'Shuffle Questions',
    examStatusTitle:'Final Exam Simulator', btnSubmitExam:'Submit Exam',
    mistakesTitle:'Smart Mistakes Bank', mistakesDesc:'Wrong answers are automatically added here and removed only after answering correctly twice in a row.',
    lblFcCat:'Card Category', btnReverse:'Reverse Mode: Term First', btnShuffleFc:'Shuffle Cards',
    tapToFlip:'Click card to flip and reveal answer', btnPrev:'Previous', btnReviewAgain:'Review Again', btnGotIt:'Got It ✓', btnNext:'Next',
    labTitle:'Interactive Logic Gates Lab (8 Gates)', labDesc:'Select any gate and toggle inputs A & B to trace live wires, Boolean equation, output X, and active truth table row.',
    labTruthTitle:'Truth Table', lblSearchCheat:'Instant Search (Numbers, Units, Operators, Laws, Examples)'
  }
};

// === OPTION ORDER ===
let practiceOrders = {};
let examOrders = {};
let mistakeOrders = {};
let mistakePinned = null; // answered question, kept until Next/Previous
function optionOrder(store, q) {
  const idx = q.opts.map((_, i) => i);
  if (q.type === 'tf') return idx.sort((a, b) => (q.opts[a] === 'True' ? 0 : 1) - (q.opts[b] === 'True' ? 0 : 1));
  const saved = store[q.id];
  if (Array.isArray(saved) && saved.length === idx.length && idx.every(i => saved.includes(i))) return saved;
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return (store[q.id] = idx);
}

// === APP STATE ===
let appState = {
  theme: 'dark',
  expLang: 'ar',
  solvedMap: {},      // qId -> boolean (last correctness)
  totalAttempts: 0,
  totalCorrect: 0,
  highScore: 0,
  examsCompleted: 0,
  mistakes: {},       // qId -> streak (0 or 1; removed at 2)
  fcMastered: {},     // fcId -> true
  fcReview: {},       // fcId -> spaced-review schedule
  examHistory: []     // latest completed exam attempts
};

// Session variables
let currentTab = 'dashboard';
let practiceList = [];
let practiceIdx = 0;
let practiceAnswered = false;
let practiceSelected = -1;

let examQuestions = [];
let examAnswers = {};   // idx -> optIdx
let examIdx = 0;
let examSubmitted = false;
let examTimerSec = 3600;
let examTimerInterval = null;
let examEnd = 0; // fixed deadline (ms)

let mistakeIdx = 0;
let mistakeAnswered = false;
let mistakeSelected = -1;

let fcFiltered = [...FLASHCARDS];
let fcIdx = 0;
let fcReverse = false;
let fcDueMode = false;

let activeGate = 'AND';
let gateInputA = 0;
let gateInputB = 0;

function saveState() {
  try { localStorage.setItem('it101', JSON.stringify(appState)); } catch (e) {}
  if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === 'function') {
    window.notebookAppApi.setAppState(appState).catch(() => {});
  }
}

function showToast(msg) {
  const el = document.getElementById('toast-msg');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => { el.classList.remove('show'); }, 3000);
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', appState.theme);
  const btn = document.getElementById('btn-theme');
  if (btn) {
    if (appState.expLang === 'ar') {
      btn.textContent = appState.theme === 'dark' ? 'المظهر: داكن' : 'المظهر: فاتح';
    } else {
      btn.textContent = appState.theme === 'dark' ? 'Theme: Dark' : 'Theme: Light';
    }
  }
}

function toggleTheme() {
  appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
}

function applyI18n() {
  const lang = appState.expLang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  const btnLang = document.getElementById('btn-lang');
  if (btnLang) btnLang.textContent = lang === 'ar' ? 'لغة الشرح: العربية' : 'Explanation: English';
  const btnRev = document.getElementById('btn-fc-reverse');
  if (btnRev) {
    btnRev.textContent = lang === 'ar'
      ? (fcReverse ? 'الوضع العكسي: إظهار الدليل أولاً' : 'الوضع العكسي: إظهار المصطلح أولاً')
      : (fcReverse ? 'Reverse: Clue/Def First' : 'Normal: Term First');
  }
  const btnReset = document.getElementById('btn-reset');
  if (btnReset && btnReset.dataset.armed !== 'true') {
    btnReset.textContent = lang === 'ar' ? 'إعادة ضبط التقدم' : 'Reset Progress';
  }
  applyTheme();
  renderDashboard();
  renderPracticeOrExam();
  renderMistakesStage();
  renderFlashcard();
  renderGateLab();
  renderSummaries();
  renderCheatSheet(document.getElementById('cheat-search') ? document.getElementById('cheat-search').value : '');
}

function toggleExpLang() {
  appState.expLang = appState.expLang === 'ar' ? 'en' : 'ar';
  applyI18n();
  saveState();
}

function resetProgress(btn) {
  const lang = appState.expLang;
  if (btn.dataset.armed !== 'true') {
    btn.dataset.armed = 'true';
    btn.textContent = lang === 'ar' ? 'اضغط مجدداً للتأكيد' : 'Click again to confirm';
    setTimeout(() => {
      if (btn.dataset.armed === 'true') {
        btn.dataset.armed = 'false';
        btn.textContent = lang === 'ar' ? 'إعادة ضبط التقدم' : 'Reset Progress';
      }
    }, 3500);
    return;
  }
  btn.dataset.armed = 'false';
  btn.textContent = lang === 'ar' ? 'إعادة ضبط التقدم' : 'Reset Progress';
  pauseExamTimer();
  examQuestions = [];
  examAnswers = {};
  examIdx = 0;
  examSubmitted = true;
  examTimerSec = 3600;
  try { localStorage.removeItem('it101-exam'); } catch (e) {}
  document.getElementById('resume')?.remove();
  const resultBanner = document.getElementById('exam-result-banner');
  if (resultBanner) { resultBanner.style.display = 'none'; resultBanner.textContent = ''; }
  const resultCard = document.getElementById('result-card');
  if (resultCard) { resultCard.classList.remove('on'); resultCard.replaceChildren(); }
  const modeSelect = document.getElementById('quiz-mode');
  if (modeSelect) modeSelect.value = 'practice';
  appState.solvedMap = {};
  appState.totalAttempts = 0;
  appState.totalCorrect = 0;
  appState.highScore = 0;
  appState.bestPct = 0;
  appState.examsCompleted = 0;
  appState.mistakes = {};
  mistakePinned = null; mistakeAnswered = false; mistakeSelected = -1;
  appState.fcMastered = {};
  appState.fcReview = {};
  appState.examHistory = [];
  saveState();
  if (modeSelect) onQuizConfigChange();
  fcDueMode = false;
  applyI18n();
  showToast(lang === 'ar' ? 'تمت إعادة ضبط جميع الإحصائيات بنجاح.' : 'All progress has been reset.');
}

function switchTab(tabId) {
  currentTab = tabId;
  if (mistakePinned !== null) { mistakePinned = null; mistakeAnswered = false; mistakeSelected = -1; }
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-tab') === tabId);
  });
  document.querySelectorAll('.tab-panel').forEach(p => {
    p.classList.toggle('active', p.id === 'tab-' + tabId);
  });
  if (tabId === 'dashboard') renderDashboard();
  if (tabId === 'mistakes') renderMistakesStage();
  if (tabId === 'flashcards') renderFlashcard();
  if (tabId === 'lab') renderGateLab();
  if (tabId === 'cheatsheet') renderCheatSheet(document.getElementById('cheat-search')?.value || '');
  if (tabId === 'quiz' && document.getElementById('quiz-mode')?.value === 'exam' && examQuestions.length && !examSubmitted) startExamTimer();
}

function startExamFromDash() {
  switchTab('quiz');
  const modeSel = document.getElementById('quiz-mode');
  if (modeSel) modeSel.value = 'exam';
  onQuizConfigChange();
  initExamSession();
}

// === DASHBOARD ===
function renderDashboard() {
  const solvedCount = Object.values(appState.solvedMap || {}).filter(value => value === true).length;
  const pctSolved = Math.round((solvedCount / QUESTIONS.length) * 100);
  const acc = appState.totalAttempts ? Math.round((appState.totalCorrect / appState.totalAttempts) * 100) : 0;
  const mistakesCount = Object.keys(appState.mistakes).length;
  const fcCount = Object.keys(appState.fcMastered).length;
  const fcPct = Math.round((fcCount / FLASHCARDS.length) * 100);
  renderExamHistory();

  const elSolved = document.getElementById('stat-solved');
  if (elSolved) elSolved.textContent = `${solvedCount} / ${QUESTIONS.length}`;
  const barSolved = document.getElementById('bar-solved');
  if (barSolved) barSolved.style.width = `${pctSolved}%`;

  const elAcc = document.getElementById('stat-acc');
  if (elAcc) elAcc.textContent = `${acc}%`;
  const elAccSub = document.getElementById('stat-acc-sub');
  if (elAccSub) {
    elAccSub.textContent = appState.expLang === 'ar'
      ? `${appState.totalCorrect} إجابة صحيحة من ${appState.totalAttempts} محاولة`
      : `${appState.totalCorrect} correct out of ${appState.totalAttempts} attempts`;
  }

  const elHigh = document.getElementById('stat-high');
  if (elHigh) elHigh.textContent = `${appState.bestPct || 0}%`;
  const elExCnt = document.getElementById('stat-exams-count');
  if (elExCnt) {
    elExCnt.textContent = appState.expLang === 'ar'
      ? `عدد الامتحانات المكتملة: ${appState.examsCompleted}`
      : `Completed exams: ${appState.examsCompleted}`;
  }

  const elMis = document.getElementById('stat-mistakes');
  if (elMis) elMis.textContent = String(mistakesCount);
  const bMis = document.getElementById('badge-mistakes');
  if (bMis) bMis.textContent = String(mistakesCount);

  const elCards = document.getElementById('stat-cards');
  if (elCards) elCards.textContent = `${fcCount} / ${FLASHCARDS.length}`;
  const barCards = document.getElementById('bar-cards');
  if (barCards) barCards.style.width = `${fcPct}%`;
  const bFc = document.getElementById('badge-fc');
  if (bFc) bFc.textContent = `${fcCount}/${FLASHCARDS.length}`;

  const catWrap = document.getElementById('dash-categories');
  if (!catWrap) return;
  const cats = ['keywords','hardware','ports','software','numbers','numsys','logic','algo'];
  catWrap.innerHTML = cats.map(c => {
    const qs = QUESTIONS.filter(q => q.cat === c);
    const done = qs.filter(q => appState.solvedMap[q.id] === true).length;
    const p = Math.round((done / qs.length) * 100);
    const label = appState.expLang === 'ar' ? CAT_LABELS[c].ar : CAT_LABELS[c].en;
    return `
      <div style="display:grid; gap:4px;">
        <div style="display:flex; justify-content:space-between; font-size:0.88rem;">
          <span>${label}</span>
          <span class="mono">${done}/${qs.length} (${p}%)</span>
        </div>
        <div class="progress-track"><div class="progress-fill ${p>=70?'good':''}" style="width:${p}%"></div></div>
      </div>`;
  }).join('');
}

function renderExamHistory() {
  const list = document.getElementById('exam-history-list');
  const avgEl = document.getElementById('exam-history-average');
  if (!list || !avgEl) return;
  const history = Array.isArray(appState.examHistory) ? appState.examHistory.slice(0, 5) : [];
  if (!history.length) {
    avgEl.textContent = appState.expLang === 'ar' ? 'لا توجد نتائج بعد' : 'No results yet';
    list.textContent = appState.expLang === 'ar' ? 'أكمل أول امتحان لتظهر هنا نتائجك وتطور مستواك.' : 'Complete your first exam to see your results and progress here.';
    return;
  }
  const average = Math.round(history.reduce((sum, item) => sum + (Number(item.percent) || 0), 0) / history.length);
  avgEl.textContent = appState.expLang === 'ar' ? `متوسط آخر ${history.length}: ${average}%` : `Last ${history.length} average: ${average}%`;
  list.replaceChildren();
  history.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'exam-history-row';
    const date = document.createElement('span');
    date.className = 'exam-history-date';
    const parsed = new Date(item.date);
    date.textContent = Number.isNaN(parsed.getTime()) ? (appState.expLang === 'ar' ? 'تاريخ غير معروف' : 'Unknown date') : parsed.toLocaleDateString(appState.expLang === 'ar' ? 'ar-EG' : 'en-US');
    const track = document.createElement('div');
    track.className = 'exam-history-track';
    const fill = document.createElement('span');
    const pct = Math.max(0, Math.min(100, Number(item.percent) || 0));
    fill.style.width = `${pct}%`;
    track.appendChild(fill);
    const score = document.createElement('strong');
    score.className = 'exam-history-score';
    score.textContent = `${Number(item.correct) || 0}/${Number(item.total) || 0} • ${pct}%`;
    row.append(date, track, score);
    const categories = item.categories && typeof item.categories === 'object' ? Object.entries(item.categories) : [];
    if (categories.length) {
      const weak = categories.filter(([key, value]) => CAT_LABELS[key] && value && Number(value.total) > 0)
        .sort((a, b) => (Number(a[1].correct) / Number(a[1].total)) - (Number(b[1].correct) / Number(b[1].total)))[0];
      if (weak) {
        const note = document.createElement('small');
        note.style.cssText = 'grid-column:1/-1;color:var(--on-surface-variant)';
        note.textContent = appState.expLang === 'ar'
          ? `يحتاج مراجعة: ${CAT_LABELS[weak[0]].ar} (${weak[1].correct}/${weak[1].total})`
          : `Review next: ${CAT_LABELS[weak[0]].en} (${weak[1].correct}/${weak[1].total})`;
        row.appendChild(note);
      }
    }
    list.appendChild(row);
  });
}

// === QUIZ & EXAM SIMULATOR ===
function buildPracticePool() {
  practiceOrders = {};
  const cat = document.getElementById('quiz-cat')?.value || 'all';
  const tp = document.getElementById('quiz-type')?.value || 'all';
  practiceList = QUESTIONS.filter(q => (cat === 'all' || q.cat === cat) && (tp === 'all' || q.type === tp));
  practiceIdx = 0;
  practiceAnswered = false;
  practiceSelected = -1;
}

function shufflePractice() {
  practiceOrders = {};
  for (let i = practiceList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [practiceList[i], practiceList[j]] = [practiceList[j], practiceList[i]];
  }
  practiceIdx = 0;
  practiceAnswered = false;
  practiceSelected = -1;
  renderPracticeOrExam();
}

function pauseExamTimer() {
  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
}

function startExamTimer() {
  if (examSubmitted || examQuestions.length === 0 || examTimerInterval) return;
  examTimerInterval = setInterval(tickExamTimer, 500);
  tickExamTimer();
}

function tickExamTimer() {
  if (examSubmitted) { pauseExamTimer(); return; }
  examTimerSec = Math.max(0, Math.ceil((examEnd - Date.now()) / 1000));
  updateExamTimerUI();
  if (examTimerSec > 0) return;
  document.getElementById('submit-confirm')?.close();
  document.getElementById('quiz-mode').value = 'exam';
  switchTab('quiz');
  onQuizConfigChange();
  submitExam();
  showToast(appState.expLang === 'ar' ? 'انتهى الوقت وتم تسليم الامتحان.' : 'Time is up. Exam submitted.');
}

function onQuizConfigChange() {
  const mode = document.getElementById('quiz-mode')?.value || 'practice';
  const isExam = mode === 'exam';
  const wrapCat = document.getElementById('wrap-cat');
  const wrapType = document.getElementById('wrap-type');
  const btnStartExam = document.getElementById('btn-start-exam');
  const btnShuf = document.getElementById('btn-shuffle-q');
  const examHud = document.getElementById('exam-hud');

  if (wrapCat) wrapCat.style.display = isExam ? 'none' : 'grid';
  if (wrapType) wrapType.style.display = isExam ? 'none' : 'grid';
  if (btnStartExam) btnStartExam.style.display = isExam ? 'inline-flex' : 'none';
  if (btnShuf) btnShuf.style.display = isExam ? 'none' : 'inline-flex';
  if (examHud) examHud.style.display = isExam ? 'grid' : 'none';

  if (isExam && examQuestions.length === 0) {
    initExamSession();
  } else if (!isExam) {
    buildPracticePool();
    renderPracticeOrExam();
  } else {
    if (!examSubmitted) startExamTimer();
    renderPracticeOrExam();
  }
}

function initExamSession() { openExamSetup(); }
function runExamSession() {
  pauseExamTimer();
  const pool = QUESTIONS.filter(q => window.examCfg.cats.includes(q.cat) && (!window.examCfg.wrong || appState.mistakes[q.id] !== undefined));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  examQuestions = pool.slice(0, window.examCfg.n);
  examOrders = {};
  examAnswers = {};
  examIdx = 0;
  examSubmitted = false;
  examTimerSec = examQuestions.length * 72;
  examEnd = Date.now() + examTimerSec * 1000;
  const resBanner = document.getElementById('exam-result-banner');
  if (resBanner) resBanner.style.display = 'none';
  const subBtn = document.getElementById('btn-submit-exam');
  if (subBtn) subBtn.disabled = false;

  startExamTimer();
  renderPracticeOrExam();
}

function updateExamTimerUI() {
  const el = document.getElementById('exam-timer');
  if (!el) return;
  const m = String(Math.floor(Math.max(0, examTimerSec) / 60)).padStart(2, '0');
  const s = String(Math.max(0, examTimerSec) % 60).padStart(2, '0');
  el.textContent = `${m}:${s}`;
}

function jumpExamQ(idx) {
  examIdx = idx;
  renderPracticeOrExam();
}

function selectExamOption(optIdx) {
  if (examSubmitted) return;
  examAnswers[examIdx] = optIdx;
  renderPracticeOrExam();
}

function submitExam() {
  if (examSubmitted || examQuestions.length === 0) return;
  examSubmitted = true;
  pauseExamTimer();
  const subBtn = document.getElementById('btn-submit-exam');
  if (subBtn) subBtn.disabled = true;

  let score = 0;
  examQuestions.forEach((q, idx) => {
    const chosen = examAnswers[idx];
    const ok = chosen === q.ans;
    appState.totalAttempts++;
    if (ok) {
      score++;
      appState.totalCorrect++;
      appState.solvedMap[q.id] = true;
      if (appState.mistakes[q.id] !== undefined) {
        appState.mistakes[q.id]++;
        if (appState.mistakes[q.id] >= 2) delete appState.mistakes[q.id];
      }
    } else {
      appState.solvedMap[q.id] = false;
      appState.mistakes[q.id] = 0;
    }
  });
  const examPercent = Math.round(score / examQuestions.length * 100);
  const categoryResults = {};
  examQuestions.forEach((q, idx) => {
    const bucket = categoryResults[q.cat] || (categoryResults[q.cat] = { correct: 0, total: 0 });
    bucket.total++;
    if (examAnswers[idx] === q.ans) bucket.correct++;
  });
  appState.examHistory = Array.isArray(appState.examHistory) ? appState.examHistory : [];
  appState.examHistory.unshift({ date: new Date().toISOString(), correct: score, total: examQuestions.length, percent: examPercent, categories: categoryResults });
  appState.examHistory = appState.examHistory.slice(0, 20);
  appState.examsCompleted++;
  appState.bestPct = Math.max(appState.bestPct || 0, examPercent);
  saveState();
  renderDashboard();

  const resBanner = document.getElementById('exam-result-banner');
  if (resBanner) {
    const pct = Math.round((score / examQuestions.length) * 100);
    resBanner.style.display = 'block';
    resBanner.innerHTML = appState.expLang === 'ar'
      ? `<strong>نتيجة الامتحان: ${score} / ${examQuestions.length} (${pct}%)</strong> — يمكنك الآن تصفح جميع الأسئلة لمراجعة الشرح والأخطاء.`
      : `<strong>Exam Score: ${score} / ${examQuestions.length} (${pct}%)</strong> — Navigate through questions below to review explanations.`;
  }
  renderPracticeOrExam();
}

function selectPracticeOption(optIdx) {
  if (practiceAnswered) return;
  const q = practiceList[practiceIdx];
  if (!q) return;
  practiceAnswered = true;
  practiceSelected = optIdx;
  const ok = optIdx === q.ans;
  appState.totalAttempts++;
  if (ok) {
    appState.totalCorrect++;
    appState.solvedMap[q.id] = true;
    if (appState.mistakes[q.id] !== undefined) {
      appState.mistakes[q.id]++;
      if (appState.mistakes[q.id] >= 2) delete appState.mistakes[q.id];
    }
  } else {
    appState.solvedMap[q.id] = false;
    appState.mistakes[q.id] = 0;
  }
  saveState();
  renderDashboard();
  renderPracticeOrExam();
}

function movePractice(delta) {
  practiceOrders = {};
  if (practiceList.length === 0) return;
  practiceIdx = (practiceIdx + delta + practiceList.length) % practiceList.length;
  practiceAnswered = false;
  practiceSelected = -1;
  renderPracticeOrExam();
}

function moveExam(delta) {
  if (examQuestions.length === 0) return;
  examIdx = (examIdx + delta + examQuestions.length) % examQuestions.length;
  renderPracticeOrExam();
}

function flowchartVisualForQuestion(id) {
  const common = `style="width:100%;max-width:680px;height:auto;display:block;margin:14px auto;padding:10px;background:var(--surface-container-low);border:var(--hairline);border-radius:14px"`;
  const box = (x,y,w,h,t,rx=7,fill='#fff') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="#334155" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" font-size="13" font-weight="600" fill="#172033">${t}</text>`;
  const para = (x,y,w,h,t,fill='#f8fafc') =>
    `<polygon points="${x+16},${y} ${x+w},${y} ${x+w-16},${y+h} ${x},${y+h}" fill="${fill}" stroke="#334155" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" font-size="13" font-weight="600" fill="#172033">${t}</text>`;
  const diamond = (x,y,w,h,t) =>
    `<polygon points="${x+w/2},${y} ${x+w},${y+h/2} ${x+w/2},${y+h} ${x},${y+h/2}" fill="#fff" stroke="#334155" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" font-size="13" font-weight="600" fill="#172033">${t}</text>`;
  const line = (d) => `<path d="${d}" fill="none" stroke="#475569" stroke-width="2" marker-end="url(#fcArrow)"/>`;
  const lbl = (x,y,t,color='#0284c7') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${t}</text>`;
  const wrap = (body, height=440) =>
    `<svg viewBox="0 0 680 ${height}" role="img" aria-label="Flowchart diagram" ${common}><defs><marker id="fcArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="#475569"/></marker></defs>${body}</svg>`;

  if (id === 182) return wrap(`${para(240,35,200,56,'Input / Output','#e0f2fe')}`, 126);
  if (id === 183) return wrap(`${diamond(240,20,200,90,'Decision ?')}`, 130);
  if (id === 184) return wrap(`${box(240,35,200,52,'Start / Stop',26,'#e0f2fe')}`, 122);
  if (id === 185) return wrap(`${box(240,35,200,52,'Process / Calc',4,'#f8fafc')}`, 122);

  if (id === 215 || id === 216 || id === 217) {
    return wrap(`
      ${box(260,12,160,40,'Start',20,'#e0f2fe')}
      ${line('M340 52 V76')}
      ${para(245,76,190,40,'Input D')}
      ${line('M340 116 V142')}
      ${diamond(240,142,200,84,'D <= 10 ?')}
      ${lbl(208,176,'Yes','#16a34a')}
      ${line('M240 184 H110 V248')}
      ${box(20,248,180,44,'Fine = 0.4 * D')}
      ${lbl(472,176,'No','#dc2626')}
      ${line('M440 184 H500 V218')}
      ${diamond(400,218,200,84,'D <= 20 ?')}
      ${lbl(366,252,'Yes','#16a34a')}
      ${line('M400 260 H330 V320')}
      ${box(235,320,190,44,'4 + (D - 10) * 0.6')}
      ${lbl(622,252,'No','#dc2626')}
      ${line('M600 260 H648 V342 H628')}
      ${box(450,320,178,44,'10 + (D - 20) * 0.8')}
      ${line('M110 292 V398 H255')}
      ${line('M330 364 V398')}
      ${line('M539 364 V398 H425')}
      ${para(255,398,170,40,'Print Fine','#fef3c7')}
      ${line('M340 438 V460')}
      ${box(270,460,140,38,'End',19,'#dcfce7')}
    `, 510);
  }

  if (id === 218) {
    return wrap(`
      ${box(260,10,160,40,'Start',20,'#e0f2fe')}
      ${line('M340 50 V74')}
      ${para(245,74,190,40,'Input a, b')}
      ${line('M340 114 V138')}
      ${box(260,138,160,38,'m = 0')}
      ${line('M340 176 V202')}
      ${diamond(245,202,190,82,'a >= b ?')}
      ${lbl(214,234,'Yes','#16a34a')}
      ${line('M245 243 H105 V292')}
      ${box(20,292,170,44,'a = a - b ; m = m + 1')}
      ${line('M20 314 H8 V243 H245')}
      ${lbl(472,234,'No','#dc2626')}
      ${line('M435 243 H520 V296')}
      ${para(435,296,170,42,'Print m, a','#fef3c7')}
      ${line('M520 338 V376')}
      ${box(450,376,140,38,'End',19,'#dcfce7')}
    `, 430);
  }

  if (id === 219) {
    return wrap(`
      ${box(260,10,160,38,'Start',19,'#e0f2fe')}
      ${line('M340 48 V70')}
      ${para(255,70,170,38,'Input A')}
      ${line('M340 108 V130')}
      ${diamond(240,130,200,80,'A % 2 == 0 ?')}
      ${lbl(202,162,'Yes','#16a34a')}
      ${line('M240 170 H130 V222')}
      ${diamond(40,222,180,76,'A % 5 == 0 ?')}
      ${lbl(24,254,'Yes','#16a34a')}
      ${line('M40 260 H12 V340 H30')}
      ${para(30,320,160,40,'div by 2 & 5','#fef3c7')}
      ${lbl(238,254,'No','#dc2626')}
      ${line('M220 260 H265 V320')}
      ${para(205,320,120,40,'div by 2','#fef3c7')}
      ${lbl(476,162,'No','#dc2626')}
      ${line('M440 170 H540 V222')}
      ${diamond(450,222,180,76,'A % 5 == 0 ?')}
      ${lbl(434,254,'Yes','#16a34a')}
      ${line('M450 260 H405 V320')}
      ${para(345,320,120,40,'div by 5','#fef3c7')}
      ${lbl(646,254,'No','#dc2626')}
      ${line('M630 260 H662 V340 H640')}
      ${para(490,320,150,40,'neither','#fef3c7')}
      ${line('M110 360 V400 H270')}
      ${line('M265 360 V400')}
      ${line('M405 360 V400')}
      ${line('M565 360 V400 H410')}
      ${box(270,388,140,38,'End',19,'#dcfce7')}
    `, 445);
  }

  if (id === 220) {
    return wrap(`
      ${box(260,10,160,40,'Start',20,'#e0f2fe')}
      ${line('M340 50 V76')}
      ${para(250,76,180,40,'Input age')}
      ${line('M340 116 V142')}
      ${diamond(240,142,200,86,'Is age <= 18 ?')}
      ${lbl(202,176,'Yes','#16a34a')}
      ${line('M240 185 H130 V244')}
      ${para(45,244,170,42,'Eligible','#fef3c7')}
      ${lbl(476,176,'No','#dc2626')}
      ${line('M440 185 H550 V244')}
      ${para(465,244,170,42,'Not eligible','#fef3c7')}
      ${line('M130 286 V336 H270')}
      ${line('M550 286 V336 H410')}
      ${box(270,318,140,38,'End',19,'#dcfce7')}
    `, 380);
  }

  if (id === 221) {
    return wrap(`
      ${box(260,8,160,38,'Start',19,'#e0f2fe')}
      ${line('M340 46 V68')}
      ${para(240,68,200,38,'Input A, B, C')}
      ${line('M340 106 V128')}
      ${box(245,128,190,38,'LARGEST = A')}
      ${line('M340 166 V188')}
      ${diamond(240,188,200,76,'B > LARGEST ?')}
      ${lbl(202,218,'Yes','#16a34a')}
      ${line('M240 226 H125 V276')}
      ${box(40,276,170,40,'LARGEST = B')}
      ${lbl(464,218,'No','#dc2626')}
      ${line('M440 226 H500 V336 H440')}
      ${line('M125 316 V336 H240')}
      ${diamond(240,298,200,76,'C > LARGEST ?')}
      ${lbl(202,328,'Yes','#16a34a')}
      ${line('M240 336 H125 V392')}
      ${box(40,392,170,40,'LARGEST = C')}
      ${lbl(464,328,'No','#dc2626')}
      ${line('M440 336 H500 V468 H435')}
      ${line('M125 432 V468 H245')}
      ${para(245,448,190,40,'Output LARGEST','#fef3c7')}
      ${line('M340 488 V512')}
      ${box(270,512,140,36,'End',18,'#dcfce7')}
    `, 560);
  }

  return '';
}

function renderPracticeOrExam() {
  const mode = document.getElementById('quiz-mode')?.value || 'practice';
  const stage = document.getElementById('quiz-stage');
  if (!stage) return;
  const lang = appState.expLang;

  if (mode === 'exam') {
    const cntEl = document.getElementById('exam-answered-count');
    if (cntEl) {
      const answeredNum = Object.keys(examAnswers).length;
      cntEl.textContent = lang === 'ar' ? `تمت الإجابة: ${answeredNum} / ${examQuestions.length}` : `Answered: ${answeredNum} / ${examQuestions.length}`;
    }
    const navGrid = document.getElementById('exam-nav-grid');
    if (navGrid) {
      navGrid.innerHTML = examQuestions.map((q, i) => {
        let cls = 'nav-dot';
        if (i === examIdx) cls += ' current';
        if (examSubmitted) {
          cls += examAnswers[i] === q.ans ? ' rev-ok' : ' rev-bad';
        } else if (examAnswers[i] !== undefined) {
          cls += ' answered';
        }
        return `<button type="button" class="${cls}" onclick="jumpExamQ(${i})">${i + 1}</button>`;
      }).join('');
    }
    const q = examQuestions[examIdx];
    if (!q) return;
    const chosen = examAnswers[examIdx];
    const letters = ['A','B','C','D'];
    const optsHtml = optionOrder(examOrders, q).map((oi, pos) => { const opt = q.opts[oi];
      let cls = 'opt-btn';
      if (examSubmitted) {
        if (oi === q.ans) cls += ' correct';
        else if (oi === chosen) cls += ' wrong';
      } else if (oi === chosen) {
        cls += ' selected';
      }
      return `<button type="button" class="${cls}" ${examSubmitted ? 'disabled' : ''} onclick="selectExamOption(${oi})"><span class="opt-letter">${letters[pos]}</span><span>${opt}</span></button>`;
    }).join('');

    let expHtml = '';
    if (examSubmitted) {
      const ok = chosen === q.ans;
      const expText = lang === 'ar' ? q.expAr : q.expEn;
      const dirAttr = lang === 'ar' ? 'rtl' : 'ltr';
      expHtml = `
        <div class="exp-box ${ok ? 'is-correct' : 'is-wrong'}" dir="${dirAttr}">
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
            <strong>${ok ? (lang==='ar'?'إجابة صحيحة ✓':'Correct ✓') : (lang==='ar'?'إجابة خاطئة ✗':'Incorrect ✗')}</strong>
            <span class="chip chip-warn">Clue: ${q.clue}</span>
          </div>
          <div>${expText}</div>
        </div>`;
    }

    stage.innerHTML = `
      <div class="q-meta">
        <span class="chip mono">Exam Q ${examIdx + 1} / ${examQuestions.length}</span>
        <span class="chip">${CAT_LABELS[q.cat].en} • ${q.type === 'tf' ? 'True/False' : 'MCQ'}</span>
      </div>
      <div class="q-stem en-block">${q.q}</div>
      ${flowchartVisualForQuestion(q.id)}
      <div class="options-list">${optsHtml}</div>
      ${expHtml}
      <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn" onclick="moveExam(-1)">${lang==='ar'?'السابق':'Previous'}</button>
        <button type="button" class="btn btn-primary" onclick="moveExam(1)">${lang==='ar'?'التالي':'Next'}</button>
      </div>`;
    return;
  }

  // Practice Mode
  if (practiceList.length === 0) {
    stage.innerHTML = `<p style="margin:0;">${lang==='ar'?'لا توجد أسئلة مطابقة للتصفية الحالية.':'No questions match this filter.'}</p>`;
    return;
  }
  const q = practiceList[practiceIdx];
  const letters = ['A','B','C','D'];
  const optsHtml = optionOrder(practiceOrders, q).map((oi, pos) => { const opt = q.opts[oi];
    let cls = 'opt-btn';
    if (practiceAnswered) {
      if (oi === q.ans) cls += ' correct';
      else if (oi === practiceSelected) cls += ' wrong';
    }
    return `<button type="button" class="${cls}" ${practiceAnswered ? 'disabled' : ''} onclick="selectPracticeOption(${oi})"><span class="opt-letter">${letters[pos]}</span><span>${opt}</span></button>`;
  }).join('');

  let expHtml = '';
  if (practiceAnswered) {
    const ok = practiceSelected === q.ans;
    const expText = lang === 'ar' ? q.expAr : q.expEn;
    const dirAttr = lang === 'ar' ? 'rtl' : 'ltr';
    expHtml = `
      <div class="exp-box ${ok ? 'is-correct' : 'is-wrong'}" dir="${dirAttr}">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <strong>${ok ? (lang==='ar'?'أحسنت! إجابة صحيحة ✓':'Correct! ✓') : (lang==='ar'?'إجابة خاطئة — أُضيف لبنك الأخطاء':'Incorrect — Added to Mistakes Bank')}</strong>
          <span class="chip chip-warn">Exam Clue: ${q.clue}</span>
        </div>
        <div>${expText}</div>
      </div>`;
  }

  stage.innerHTML = `
    <div class="q-meta">
      <span class="chip mono">Question ${practiceIdx + 1} / ${practiceList.length} (#${q.id})</span>
      <span class="chip">${CAT_LABELS[q.cat].en} • ${q.type === 'tf' ? 'True/False' : 'MCQ'}</span>
    </div>
    <div class="q-stem en-block">${q.q}</div>
    ${flowchartVisualForQuestion(q.id)}
    <div class="options-list">${optsHtml}</div>
    ${expHtml}
    <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap;">
      <button type="button" class="btn" onclick="movePractice(-1)">${lang==='ar'?'السؤال السابق':'Previous'}</button>
      <button type="button" class="btn btn-primary" onclick="movePractice(1)">${lang==='ar'?'السؤال التالي':'Next'}</button>
    </div>`;
}

// === MISTAKES BANK ===
function getMistakeQuestions() {
  const ids = Object.keys(appState.mistakes).map(Number);
  return QUESTIONS.filter(q => ids.includes(q.id) || q.id === mistakePinned);
}

function answerMistake(optIdx) {
  if (mistakeAnswered) return;
  const list = getMistakeQuestions();
  const q = list[mistakeIdx];
  if (!q) return;
  mistakeAnswered = true;
  mistakeSelected = optIdx;
  mistakePinned = q.id;
  const ok = optIdx === q.ans;
  appState.totalAttempts++;
  if (ok) {
    appState.totalCorrect++;
    appState.solvedMap[q.id] = true;
    appState.mistakes[q.id] = (appState.mistakes[q.id] || 0) + 1;
    if (appState.mistakes[q.id] >= 2) {
      delete appState.mistakes[q.id];
      showToast(appState.expLang==='ar' ? 'رائع! أتقنت السؤال مرتين متتاليتين وتمت إزالته من بنك الأخطاء.' : 'Mastered twice in a row! Removed from Mistakes Bank.');
    }
  } else {
    appState.solvedMap[q.id] = false;
    appState.mistakes[q.id] = 0;
  }
  saveState();
  renderDashboard();
  renderMistakesStage();
}

function nextMistake(delta) {
  const removed = mistakePinned !== null && appState.mistakes[mistakePinned] === undefined;
  mistakePinned = null;
  mistakeOrders = {};
  const list = getMistakeQuestions();
  if (list.length === 0) { mistakeIdx = 0; }
  else {
    // after a removal the next question has already moved into this position
    const step = removed && delta > 0 ? 0 : delta;
    mistakeIdx = (mistakeIdx + step + list.length) % list.length;
  }
  mistakeAnswered = false;
  mistakeSelected = -1;
  renderMistakesStage();
}

function renderMistakesStage() {
  const stage = document.getElementById('mistakes-stage');
  const chip = document.getElementById('mistakes-summary-chip');
  if (!stage) return;
  const list = getMistakeQuestions();
  const lang = appState.expLang;
  if (chip) {
    chip.textContent = lang === 'ar'
      ? `${Object.keys(appState.mistakes).length} أسئلة بحاجة للمراجعة`
      : `${Object.keys(appState.mistakes).length} questions to review`;
  }
  if (list.length === 0) {
    stage.innerHTML = `
      <div style="text-align:center; padding:var(--space-lg); display:grid; gap:12px; justify-items:center;">
        <strong>${lang==='ar'?'بنك الأخطاء فارغ حالياً!':'Mistakes Bank is currently empty!'}</strong>
        <span style="color:var(--on-surface-variant);">${lang==='ar'?'عند إجابتك بشكل خاطئ على أي سؤال في التدريب أو الامتحان سيظهر هنا تلقائياً لمراجعته.':'Any wrong answer in Practice or Exam mode will appear here automatically.'}</span>
        <button type="button" class="btn btn-primary" onclick="switchTab('quiz')">${lang==='ar'?'ابدأ التدريب الآن':'Start Practicing'}</button>
      </div>`;
    return;
  }
  if (mistakeIdx >= list.length) mistakeIdx = 0;
  const q = list[mistakeIdx];
  const streak = appState.mistakes[q.id] ?? (mistakeAnswered ? 2 : 0);
  const letters = ['A','B','C','D'];
  const optsHtml = optionOrder(mistakeOrders, q).map((oi, pos) => { const opt = q.opts[oi];
    let cls = 'opt-btn';
    if (mistakeAnswered) {
      if (oi === q.ans) cls += ' correct';
      else if (oi === mistakeSelected) cls += ' wrong';
    }
    return `<button type="button" class="${cls}" ${mistakeAnswered ? 'disabled' : ''} onclick="answerMistake(${oi})"><span class="opt-letter">${letters[pos]}</span><span>${opt}</span></button>`;
  }).join('');

  let expHtml = '';
  if (mistakeAnswered) {
    const ok = mistakeSelected === q.ans;
    const expText = lang === 'ar' ? q.expAr : q.expEn;
    expHtml = `
      <div class="exp-box ${ok ? 'is-correct' : 'is-wrong'}" dir="${lang==='ar'?'rtl':'ltr'}">
        <strong>${ok ? (lang==='ar'?'صحيح!':'Correct!') : (lang==='ar'?'أُعيد التتابع إلى 0':'Streak reset to 0')}</strong>
        <div>${expText}</div>
      </div>`;
  }

  stage.innerHTML = `
    <div class="q-meta">
      <span class="chip mono">${mistakeIdx + 1} / ${list.length} (#${q.id})</span>
      <span class="chip chip-warn">${lang==='ar'?`التتابع الصحيح: ${streak}/2`:`Streak: ${streak}/2`}</span>
    </div>
    <div class="q-stem en-block">${q.q}</div>
    ${flowchartVisualForQuestion(q.id)}
    <div class="options-list">${optsHtml}</div>
    ${expHtml}
    <div style="display:flex; justify-content:space-between; gap:10px;">
      <button type="button" class="btn" onclick="nextMistake(-1)">${lang==='ar'?'السابق':'Previous'}</button>
      <button type="button" class="btn btn-primary" onclick="nextMistake(1)">${lang==='ar'?'التالي':'Next'}</button>
    </div>`;
}

// === FLASHCARDS ===
function filterFlashcards() {
  fcDueMode = false;
  const cat = document.getElementById('fc-cat')?.value || 'all';
  fcFiltered = cat === 'all' ? [...FLASHCARDS] : FLASHCARDS.filter(c => c.cat === cat);
  fcIdx = 0;
  const cardEl = document.getElementById('fc-card');
  if (cardEl) cardEl.classList.remove('flipped');
  renderFlashcard();
}

function toggleDueReview() {
  if (fcDueMode) {
    filterFlashcards();
    return;
  }
  const cat = document.getElementById('fc-cat')?.value || 'all';
  const now = Date.now();
  const source = cat === 'all' ? [...FLASHCARDS] : FLASHCARDS.filter(card => card.cat === cat);
  const due = source.filter(card => {
    const schedule = appState.fcReview?.[card.id];
    return !schedule || !schedule.dueAt || Number(schedule.dueAt) <= now;
  }).sort((a, b) => (Number(appState.fcReview?.[a.id]?.dueAt) || 0) - (Number(appState.fcReview?.[b.id]?.dueAt) || 0));
  if (!due.length) {
    showToast(appState.expLang === 'ar' ? 'ممتاز! لا توجد بطاقات مستحقة للمراجعة الآن.' : 'Great! No flashcards are due right now.');
    return;
  }
  fcFiltered = due;
  fcIdx = 0;
  fcDueMode = true;
  document.getElementById('fc-card')?.classList.remove('flipped');
  renderFlashcard();
}

function shuffleFlashcards() {
  for (let i = fcFiltered.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fcFiltered[i], fcFiltered[j]] = [fcFiltered[j], fcFiltered[i]];
  }
  fcIdx = 0;
  const cardEl = document.getElementById('fc-card');
  if (cardEl) cardEl.classList.remove('flipped');
  renderFlashcard();
}

function toggleFcReverse() {
  fcReverse = !fcReverse;
  const cardEl = document.getElementById('fc-card');
  if (cardEl) cardEl.classList.remove('flipped');
  applyI18n();
}

function flipFlashcard() {
  const cardEl = document.getElementById('fc-card');
  if (cardEl) cardEl.classList.toggle('flipped');
}

function nextFlashcard() {
  if (fcFiltered.length === 0) return;
  fcIdx = (fcIdx + 1) % fcFiltered.length;
  const cardEl = document.getElementById('fc-card');
  if (cardEl) cardEl.classList.remove('flipped');
  renderFlashcard();
}

function prevFlashcard() {
  if (fcFiltered.length === 0) return;
  fcIdx = (fcIdx - 1 + fcFiltered.length) % fcFiltered.length;
  const cardEl = document.getElementById('fc-card');
  if (cardEl) cardEl.classList.remove('flipped');
  renderFlashcard();
}

function markFlashcard(mastered) {
  const card = fcFiltered[fcIdx];
  if (!card) return;
  appState.fcReview = appState.fcReview || {};
  const previous = appState.fcReview[card.id] || {};
  const now = Date.now();
  if (mastered) {
    const repetitions = Math.max(0, Number(previous.repetitions) || 0) + 1;
    const intervals = [1, 3, 7, 14, 30];
    const intervalDays = intervals[Math.min(repetitions - 1, intervals.length - 1)];
    appState.fcMastered[card.id] = true;
    appState.fcReview[card.id] = { repetitions, intervalDays, dueAt: now + intervalDays * 86400000, lastReviewedAt: now };
  } else {
    delete appState.fcMastered[card.id];
    appState.fcReview[card.id] = { repetitions: 0, intervalDays: 0, dueAt: now + 10 * 60 * 1000, lastReviewedAt: now };
  }
  saveState();
  renderDashboard();
  if (fcDueMode) {
    fcFiltered = fcFiltered.filter(item => item.id !== card.id);
    if (!fcFiltered.length) {
      fcDueMode = false;
      showToast(appState.expLang === 'ar' ? 'انتهت البطاقات المستحقة حالياً. أحسنت!' : 'You finished all currently due cards. Well done!');
      filterFlashcards();
      return;
    }
    fcIdx = Math.min(fcIdx, fcFiltered.length - 1);
    document.getElementById('fc-card')?.classList.remove('flipped');
    renderFlashcard();
  } else {
    nextFlashcard();
  }
}

function renderFlashcard() {
  const card = fcFiltered[fcIdx];
  if (!card) return;
  const lang = appState.expLang;
  const masteredCnt = fcFiltered.filter(c => appState.fcMastered[c.id]).length;
  const pct = Math.round((masteredCnt / fcFiltered.length) * 100);

  const counterEl = document.getElementById('fc-counter');
  if (counterEl) counterEl.textContent = `${fcIdx + 1} / ${fcFiltered.length}`;
  const mastEl = document.getElementById('fc-mastered-info');
  if (mastEl) mastEl.textContent = lang === 'ar' ? `${masteredCnt} متقنة (${pct}%)` : `${masteredCnt} mastered (${pct}%)`;
  const bar = document.getElementById('fc-progress-bar');
  if (bar) bar.style.width = `${pct}%`;

  const fBadge = document.getElementById('fc-front-badge');
  const fTitle = document.getElementById('fc-front-title');
  const bBadge = document.getElementById('fc-back-badge');
  const bBody = document.getElementById('fc-back-body');
  const bClue = document.getElementById('fc-back-clue');

  const desc = lang === 'ar' ? card.defAr : card.defEn;
  if (fcReverse) {
    if (fBadge) fBadge.textContent = `${card.cat.toUpperCase()} • Clue: ${card.clue}`;
    if (fTitle) { fTitle.textContent = desc; fTitle.style.direction = lang==='ar'?'rtl':'ltr'; }
    if (bBadge) bBadge.textContent = lang==='ar'?'المصطلح':'Term';
    if (bBody) { bBody.textContent = card.term; bBody.style.direction = 'ltr'; }
    if (bClue) bClue.textContent = `Key: ${card.clue}`;
  } else {
    if (fBadge) fBadge.textContent = `${card.cat.toUpperCase()}${appState.fcMastered[card.id] ? ' ✓' : ''}`;
    if (fTitle) { fTitle.textContent = card.term; fTitle.style.direction = 'ltr'; }
    if (bBadge) bBadge.textContent = lang==='ar'?'الشرح والتعريف':'Definition';
    if (bBody) { bBody.textContent = desc; bBody.style.direction = lang==='ar'?'rtl':'ltr'; }
    if (bClue) bClue.textContent = `Exam Clue: ${card.clue}`;
  }
  const dueButton = document.getElementById('btn-fc-due');
  if (dueButton) dueButton.textContent = appState.expLang === 'ar'
    ? (fcDueMode ? 'عرض كل البطاقات' : 'مراجعة البطاقات المستحقة')
    : (fcDueMode ? 'Show All Cards' : 'Review Due Cards');
  const schedule = appState.fcReview?.[card.id];
  if (bClue && schedule?.dueAt) {
    const remaining = Number(schedule.dueAt) - Date.now();
    let label;
    if (remaining <= 0) label = appState.expLang === 'ar' ? 'مستحقة الآن' : 'Due now';
    else {
      const days = Math.ceil(remaining / 86400000);
      label = appState.expLang === 'ar' ? `المراجعة التالية بعد ${days} يوم` : `Next review in ${days} day(s)`;
    }
    bClue.textContent += ` • ${label}`;
  }
}

// === LOGIC GATES LAB ===
const GATE_SPECS = {
  AND:    { inputs:2, eq:'X = A · B', ruleAr:'تعطي 1 فقط عندما يكون A = 1 و B = 1 معاً.', ruleEn:'Outputs 1 ONLY when both A = 1 and B = 1.', fn:(a,b)=> a&b },
  OR:     { inputs:2, eq:'X = A + B', ruleAr:'تعطي 1 إذا كان أحد المدخلات على الأقل يساوي 1.', ruleEn:'Outputs 1 if at least one input is 1.', fn:(a,b)=> a|b },
  NOT:    { inputs:1, eq:`X = A'`, ruleAr:'تعكس قيمة المدخل A (العاكس / Inverter).', ruleEn:'Inverts the input A (0->1, 1->0).', fn:(a)=> a?0:1 },
  BUFFER: { inputs:1, eq:'X = A', ruleAr:'تمرر نفس قيمة المدخل A كما هي دون تغيير.', ruleEn:'Outputs the exact same logic level as input A.', fn:(a)=> a },
  NAND:   { inputs:2, eq:`X = (A · B)'`, ruleAr:'نفي بوابة AND؛ تعطي 0 فقط عندما يكون كلاهما 1.', ruleEn:'Inverse of AND; outputs 0 only when both are 1.', fn:(a,b)=> (a&b)?0:1 },
  NOR:    { inputs:2, eq:`X = (A + B)'`, ruleAr:'نفي بوابة OR؛ تعطي 1 فقط عندما يكون كلاهما 0.', ruleEn:'Inverse of OR; outputs 1 only when both are 0.', fn:(a,b)=> (a|b)?0:1 },
  XOR:    { inputs:2, eq:`X = A'B + AB'`, ruleAr:'تعطي 1 عندما يكون المدخلان مختلفين (A != B).', ruleEn:'Outputs 1 when inputs are different (A != B).', fn:(a,b)=> a^b },
  XNOR:   { inputs:2, eq:`X = (A ⊕ B)' = A'B' + AB`, ruleAr:'تعطي 1 عندما يكون المدخلان متساويين (A == B).', ruleEn:'Outputs 1 when inputs are equal (A == B).', fn:(a,b)=> (a^b)?0:1 }
};

function selectGate(g) {
  activeGate = g;
  document.querySelectorAll('.gate-pill').forEach(p => p.classList.toggle('active', p.textContent === g));
  renderGateLab();
}

function toggleInput(which) {
  if (which === 'A') gateInputA = gateInputA ? 0 : 1;
  else gateInputB = gateInputB ? 0 : 1;
  renderGateLab();
}

function renderGateLab() {
  const spec = GATE_SPECS[activeGate];
  if (!spec) return;
  const out = spec.fn(gateInputA, gateInputB);

  const btnA = document.getElementById('btn-input-a');
  const btnB = document.getElementById('btn-input-b');
  if (btnA) {
    btnA.textContent = `Input A = ${gateInputA}`;
    btnA.className = gateInputA ? 'btn btn-success' : 'btn';
  }
  if (btnB) {
    btnB.style.display = spec.inputs === 1 ? 'none' : 'inline-flex';
    btnB.textContent = `Input B = ${gateInputB}`;
    btnB.className = gateInputB ? 'btn btn-success' : 'btn';
  }

  const eqEl = document.getElementById('lab-eq');
  if (eqEl) eqEl.textContent = spec.eq;
  const ruleEl = document.getElementById('lab-rule-text');
  if (ruleEl) ruleEl.textContent = appState.expLang === 'ar' ? spec.ruleAr : spec.ruleEn;
  const outBadge = document.getElementById('lab-output-badge');
  if (outBadge) {
    outBadge.textContent = `Output X = ${out}`;
    outBadge.className = out ? 'chip chip-good mono' : 'chip mono';
  }

  // Dynamic SVG Schematic
  const cA = gateInputA ? 'var(--tertiary)' : 'var(--wire-off)';
  const cB = gateInputB ? 'var(--tertiary)' : 'var(--wire-off)';
  const cX = out ? 'var(--primary)' : 'var(--wire-off)';
  let shapeSvg = '';
  if (activeGate === 'AND' || activeGate === 'NAND') {
    shapeSvg = `<path d="M120,45 L175,45 A45,45 0 0,1 175,135 L120,135 Z" fill="var(--gate-fill)" stroke="var(--primary)" stroke-width="3"/>`;
    if (activeGate === 'NAND') shapeSvg += `<circle cx="228" cy="90" r="7" fill="var(--gate-fill)" stroke="var(--primary)" stroke-width="3"/>`;
  } else if (activeGate === 'OR' || activeGate === 'NOR') {
    shapeSvg = `<path d="M115,45 Q145,90 115,135 L165,135 Q205,135 225,90 Q205,45 165,45 Z" fill="var(--gate-fill)" stroke="var(--primary)" stroke-width="3"/>`;
    if (activeGate === 'NOR') shapeSvg += `<circle cx="233" cy="90" r="7" fill="var(--gate-fill)" stroke="var(--primary)" stroke-width="3"/>`;
  } else if (activeGate === 'XOR' || activeGate === 'XNOR') {
    shapeSvg = `<path d="M104,45 Q134,90 104,135" fill="none" stroke="var(--primary)" stroke-width="3"/>
      <path d="M118,45 Q148,90 118,135 L168,135 Q205,135 225,90 Q205,45 168,45 Z" fill="var(--gate-fill)" stroke="var(--primary)" stroke-width="3"/>`;
    if (activeGate === 'XNOR') shapeSvg += `<circle cx="233" cy="90" r="7" fill="var(--gate-fill)" stroke="var(--primary)" stroke-width="3"/>`;
  } else if (activeGate === 'NOT' || activeGate === 'BUFFER') {
    shapeSvg = `<polygon points="125,45 125,135 215,90" fill="var(--gate-fill)" stroke="var(--primary)" stroke-width="3"/>`;
    if (activeGate === 'NOT') shapeSvg += `<circle cx="223" cy="90" r="7" fill="var(--gate-fill)" stroke="var(--primary)" stroke-width="3"/>`;
  }

  const outStart = (activeGate==='NAND'||activeGate==='NOR'||activeGate==='XNOR'||activeGate==='NOT') ? 236 : (activeGate==='BUFFER'?215:220);
  const wiresIn = spec.inputs === 1
    ? `<line x1="35" y1="90" x2="125" y2="90" stroke="${cA}" stroke-width="4" stroke-linecap="round"/>
       <circle cx="35" cy="90" r="10" fill="${cA}"/>
       <text x="16" y="95" fill="var(--on-surface)" font-size="14" font-family="monospace">A=${gateInputA}</text>`
    : `<line x1="35" y1="68" x2="124" y2="68" stroke="${cA}" stroke-width="4" stroke-linecap="round"/>
       <line x1="35" y1="112" x2="124" y2="112" stroke="${cB}" stroke-width="4" stroke-linecap="round"/>
       <circle cx="35" cy="68" r="9" fill="${cA}"/>
       <circle cx="35" cy="112" r="9" fill="${cB}"/>
       <text x="10" y="54" fill="var(--on-surface)" font-size="13" font-family="monospace">A=${gateInputA}</text>
       <text x="10" y="136" fill="var(--on-surface)" font-size="13" font-family="monospace">B=${gateInputB}</text>`;

  const svgWrap = document.getElementById('lab-svg-wrap');
  if (svgWrap) {
    svgWrap.innerHTML = `
      <svg viewBox="0 0 340 180" width="100%" style="max-width:360px;" aria-label="${activeGate} logic gate schematic">
        ${wiresIn}
        ${shapeSvg}
        <line x1="${outStart}" y1="90" x2="295" y2="90" stroke="${cX}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="298" cy="90" r="13" fill="${out ? 'var(--primary)' : 'var(--surface-container)'}" stroke="var(--outline)" stroke-width="2"/>
        <text x="293" y="95" fill="${out ? 'var(--on-primary)' : 'var(--on-surface)'}" font-size="14" font-weight="bold" font-family="monospace">${out}</text>
        <text x="275" y="65" fill="var(--on-surface)" font-size="13" font-family="monospace">X=${out}</text>
        <text x="148" y="95" fill="var(--on-surface)" font-size="13" font-weight="bold" font-family="monospace">${activeGate}</text>
      </svg>`;
  }

  // Truth table
  const tbl = document.getElementById('lab-truth-table');
  if (!tbl) return;
  if (spec.inputs === 1) {
    tbl.innerHTML = `<thead><tr><th>A</th><th>X (${spec.eq})</th></tr></thead><tbody>` +
      [0,1].map(a => {
        const res = spec.fn(a);
        const active = a === gateInputA ? 'class="active-row"' : '';
        return `<tr ${active}><td class="mono">${a}</td><td class="mono">${res}</td></tr>`;
      }).join('') + `</tbody>`;
  } else {
    const combos = [[0,0],[0,1],[1,0],[1,1]];
    tbl.innerHTML = `<thead><tr><th>A</th><th>B</th><th>X (${spec.eq})</th></tr></thead><tbody>` +
      combos.map(([a,b]) => {
        const res = spec.fn(a,b);
        const active = (a === gateInputA && b === gateInputB) ? 'class="active-row"' : '';
        return `<tr ${active}><td class="mono">${a}</td><td class="mono">${b}</td><td class="mono">${res}</td></tr>`;
      }).join('') + `</tbody>`;
  }
}

// === SUMMARIES ===
const SUMMARIES_DATA = [
  {
    titleAr:'1. العتاد ووحدة النظام والذاكرة', titleEn:'1. Hardware, System Unit & Memory',
    bulletsAr:[
      'الحاسوب جهاز إلكتروني يعالج البيانات (حقائق خام) ليحولها إلى معلومات (منظمة وذات معنى).',
      'المعالج CPU ("عقل الحاسوب") يتكون من: CU (ينسق العمليات) + ALU (حساب ومقارنة ومنطق) + Registers.',
      'دورة الآلة (Machine Cycle): Fetch -> Decode -> Execute -> Store، و Pipelining يجلب التعليمة التالية قبل انتهاء الأولى.',
      'تغليف الشرائح: DIP لشرائح الذاكرة، و PGA لشرائح المعالج.',
      'الذاكرة المتطايرة (RAM) تفقد بياناتها عند إطفاء الكهرباء؛ غير المتطايرة (ROM, MRAM, Flash) تحتفظ بها.'
    ],
    bulletsEn:[
      'Computer processes raw Data into meaningful Information under stored instructions.',
      'CPU ("Brain"): Control Unit (CU) coordinates + ALU performs math/logic + Registers.',
      'Machine Cycle: Fetch -> Decode -> Execute -> Store. Pipelining overlaps fetching next instruction.',
      'DIP holds memory chips; PGA holds processor chips.',
      'Volatile (RAM) loses data when power is off; Nonvolatile (ROM, MRAM, Flash) retains data.'
    ]
  },
  {
    titleAr:'2. ألوان أقراص ويسترن ديجيتال (WD Colors)', titleEn:'2. Western Digital (WD) Drive Colors',
    bulletsAr:[
      'Blue: الاستخدام اليومي والمكتبي العادي.',
      'Green: صديق للبيئة، هادئ، استهلاك طاقة منخفض.',
      'Black: أقصى أداء للألعاب والمونتاج.',
      'Red / Red Pro: لأنظمة التخزين الشبكية NAS 24/7 (Pro للأحمال والشركات الكبيرة).',
      'Purple: لأنظمة كاميرات المراقبة الأمنية DVR/NVR على مدار الساعة.',
      'Gold: لمراكز البيانات المؤسسية بأعلى اعتمادية.'
    ],
    bulletsEn:[
      'Blue: Everyday desktop computing.',
      'Green: Eco-friendly, cool, quiet, low power.',
      'Black: Maximum performance for gaming and heavy workloads.',
      'Red / Red Pro: 24/7 NAS systems (Red Pro for enterprise NAS).',
      'Purple: 24/7 HD surveillance systems (DVR/NVR).',
      'Gold: Enterprise data centers with highest reliability.'
    ]
  },
  {
    titleAr:'3. المنافذ وبطاقات التوسعة الـ 14', titleEn:'3. Ports & 14 Adapter Cards',
    bulletsAr:[
      'Serial Port: بت واحد في المرة (فأرة، كيبورد، مودم). Parallel Port: أكثر من بت في المرة (الطابعات).',
      'USB Port: يربط حتى 127 ملحقاً في سلسلة Daisy chain (عادة 2-4 منافذ بالجهاز).',
      'Special-Purpose: FireWire (حتى 63 جهازاً عالي السرعة)، MIDI (آلات موسيقية)، SCSI، IrDA (أشعة تحت حمراء)، Bluetooth.',
      'أهم البطاقات: Accelerator (تسريع CPU)، Disk controller، Game (عصا تحكم)، I/O (ملغى)، Interface، MIDI، Modem، Network، PC-to-TV، Sound، TV tuner، USB، Video، Video capture.'
    ],
    bulletsEn:[
      'Serial: 1 bit at a time (mouse/keyboard/modem). Parallel: multiple bits at once (printers).',
      'USB: up to 127 peripherals via daisy chain (PCs have 2-4 ports).',
      'Special-Purpose: FireWire (63 devices), MIDI, SCSI, IrDA (Infrared), Bluetooth.',
      '14 Adapter Cards: Accelerator, Disk controller, Game, I/O, Interface, MIDI, Modem, Network, PC-to-TV, Sound, TV tuner, USB, Video, Video capture.'
    ]
  },
  {
    titleAr:'4. البرمجيات ونظم التشغيل و C مقابل C++', titleEn:'4. Software, OS & C vs C++ (First 5 Slides)',
    bulletsAr:[
      'System Software = Operating System (يدير العتاد والتطبيقات) + Utility Programs (مهام الصيانة).',
      'Compiled (تترجم مرة وتعمل سريعاً مثل C) مقابل Interpreted (تفسر أثناء التشغيل وأبطأ مثل Python).',
      'Open Source يمنح الكود المصدري وحق التعديل (Linux)؛ الكراكات غير أخلاقية (nonethical).',
      'حالات إغلاق النظام الخمس: Shut Down، Restart، Sleep (في RAM)، Hibernate (على القرص)، Log Off.',
      'لغة C: أنشأها Dennis Ritchie في Bell Labs عام 1972 لكتابة نظام UNIX. لغة C++ طورها Bjarne Stroustrup كامتداد لـ C بإضافة Classes & Objects.'
    ],
    bulletsEn:[
      'System Software = Operating System + Utility Programs (maintenance).',
      'Compiled (translated once, fast like book translation) vs Interpreted (on-the-fly, slower).',
      'Open Source gives editable source code (Linux); software cracks are nonethical.',
      '5 OS states: Shut Down, Restart, Sleep (RAM), Hibernate (Disk), Log Off.',
      'C Language (First 5 Slides): Created by Dennis Ritchie at Bell Labs in 1972 for UNIX; fast compiled syntax. C++ extends C with Classes and Objects.'
    ]
  },
  {
    titleAr:'5. أنظمة العد والحساب الثنائي', titleEn:'5. Number Systems & Binary Arithmetic',
    bulletsAr:[
      'الأساسات: الثنائي (2)، الثماني (8)، العشري (10)، السادس عشر (16 حيث A=10 .. F=15).',
      'تحويل الصحيح العشري -> ثنائي: القسمة المتكررة على 2 وقراءة البواقي من أسفل لأعلى.',
      'تحويل الكسر العشري -> ثنائي: الضرب المتكرر للجزء الكسري في 2 وأخذ الأعداد الصحيحة من أعلى لأسفل.',
      'ثنائي <-> ثماني: تجميع كل 3 بتات من الفاصلة. ثنائي <-> سادس عشر: تجميع كل 4 بتات.',
      'المكمل الأول يعكس البتات؛ المكمل الثاني = المكمل الأول + 1 (يُستخدم لتمثيل الأعداد السالبة والطرح).'
    ],
    bulletsEn:[
      'Bases: Binary(2), Octal(8), Decimal(10), Hexadecimal(16 where A=10..F=15).',
      'Dec Int -> Bin: divide by 2 repeatedly, read remainders bottom-to-top.',
      'Dec Fraction -> Bin: multiply fraction by 2 repeatedly, take integer parts top-to-bottom.',
      'Bin <-> Oct: 3-bit groups. Bin <-> Hex: 4-bit groups from radix point.',
      '1s Comp flips bits; 2s Comp = 1s Comp + 1 (used for signed negatives and subtraction).'
    ]
  },
  {
    titleAr:'6. البوابات المنطقية وقوانين دي مورجان', titleEn:'6. Logic Gates & DeMorgan’s Theorems',
    bulletsAr:[
      'لأي بوابة ذات n مدخلات يوجد 2^n احتمالات. الدوائر التوافقية تعتمد على المدخلات الحالية فقط.',
      'AND (AB): 1 إذا الكل 1 | OR (A+B): 1 إذا واحد 1 | NOT (A\'): يعكس | Buffer (A): يمرر.',
      'NAND = (AB)\' (عكس AND) | NOR = (A+B)\' (عكس OR).',
      'XOR (A\'B + AB\'): يعطي 1 عند اختلاف المدخلين | XNOR = (A ⊕ B)\' = A\'B\' + AB: يعطي 1 عند تساويهما.',
      'نظريتا دي مورجان: (A + B)\' = A\' · B\'  و  (AB)\' = A\' + B\'.'
    ],
    bulletsEn:[
      'n inputs give 2^n combinations. Combinational circuits depend on current inputs only.',
      'AND(AB), OR(A+B), NOT(A\'), Buffer(A), NAND=(AB)\', NOR=(A+B)\'.',
      'XOR (A\'B+AB\'): 1 when inputs differ. XNOR (A\'B\'+AB): 1 when inputs match.',
      'DeMorgan: (A + B)\' = A\' · B\' and (AB)\' = A\' + B\'.'
    ]
  },
  {
    titleAr:'7. الخوارزميات ومخططات التدفق', titleEn:'7. Algorithms & Flowcharts',
    bulletsAr:[
      'أدوات البرمجة الثلاث: Hierarchy Chart (هيكل)، Flowchart (رسومي)، Pseudocode (نصي).',
      'الهياكل الثلاثة المهيكلة: Sequence (تتابع)، Decision (اختيار)، Repetition (تكرار)، وتُمنع Goto.',
      'أهم أشكال المخطط: Oval (بداية/نهاية)، Parallelogram (إدخال/إخراج)، Rectangle (معالجة)، Diamond (شرط/قرار).',
      'حلقة For عند معرفة حدود التكرار؛ While / Do-While عند الاعتماد على شرط.'
    ],
    bulletsEn:[
      '3 Tools: Hierarchy Chart, Flowchart, Pseudocode.',
      'Structured constructs: Sequence, Decision, Repetition (Goto forbidden).',
      'Key symbols: Oval (Start/Stop), Parallelogram (I/O), Rectangle (Process), Diamond (Decision).',
      'Use For when loop bounds are known; While/Do-while for condition-driven loops.'
    ]
  }
];

function renderSummaries() {
  const grid = document.getElementById('summaries-grid');
  if (!grid) return;
  const lang = appState.expLang;
  grid.innerHTML = SUMMARIES_DATA.map(s => {
    const title = lang === 'ar' ? s.titleAr : s.titleEn;
    const bullets = lang === 'ar' ? s.bulletsAr : s.bulletsEn;
    return `
      <article class="summary-card" dir="${lang==='ar'?'rtl':'ltr'}">
        <h3>${title}</h3>
        <ul class="summary-list">${bullets.map(b => `<li>${b}</li>`).join('')}</ul>
      </article>`;
  }).join('');
}

// === CHEAT SHEET ===
const CHEAT_SECTIONS = [
  {
    key:'numbers',
    titleAr:'الأرقام الحرجة في المقرر (Critical Numbers)', titleEn:'Critical Numbers',
    htmlAr:`<table class="data-table"><thead><tr><th>العنصر</th><th>القيمة</th></tr></thead><tbody>
      <tr><td>USB Port</td><td class="mono">Up to 127 devices (2–4 ports on PC)</td></tr>
      <tr><td>FireWire Port</td><td class="mono">Up to 63 devices</td></tr>
      <tr><td>Byte</td><td class="mono">8 bits = 256 characters</td></tr>
      <tr><td>Zip Disk</td><td class="mono">≈ 170 floppy disks</td></tr>
      <tr><td>CD Capacity</td><td class="mono">673 – 768 MB</td></tr>
      <tr><td>DVD Capacity</td><td class="mono">4.7 – 17.1 GB</td></tr>
      <tr><td>Eye Blink (1/10 sec)</td><td class="mono">Up to 10 million operations</td></tr>
      <tr><td>C Language</td><td class="mono">1972 (Dennis Ritchie, Bell Labs, UNIX)</td></tr>
    </tbody></table>`
  },
  {
    key:'units',
    titleAr:'وحدات زمن الوصول (Access Time Units)', titleEn:'Access Time Units',
    htmlAr:`<table class="data-table"><thead><tr><th>الوحدة</th><th>السرعة / الكسر</th></tr></thead><tbody>
      <tr><td>Millisecond (ms)</td><td>جزء من ألف من الثانية <span class="mono">(10⁻³ s)</span></td></tr>
      <tr><td>Microsecond (µs)</td><td>جزء من مليون من الثانية <span class="mono">(10⁻⁶ s)</span></td></tr>
      <tr><td>Nanosecond (ns)</td><td>جزء من مليار من الثانية <span class="mono">(10⁻⁹ s) — قياس RAM</span></td></tr>
      <tr><td>Picosecond (ps)</td><td>جزء من تريليون من الثانية <span class="mono">(10⁻¹² s)</span></td></tr>
    </tbody></table>`
  },
  {
    key:'numsys',
    titleAr:'قواعد أنظمة العد والحساب الثنائي', titleEn:'Number Systems & Binary Arithmetic Rules',
    htmlAr:`<ul class="summary-list">
      <li><strong>الأساسات:</strong> Binary (2), Octal (8), Decimal (10), Hex (16: A=10, B=11, C=12, D=13, E=14, F=15).</li>
      <li><strong>صحيح عشري -> ثنائي:</strong> قسمة متكررة على 2 وأخذ الباقي من أسفل لأعلى.</li>
      <li><strong>كسر عشري -> ثنائي:</strong> ضرب الجزء الكسري في 2 وأخذ الصحيح من أعلى لأسفل.</li>
      <li><strong>Octal = 3 bits | Hex = 4 bits:</strong> نجمع من الفاصلة العشرية ونكمل الأصفار عند الأطراف.</li>
      <li><strong>الجمع الثنائي:</strong> <span class="mono">1+1 = 10₂</span> (0 وحمل 1) | <span class="mono">1+1+1 = 11₂</span> (1 وحمل 1).</li>
      <li><strong>المكمل الثاني (2's Comp):</strong> عكس البتات + 1. الطرح: <span class="mono">A - B = A + 2sComp(B)</span>.</li>
    </ul>`
  },
  {
    key:'operators',
    titleAr:'المعاملات العلائقية وقوانين المنطق (Operators & Boolean)', titleEn:'Relational Operators & Boolean Laws',
    htmlAr:`<table class="data-table"><thead><tr><th>المعامل</th><th>المعنى</th></tr></thead><tbody>
      <tr><td class="mono">&gt; , &lt;</td><td>أكبر من / أصغر من</td></tr>
      <tr><td class="mono">=</td><td>يساوي (أو == في C/C++)</td></tr>
      <tr><td class="mono">&gt;= , &lt;=</td><td>أكبر من أو يساوي / أصغر من أو يساوي</td></tr>
      <tr><td class="mono">!= </td><td>لا يساوي</td></tr>
      <tr><td class="mono">(A+B)' = A'·B'</td><td>DeMorgan Law 1 (نفي الجمع = ضرب المنفيين)</td></tr>
      <tr><td class="mono">(AB)' = A'+B'</td><td>DeMorgan Law 2 (نفي الضرب = جمع المنفيين)</td></tr>
      <tr><td class="mono">A(B+C)=AB+AC</td><td>Distributive | Associative: A+(B+C)=(A+B)+C | Commutative: A+B=B+A</td></tr>
    </tbody></table>`
  },
  {
    key:'algo1',
    titleAr:'أمثلة Pseudocode المحلولة (1 – 3)', titleEn:'Solved Pseudocode Examples (1–3)',
    htmlAr:`<div class="code-block">1) Postage Stamps (1 stamp per 5 sheets or fraction):
Input sheets
stamps = Ceil(sheets / 5)
Print stamps

2) NYC Streets (Direction by Street Number):
Input streetNumber
If streetNumber mod 2 = 0 Then Print "Eastbound"
Else Print "Westbound"

3) Class Average:
Initialize Counter and Sum to 0
Do While there are more data
  Get the next Grade
  Add the Grade to the Sum
  Increment the Counter
Loop
Average = Sum / Counter
Display Average</div>`
  },
  {
    key:'algo2',
    titleAr:'أمثلة Pseudocode المحلولة (4 – 6)', titleEn:'Solved Pseudocode Examples (4–6)',
    htmlAr:`<div class="code-block">4) Quadratic Roots (ax^2 + bx + c = 0):
Input a, b, c
If a = 0 Then
  If b != 0 Then
    Print -c/b
  Else
    If c = 0 Then
      Print "Infinite solutions"
    Else
      Print "No solution"
    End If
  End If
Else
  d = b*b - 4*a*c
  If d < 0 Then Print "No real roots"
  Else
    x1 = (-b + sqrt(d))/(2*a)
    x2 = (-b - sqrt(d))/(2*a)
    Print x1, x2
  End If
End If

5) Largest of 3 Numbers:
Input a, b, c
max = a
If b > max Then max = b
If c > max Then max = c
Print max

6) Multiples of 5 (from 5 to 100):
For i = 5 to 100 Step 5
  Print i
End For</div>`
  }
];

function filterCheatSheet(val) {
  renderCheatSheet(val || '');
}

function renderCheatSheet(query) {
  const grid = document.getElementById('cheatsheet-grid');
  if (!grid) return;
  const q = query.trim().toLowerCase();
  const lang = appState.expLang;
  const filtered = CHEAT_SECTIONS.filter(sec => {
    if (!q) return true;
    return (sec.titleAr + ' ' + sec.titleEn + ' ' + sec.htmlAr).toLowerCase().includes(q);
  });
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="panel">${lang==='ar'?'لا توجد نتائج مطابقة للبحث.':'No matching cheat-sheet entries.'}</div>`;
    return;
  }
  grid.innerHTML = filtered.map(sec => `
    <div class="panel" dir="${lang==='ar'?'rtl':'ltr'}">
      <h3 style="color:var(--primary);">${lang==='ar'?sec.titleAr:sec.titleEn}</h3>
      <div class="table-wrap">${sec.htmlAr}</div>
    </div>`).join('');
}

function downloadProgressBackup() {
  try {
    const rawSession = localStorage.getItem('it101-exam');
    const payload = {
      app: 'IT101',
      version: 7,
      exportedAt: new Date().toISOString(),
      appState,
      examSession: rawSession ? JSON.parse(rawSession) : null
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `IT101-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(appState.expLang === 'ar' ? 'تم تجهيز النسخة الاحتياطية.' : 'Backup exported successfully.');
  } catch (error) {
    showToast(appState.expLang === 'ar' ? 'تعذر إنشاء النسخة الاحتياطية.' : 'Could not export the backup.');
  }
}

async function restoreProgressBackup(input) {
  const file = input?.files?.[0];
  if (!file) return;
  try {
    const payload = JSON.parse(await file.text());
    if (!payload || payload.app !== 'IT101' || !payload.appState || typeof payload.appState !== 'object') {
      throw new Error('Invalid IT101 backup');
    }
    const source = payload.appState;
    const validObject = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    const questionIds = new Set(QUESTIONS.map(question => String(question.id)));
    const cardIds = new Set(FLASHCARDS.map(card => String(card.id)));
    const keepMap = (value, allowed, validate) => {
      const out = {};
      Object.entries(validObject(value)).forEach(([key, item]) => {
        if (allowed.has(key) && validate(item)) out[key] = item;
      });
      return out;
    };
    const restored = {
      theme: source.theme === 'light' ? 'light' : 'dark',
      expLang: source.expLang === 'en' ? 'en' : 'ar',
      solvedMap: keepMap(source.solvedMap, questionIds, value => typeof value === 'boolean'),
      totalAttempts: Math.max(0, Math.floor(Number(source.totalAttempts) || 0)),
      totalCorrect: Math.max(0, Math.floor(Number(source.totalCorrect) || 0)),
      highScore: Math.max(0, Math.floor(Number(source.highScore) || 0)),
      bestPct: Math.max(0, Math.min(100, Math.floor(Number(source.bestPct) || 0))),
      examsCompleted: Math.max(0, Math.floor(Number(source.examsCompleted) || 0)),
      mistakes: keepMap(source.mistakes, questionIds, value => Number.isFinite(Number(value)) && Number(value) >= 0),
      fcMastered: keepMap(source.fcMastered, cardIds, value => value === true),
      fcReview: keepMap(source.fcReview, cardIds, value => value && typeof value === 'object' && Number.isFinite(Number(value.dueAt))),
      examHistory: Array.isArray(source.examHistory) ? source.examHistory.slice(0, 20).map(item => {
        const cats = {};
        Object.entries(validObject(item?.categories)).forEach(([key, value]) => {
          if (CAT_LABELS[key] && value && typeof value === 'object') {
            cats[key] = {
              correct: Math.max(0, Math.floor(Number(value.correct) || 0)),
              total: Math.max(0, Math.floor(Number(value.total) || 0))
            };
          }
        });
        return {
          date: typeof item?.date === 'string' ? item.date : '',
          correct: Math.max(0, Math.floor(Number(item?.correct) || 0)),
          total: Math.max(0, Math.floor(Number(item?.total) || 0)),
          percent: Math.max(0, Math.min(100, Math.floor(Number(item?.percent) || 0))),
          categories: cats
        };
      }) : []
    };
    if (restored.totalCorrect > restored.totalAttempts) restored.totalCorrect = restored.totalAttempts;
    appState = restored;
    saveState();
    const session = payload.examSession;
    const questionById = new Map(QUESTIONS.map(question => [String(question.id), question]));
    let sessionIsValid = !!(session && Array.isArray(session.ids) && session.ids.length > 0 &&
      session.ids.every(id => questionIds.has(String(id))) &&
      session.a && typeof session.a === 'object' && !Array.isArray(session.a) &&
      Number.isInteger(Number(session.i)) && Number(session.i) >= 0 && Number(session.i) < session.ids.length &&
      Number.isFinite(Number(session.end)));
    if (sessionIsValid) {
      sessionIsValid = Object.entries(session.a).every(([rawIndex, rawAnswer]) => {
        const index = Number(rawIndex);
        const question = questionById.get(String(session.ids[index]));
        const answer = Number(rawAnswer);
        return Number.isInteger(index) && index >= 0 && index < session.ids.length && question &&
          Number.isInteger(answer) && answer >= 0 && answer < question.opts.length;
      });
    }
    if (sessionIsValid) {
      const safeSession = {
        ids: session.ids,
        a: session.a,
        o: session.o && typeof session.o === 'object' ? session.o : {},
        i: Number(session.i),
        end: Number(session.end),
        f: Array.isArray(session.f) ? session.f.filter(id => session.ids.some(qid => String(qid) === String(id))) : []
      };
      localStorage.setItem('it101-exam', JSON.stringify(safeSession));
    } else {
      localStorage.removeItem('it101-exam');
    }
    showToast(appState.expLang === 'ar' ? 'تم استعادة التقدم. سيتم تحديث الصفحة.' : 'Progress restored. Reloading the page.');
    setTimeout(() => window.location.reload(), 500);
  } catch (error) {
    showToast(appState.expLang === 'ar' ? 'ملف النسخة الاحتياطية غير صالح أو تالف.' : 'The backup file is invalid or corrupted.');
  } finally {
    input.value = '';
  }
}

// === INIT ===
async function initApp() {
  try {
    if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === 'function') {
      const saved = await window.notebookAppApi.getAppState();
      if (saved && typeof saved === 'object') {
        appState = Object.assign(appState, saved);
      }
    }
  } catch (e) { /* safe fallback */ }

  try { Object.assign(appState, JSON.parse(localStorage.getItem('it101') || '{}')); } catch (e) {}
  appState.fcReview = appState.fcReview && typeof appState.fcReview === 'object' ? appState.fcReview : {};
  appState.examHistory = Array.isArray(appState.examHistory) ? appState.examHistory : [];
  const known = new Set(QUESTIONS.map(q => String(q.id)));
  [appState.solvedMap, appState.mistakes].forEach(m => Object.keys(m || {}).forEach(k => { if (!known.has(k)) delete m[k]; }));
  applyTheme();
  buildPracticePool();
  filterFlashcards();
  applyI18n();

  if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === 'function') {
    window.notebookAppApi.notifyAppReady();
  }
}

document.addEventListener('DOMContentLoaded', initApp);
