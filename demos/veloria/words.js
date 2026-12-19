const words = Object.fromEntries(`
rooms|Rooms & Suites|الغرف والأجنحة|Chambres et suites|客房与套房
dining|Dining|المطاعم|Restaurants|餐饮
wellness|Wellness|العافية|Bien-être|康养
events|Events|المناسبات|Événements|活动
help|Concierge|خدمة الضيوف|Conciergerie|礼宾服务
book|Book a stay|احجز إقامتك|Réserver|预订住宿
place|The Arabian Gulf|الخليج العربي|Golfe Arabique|阿拉伯湾
slogan|A private retreat on the water’s edge.|ملاذ خاص على شاطئ البحر.|Un refuge privé au bord de l’eau.|海岸边的私享度假胜地。
tour|Take a virtual tour|ابدأ جولة افتراضية|Visite virtuelle|开启虚拟之旅
discover|Discover|استكشف|Découvrir|探索
in|Check-in|الوصول|Arrivée|入住
out|Check-out|المغادرة|Départ|退房
guests|Guests|الضيوف|Voyageurs|人数
units|Rooms|الغرف|Chambres|房间数
check|Check availability|تحقق من التوفر|Voir les disponibilités|查询空房
demo|KEDG demo · Fictional resort, prices and bookings. No payments or real reservations.|عرض تجريبي من KEDG · المنتجع والأسعار والحجوزات خيالية. لا دفع أو حجز فعلي.|Démo KEDG · Hôtel, tarifs et séjours fictifs. Aucun paiement ni réservation réelle.|KEDG 演示 · 度假村、价格及预订均属虚构，不收款，不产生真实订单。
stay|Your stay|إقامتك|Votre séjour|您的住宿
type|Category|الفئة|Catégorie|房型
price|Nightly rate|سعر الليلة|Tarif par nuit|每晚价格
life|Life at Veloria|الحياة في فيلوريا|La vie à Veloria|悦享维洛里亚
prev|Previous|السابق|Précédent|上一张
next|Next|التالي|Suivant|下一张
close|Close|إغلاق|Fermer|关闭
pause|Pause|إيقاف مؤقت|Pause|暂停
play|Play|تشغيل|Lecture|播放
all|All|الكل|Tous|全部
gallery|View gallery|عرض الصور|Galerie|相册
empty|No matches. Change the category or price.|لا توجد نتائج. غيّر الفئة أو السعر.|Aucun résultat. Modifiez vos filtres.|没有匹配结果，请调整筛选条件。
night|per night|لليلة|par nuit|每晚
review|Review stay|راجع الإقامة|Récapitulatif|查看行程
confirm|Simulate booking|محاكاة الحجز|Simuler la réservation|模拟预订
done|Simulation complete|اكتملت المحاكاة|Simulation terminée|模拟完成
capacity|Choose at least one guest per room and up to two per room.|اختر ضيفاً أو ضيفين لكل غرفة.|Comptez une ou deux personnes par chambre.|每间房须入住一至两人。
nights|Nights|الليالي|Nuits|晚数
total|Demo total|الإجمالي التجريبي|Total fictif|模拟总价
ask|What would you like to explore?|ماذا تود أن تستكشف؟|Que souhaitez-vous découvrir ?|您想了解什么？
times|Arrival & departure|الوصول والمغادرة|Arrivée et départ|入住及退房时间
hours|Check-in from 3 pm. Check-out by noon. Luggage storage is available at reception.|الوصول من الثالثة عصراً والمغادرة قبل الظهر. يمكن حفظ الأمتعة في الاستقبال.|Arrivée dès 15 h, départ avant midi. Bagagerie à la réception.|下午3点起入住，中午12点前退房。前台提供行李寄存。
wa|Ask KEDG about this design|اسأل KEDG عن التصميم|Contacter KEDG pour ce design|向 KEDG 咨询网站设计
film|Twilight film|فيلم الغروب|Film du crépuscule|暮色短片
watchFilm|Watch the Film|شاهد الفيلم|Voir le film|观看短片
0|The resort|المنتجع|Le domaine|度假村
1|Grand entrance|المدخل الرئيسي|Entrée principale|主入口
2|Reception|الاستقبال|Réception|接待大厅
3|Airport transfers|النقل من المطار|Transfert aéroport|机场接送
4|Presidential Suite|الجناح الرئاسي|Suite présidentielle|总统套房
5|Executive Suite|الجناح التنفيذي|Suite exécutive|行政套房
6|Deluxe Room|غرفة ديلوكس|Chambre deluxe|豪华客房
7|Marble bath|الحمام الرخامي|Bain de marbre|大理石浴室
8|Ocean terrace|شرفة البحر|Terrasse sur la mer|海景露台
9|Infinity pool|المسبح اللامتناهي|Piscine à débordement|无边泳池
10|Private beach|الشاطئ الخاص|Plage privée|私人海滩
11|Palm gardens|حدائق النخيل|Jardins de palmiers|棕榈园
12|Fine dining|المطعم الراقي|Haute cuisine|精致餐饮
13|Rooftop terrace|مطعم السطح|Restaurant en terrasse|屋顶餐厅
14|Spa rituals|طقوس السبا|Rituels du spa|水疗
15|Fitness studio|النادي الرياضي|Salle de sport|健身中心
16|Weddings & honeymoons|الزفاف وشهر العسل|Mariages et lunes de miel|婚礼与蜜月
17|Executive meetings|اجتماعات الأعمال|Réunions de direction|商务会议
18|Dressing room|غرفة الملابس|Dressing|衣帽间
19|Private lounge|الصالة الخاصة|Salon privé|私人休息室
20|After dark|بعد الغروب|À la nuit tombée|夜幕降临
food|At Sora, grilled sea bass meets saffron rice. Head upstairs to the rooftop for sunset mezze from 5 pm.|في سورا، تذوق القاروص المشوي مع أرز الزعفران. استمتع بالمقبلات على السطح من الخامسة مساءً.|Chez Sora, dégustez un bar grillé au riz safrané. Dès 17 h, partagez des mezzés sur le toit.|在 Sora 品尝藏红花米饭配烤海鲈鱼，下午五点起可在屋顶享用日落小食。
spa|Begin with a 60-minute rose oil massage, then cool down in the palm garden. The sea-view gym opens at 6 am.|استمتع بتدليك بزيت الورد لمدة ساعة ثم استرخ في حديقة النخيل. تفتح الصالة الرياضية المطلة على البحر في السادسة صباحاً.|Massage à la rose de 60 minutes et repos sous les palmiers. La salle de sport face à la mer ouvre à 6 h.|体验60分钟玫瑰精油按摩，在棕榈园小憩。海景健身房早上六点开放。
wedding|The Pearl wedding includes flowers and dinner for 80. The honeymoon escape pairs two nights with a private dinner on the sand.|تشمل باقة اللؤلؤ الزهور وعشاءً لـ٨٠ ضيفاً. باقة شهر العسل ليلتان وعشاء خاص على الشاطئ.|Le mariage Perle comprend fleurs et dîner pour 80 convives. Lune de miel de deux nuits avec dîner privé sur la plage.|珍珠婚礼包含鲜花及80人晚宴。蜜月套餐含两晚住宿及私人沙滩晚餐。
meeting|A private boardroom for 12 with video conferencing, morning coffee and a working lunch.|قاعة خاصة لـ١٢ شخصاً مع اتصال مرئي وقهوة الصباح وغداء عمل.|Salon pour 12 avec visioconférence, café et déjeuner de travail.|12人私人会议室，配备视频会议设施，提供早咖啡及商务午餐。
car|A chauffeur meets you in arrivals. Request a sedan for two at least 24 hours ahead.|يستقبلك سائق في صالة الوصول. اطلب سيارة لشخصين قبل ٢٤ ساعة على الأقل.|Votre chauffeur vous attend aux arrivées. Demandez une berline pour deux au moins 24 h avant.|司机在到达大厅接机。请至少提前24小时预约双人轿车。
sea|Follow the palms to a shaded cabana. The beach and infinity pool open from sunrise to sunset.|اتبع النخيل إلى مظلة خاصة. الشاطئ والمسبح مفتوحان من الشروق إلى الغروب.|Suivez les palmiers jusqu’à votre cabane. Plage et piscine ouvertes du lever au coucher du soleil.|沿棕榈小径前往凉亭。海滩和无边泳池从日出开放至日落。
`.trim().split('\n').map(line=>{const [key,...values]=line.split('|');return [key,values]}))
