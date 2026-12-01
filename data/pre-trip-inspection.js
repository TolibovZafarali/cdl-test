export const INSPECTION_SECTIONS = [
  {
    "id": "air-brake-system",
    "titleUz": "Ҳаво тормозлари тизими",
    "titleEn": "Air brake system",
    "page": 1,
    "items": [
      {
        "id": "abs-lamps",
        "labelUz": "ABS чироқлари",
        "labelEn": "ABS lights",
        "en": "KEY ON -ABS LIGHTS ON AND OFF ON TRAILER, ON DASH",
        "pron": "КЕЙ ОН - АБС ЛАЙТС ОН ЭНД ОФ ОН ТРЕЛЕР, ОН ДАШ",
        "uz": "ЗАМОКНИ ОЧАМИЗ – ABS ЧИРОҚЛАРИ ТРЕЙЛЕР ВА ДАШБОАРДА ЁНАДИ ВА ЎЧАДИ"
      },
      {
        "id": "start-engine-build-air",
        "labelUz": "Двигателни ишга тушириш",
        "labelEn": "Start engine",
        "en": "START ENGINE AND BUILD AIR PRESSURE 120-140 PSI",
        "pron": "СТАРТ ЭНЖИН ЭНД БУИЛД ЭЙР ПРЕШШР 120-140 ПиЭсАй",
        "uz": "ЎТ ОЛДИРАМИЗ ВА ҲАВО БОСИМИНИ 120 ДАН 140 PSI ГАЧА ТЎЛДИРАМИЗ",
        "priorId": "governor-cut-out"
      },
      {
        "id": "governor-cut-out",
        "labelUz": "Ҳаво йиғиш тўхтайдиган босим",
        "labelEn": "Governor cut off",
        "en": "GOVERNOR CUT OFF BETWEEN 120-140 PSI\nTRUCK SNEEZES 130 (135,140,145.....) PSI",
        "pron": "ГОВЕРНОР КАТ ОФ БЕТВИН 120-140 ПиЭсАй\nТРАК СНАЙЗЕС 130 (135,140,145....) ПиЭсАй",
        "uz": "120 ВА 140 PSI ОРАЛИҒИДА АВТОМАТИК ҲАВО ТЎХТАТИШ ТИЗИМИ ИШЛАЙДИ\nТРАК 130(135,140,145...) ДА ҲАВО ЙИҒИШНИ ТЎХТАТДИ"
      },
      {
        "id": "engine-off-key-on",
        "labelUz": "Двигателни ўчириш",
        "labelEn": "Turn off engine",
        "en": "TURN OFF ENGINE -- KEY ON",
        "pron": "ТУРН ОФ ЭНЖИН -- КЕЙ ОН.",
        "uz": "МАТОРНИ ЎЧИРАМИЗ ВА ЗАМОКНИ ОЧАМИЗ",
        "priorId": "applied-leakage"
      },
      {
        "id": "applied-leakage",
        "labelUz": "Бир дақиқалик текширув",
        "labelEn": "One-minute pressure check",
        "en": "PUSH BRAKE PEDAL , PUSH BUTTONS WAIT 1 MINUTE,\nAIR PRESSURE DROPS NO MORE THAN 4 PSI (EXAMINER PLEASE TIME ME).\nAIR PRESSURE DROPS NO MORE THAN 4 PSI",
        "pron": "ПУШ БРЕК ПИДАЛ ПУШ БАТТОНС, ВЭЙТ 1 МИНУТ, АИР ПРЕШШУР ДРОПС НО МОРЕ ЗЭН 4 ПиЭсАй (ЭКЗАМАЙНР ПЛИЗ ТАЙМ МИ).\nАИР ПРЕШШР ДРОПС НО МОРЕ ЗЭН 4 ПиЭсАй",
        "uz": "ТОРМОЗ ПЕДАЛИНИ БОСИБ, ПАРКИНГ ТУГМАЛАРИНИ КИРҒИЗАМИЗ\n1 МИНУТ КУТАМИЗ, ҲАВО БОСИМИ 4 PSI ДАН КЎП ТУШМАСЛИГИ КЕРАК,\n(ЭГЗАМИНАТОР ИЛТИМОС ВАҚТНИ ТЕКШИРИНГ)\nҲАВО БОСИМИ 4 PSI ДАН КЎП ТУШМАЯПДИ"
      },
      {
        "id": "low-air-warning",
        "labelUz": "Огоҳлантирувчи чироқлар ва овоз",
        "labelEn": "Warning lights and buzzer",
        "en": "BEFORE 60 PSI WARNING LIGHTS , BUZZER TURN ON AND START PUMPING BRAKE PEDAL.\nAT 60 (55,50,45....) PSI WARNING LIGHTS, BUZZER ON.",
        "pron": "БЕФОР 60 ПиЭсАй ВАРНИНГ ЛАЙТС ЭНД БАЗЗР ТУРН ОН ЭНД СТАРТ ПАМПИНГ БРЕК ПЕДАЛ.\nЭТ 60 (55,50,45....) ПиЭсАй ВАРНИНГ ЛАЙТС ЭНД БАЗЗР ОН.",
        "uz": "60 PSI ДАН ОЛДИН ОГОХЛАНТИРУВЧИ ЧИРОҚЛАР ВА ЧИЙИЛДОҚ ОВОЗ ЁНАДИ ВА ТОРМОЗНИ КАЧАТ ҚИЛИШНИ БОШЛАЙМИЗ\n60 PSI ДА ОГОҲЛАНТИРУВЧИ ЧИРОҚЛАР ВА ЧИЙИЛДОҚ ОВОЗ ЁНДИ"
      },
      {
        "id": "protection-valves",
        "labelUz": "Тормоз тугмаларининг чиқиши",
        "labelEn": "Brake buttons pop out",
        "en": "BETWEEN 40 AND 20 PSI BRAKE BUTTONS POP OUT.\nBRAKE BUTTONS OUT 30 (25,20,15 .....) PSI --- START ENGINE",
        "pron": "БЕТВИН 40 ЭНД 20 ПиЭсАй БРЕК БАТТОНС ПОП ОУТ.\nБРЕК БАТТОНС ОУТ 30 (25,20,15....) ПиЭсАй Э СТАРТ ЭНЖИН",
        "uz": "40 ДАН 20 PSI ОРАСИДА ТОРМОЗ ТУГМАЛАРИ ОТИЛИБ ЧИҚАДИ\n30 PSI ДА ТОРМОЗ ТУГМАЛАРИ ОТИЛИБ ЧИҚДИ ВА ЎТ ОЛДИРАМИЗ"
      },
      {
        "id": "rebuild-air",
        "labelUz": "Ҳаво босимини қайта тўлдириш",
        "labelEn": "Build air pressure",
        "en": "BUILD AIR PRESSURE 120-140 PSI ....... TRUCK SNEEZES 130 (135,140,145.....) PSI",
        "pron": "БУИЛД ЭЙР ПРЕШШР 120-140 ПиЭсАй .......ТРАК СНАЙЗЕС 130 (135,140,145....)ПиЭсАй",
        "uz": "ҲАВО БОСИМИНИ 120 ДАН 140 PSI ГАЧА ТЎЛДИРАМИЗ"
      }
    ]
  },
  {
    "id": "brake-holding-stopping",
    "titleUz": "Тягач ва тиркама тормозларини синаш",
    "titleEn": "Parking brakes and service brake",
    "page": 1,
    "items": [
      {
        "id": "trailer-parking-brake",
        "labelUz": "Тиркаманинг тўхтаб туриш тормози",
        "labelEn": "Trailer parking brake",
        "en": "CHECK TRAILER BRAKE\nPUSH YELLOW BUTTON\nPUT TRUCK DRIVE\nTRUCK AND TRAILER DON'T MOVE\nRETURN YELLOW",
        "pron": "ЧЕК ТРЕЛЛЕР БРЕК\nПУШ ЙЕЛЛОВ БАТОН\nПУТ ТРАК ДРАЙВ\nТРАК ЭНД ТРЕЛЕР ДОНТ МУВ\nРЕТУРН ЙЕЛЛОВ",
        "uz": "ТРЕЙЛЕР ПАРКИНГ ТОРМОЗИНИ ТЕКШИРАМИЗ\nСАРИҚ ТУГМАНИ КИРҒИЗАМИЗ\nТРАКНИ D ГА ЎТҚАЗАМИЗ\nСЕКИН ҲАРАКАТЛАНАМИЗ\nТРАК ВА ТРЕЙЛЕР ҚЎЗҒАЛМАДИ\nТРЕЙЛЕР ТОРМОЗЛАРИ ИШЛАЯБДИ\nТРАКНИ НЕТРАЛГА ҚАЙТАРАМИЗ\nСАРИҚ ТУГМАНИ ҚАЙТАРАМИЗ"
      },
      {
        "id": "tractor-parking-brake",
        "labelUz": "Тягачнинг тўхтаб туриш тормози",
        "labelEn": "Truck parking brake",
        "en": "CHECK TRUCK BRAKE\nPUSH RED BUTTON\nPUT TRUCK DRIVE\nTRUCK AND TRAILER DONT MOVE\nRETURN RED",
        "pron": "ЧЕК ТРАК БРЕК\nПУШ РЕД БАТТОН\nПУТ ТРАК ДРАЙВ\nТРАК ЭНД ТРАЙЛЕР ДОНТ МУВ\nРЕТУРН РЕД",
        "uz": "ТРАК ПАРКИНГ ТОРМОЗЛАРИНИ ТЕКШИРАМИЗ\nҚИЗИЛ ТУГМАНИ КИРҒИЗАМИЗ\nТРАКНИ D ГА ЎТҚАЗАМИЗ\nСЕКИН ҲАРАКАТЛАНАМИЗ\nТРАК ВА ТРЕЙЛЕР ҚЎЗҒАЛМАДИ\nТРАК ТОРМОЗЛАРИ ИШЛАЯБДИ\nТРАКНИ НЕТРАЛГА ҚАЙТАРАМИЗ\nҚИЗИЛ ТУГМАНИ ҚАЙТАРАМИЗ"
      },
      {
        "id": "service-brake",
        "labelUz": "Ишчи тормоз",
        "labelEn": "Service brake",
        "en": "CHECK SERVICE BRAKE\nPUSH BOTH BUTTONS\nPUT TRUCK DRIVE\nMOVE SLOWLY PUSH BREAK PEDAL\nTRUCK AND TRAILER STOP\nNO PULING TO ONE SIDE\nRETURN BOTH BUTTONS",
        "pron": "ЧЕК СЕРВИС БРЕК\nПУШ БОЗ БАТТОНС\nПУТ ТРАК ДРАЙВ\nМУВ СЛОВЛЙ ПУШ БРЕК ПИДАЛ\nТРАК,ЭНД ТРАЙЛЕР СТОП.\nНО ПУЛИНГ ТО ВОН САЙД\nРЕТУРН БОЗ БАТТОНС",
        "uz": "СЕРВИС ТОРМОЗИНИ ТЕКШИРАМИЗ\nИККАЛА ТУГМАЛАРНИ КИРҒАЗАМИЗ,\nТРАКНИ D ГА ЎТҚАЗАМИЗ СЕКИН ҲАРАКАТЛАНАМИЗ ,ТОРМОЗНИ БОСАМИЗ\nТРАК ВА ТРЕЙЛЕР ТЎХТАДИ,\nБИР ТОМОНГА ТОРТМАЯБДИ,\nСЕРВИС ТОРМОЗ ИШЛАЯБДИ,\nИККАЛА ПАРКИНГ ТУГМАЛАРИНИ ҚАЙТАРАМИЗ"
      }
    ]
  },
  {
    "id": "cab-equipment",
    "titleUz": "Фавқулодда ҳолат жиҳозлари",
    "titleEn": "Emergency equipment",
    "page": 1,
    "items": [
      {
        "id": "cab-fire-extinguisher",
        "labelUz": "Ўт ўчиргич",
        "labelEn": "Fire extinguisher",
        "en": "FIRE EXTINGUISHER - securely mounted fully charged",
        "pron": "ФАЙР ЭКСТИНГУШЕР - секьюрли маунтед, фули чарджд,",
        "uz": "ФАВҚУЛОТДА ҲОЛАТ ЖИҲОЗЛАРИ ЎТ ЎЧИРУВЧИ МОСЛАМА – МАҲКАМЛАНГАН, СТИКЕР ЯНГИЛАНГАН ВА ТЎЛДИРИЛГАН"
      },
      {
        "id": "cab-triangles-fuses",
        "labelUz": "Сақлагичлар ва учбурчаклар",
        "labelEn": "Fuses and triangles",
        "en": "I HAVE SPARE FUSES AND THREE REFLECTIVE TRIANGLES",
        "pron": "АЙ ХЭВ СПЭР ФЬЮЗЕС ЭНД СРИ РИФЛЕКТИВ ТРАЙЭНГЛЗ",
        "uz": "3 ТА НУР ҚАЙТАРУВЧИ ТРИУГОЛНИКЛАР – МАҲКАМЛАНГАН\nҚЎШИМЧА ПРИДАХРАНИТЕЛЛАР – ЯХШИ ҲОЛАТДА"
      }
    ]
  },
  {
    "id": "cab-controls",
    "titleUz": "Кабинадаги асбоблар",
    "titleEn": "In-cab checks",
    "page": 1,
    "items": [
      {
        "id": "cab-def-gauge",
        "labelUz": "DEF кўрсаткичи",
        "labelEn": "DEF gauge",
        "en": "INDICATORS\nD.E.F GAUGE - working properly",
        "pron": "ИНДИКЕТОРС\nД.И.Ф ГЭЙЖ - воркинг проперлй",
        "uz": "DEF ДАТЧИК - ТЎҒРИ ИШЛАЯБДИ"
      },
      {
        "id": "cab-left-turn",
        "labelUz": "Чап бурилиш кўрсаткичи",
        "labelEn": "Left turn signal",
        "en": "LEFT TURN SIGNAL - work",
        "pron": "ЛЕФТ ТУРН СИГНАЛ - ворк",
        "uz": "ЧАП БУРИЛИШ ЧИРОҚЛАРИ - ИШЛАЯБДИ",
        "priorId": "cab-light-controls"
      },
      {
        "id": "cab-right-turn",
        "labelUz": "Ўнг бурилиш кўрсаткичи",
        "labelEn": "Right turn signal",
        "en": "RIGHT TURN SIGNAL - work",
        "pron": "РАЙТ ТУРН СИГНАЛ - ворк",
        "uz": "ЎНГ БУРИЛИШ ЧИРОҚЛАРИ – ИШЛАЯБДИ",
        "priorId": "cab-light-controls"
      },
      {
        "id": "cab-flashers",
        "labelUz": "Авария чироқлари",
        "labelEn": "Four-way flasher",
        "en": "FOUR WAY FLASHER - work",
        "pron": "ФОР ВЭЙ ФЛЕШЕР - ворк",
        "uz": "АВАРЕЙКА ЧИРОҚЛАРИ – ИШЛАЯБДИ",
        "priorId": "cab-light-controls"
      },
      {
        "id": "cab-upper-clearance",
        "labelUz": "Тепа габарит чироқлари",
        "labelEn": "Upper clearance lights",
        "en": "UPPER CLEARANCE LIGHTS - work",
        "pron": "АПЕР КЛИАРЕНС ЛАЙТС - ворк",
        "uz": "ТЕПА ГАБАРИД ЧИРОҚЛАРИ – ИШЛАЯБДИ",
        "priorId": "cab-light-controls"
      },
      {
        "id": "cab-low-beam",
        "labelUz": "Яқин ёруғлик",
        "labelEn": "Low beam",
        "en": "LOW BEAM - work",
        "pron": "ЛОВ БИМ - ворк",
        "uz": "БЛИЖНИЙ ЧИРОҚЛАРИ – ИШЛАЯБДИ",
        "priorId": "cab-light-controls"
      },
      {
        "id": "cab-high-beam",
        "labelUz": "Узоқ ёруғлик",
        "labelEn": "High beam",
        "en": "HIGH BEAM - work",
        "pron": "ХАЙ БИМ - ворк",
        "uz": "ДАЛНИЙ ЧИРОҚЛАРИ – ИШЛАЯБДИ",
        "priorId": "cab-light-controls"
      },
      {
        "id": "cab-city-horn",
        "labelUz": "Шаҳар сигнали",
        "labelEn": "City horn",
        "en": "CITY HORN - work",
        "pron": "СИТИ ХОРН - ворк",
        "uz": "ШАҲАР СИГНАЛИ – ИШЛАЯБДИ",
        "priorId": "cab-horns"
      },
      {
        "id": "cab-highway-horn",
        "labelUz": "Трасса сигнали",
        "labelEn": "Highway horn",
        "en": "HIGHWAY HORN - work",
        "pron": "ХАЙВЭЙ ХОРН - ворк",
        "uz": "ШАҲАР ТАШҚАРИ СИГНАЛИ – ИШЛАЯБДИ",
        "priorId": "cab-horns"
      },
      {
        "id": "cab-heater",
        "labelUz": "Иситкич",
        "labelEn": "Heater",
        "en": "HEATER - work",
        "pron": "ХИТР - ворк",
        "uz": "ПЕЧКА – ИШЛАЯБДИ",
        "priorId": "cab-heater-defroster"
      },
      {
        "id": "cab-defroster",
        "labelUz": "Олд ойнага ҳаво бериш",
        "labelEn": "Defroster",
        "en": "DEFROSTER - work",
        "pron": "ДЕФРОСТР - ворк",
        "uz": "ОЛД ОЙНА ҲАВО ПУФЛАШ ВЕНТИЛЯТОРИ – ИШЛАЯБДИ",
        "priorId": "cab-heater-defroster"
      },
      {
        "id": "cab-wiper-washer-switch",
        "labelUz": "Тозалагич ва ювгич калити",
        "labelEn": "Wiper and washer switch",
        "en": "WIPER AND WASHER - switch working properly",
        "pron": "ВАЙПЕР ЭНД ВАШЕР - свитч воркинг проперлй",
        "uz": "ДВОРНИКЛАР ВА СУВ СЕПУВЧИ – ТЎҒРИ ИШЛАЯБДИ",
        "priorId": "cab-wipers-washers"
      },
      {
        "id": "cab-windshield",
        "labelUz": "Олд ойна",
        "labelEn": "Windshield",
        "en": "WINDSHIELD - securely mounted no cracked no illegal stickers",
        "pron": "ВИНШЕЛД -секьюрли маунтед, но кракед, но иллегал стикерс",
        "uz": "ЛАБАВОЙ – МАҲКАМЛАНГАН, ЁРИЛМАГАН, СИНМАГАН ВА ОРТИҚЧА СТИКЕРЛАР ЙЎҚ",
        "priorId": "cab-windshield-mirrors"
      },
      {
        "id": "cab-wipers",
        "labelUz": "Ойна тозалагичлар",
        "labelEn": "Wipers",
        "en": "WIPERS - securely mounted not cracked, no dry rot",
        "pron": "ВАЙПЕРС -секьюрли маунтед, нат крэкд, но драй рот",
        "uz": "ДВОРНИКЛАР – МАҲКАМЛАНГАН, СИНМАГАН, РЕЗИНАСИ ЯХШИ ҲОЛАТДА",
        "priorId": "cab-wipers-washers"
      },
      {
        "id": "cab-mirrors",
        "labelUz": "Кўзгулар",
        "labelEn": "Mirrors",
        "en": "MIRRORS -securely mounted not cracked , adjusted to me",
        "pron": "МИРРОРС -секьюрли маунтед,нат крэкд, эджастед ту ми",
        "uz": "БАКАВОЙЛАР – СИНМАГАН, ЁРИЛМАГАН, ҲАЙДОВЧИГА ТЎҒИРЛАНГАН",
        "priorId": "cab-windshield-mirrors"
      }
    ]
  },
  {
    "id": "external-lights",
    "titleUz": "Ташқи чироқлар",
    "titleEn": "External lights",
    "page": 1,
    "items": [
      {
        "id": "external-examiner",
        "labelUz": "Имтиҳон олувчидан ёрдам сўраш",
        "labelEn": "Ask the examiner for help",
        "en": "EXAMINER PLEASE HELP ME CHECK MY EXTERNAL LIGHTS",
        "pron": "ЭКЗАМАЙНР ПЛИЗ ХЕЛП МЕ ЧЕК МАЙ ЭКСТЕРНАЛ ЛАЙТС",
        "uz": "ЭГЗАМИНАТОР ИЛТИМОС МЕНГА ТРАК ТАШҚИ ЧИРОҚЛАРИНИ ТЕКШИРИШГА ЁРДАМ БЕРИНГ",
        "priorId": "external-left-rear"
      },
      {
        "id": "external-left-rear",
        "labelUz": "Чап томон ва орқа қисм",
        "labelEn": "Left and back side",
        "en": "LEFT AND BACK SIDE - 1) Left turn signal 2) Right turn signal 3) Four way flasher,\n4) Brake signal 5) Cleareance light 6) Tail light",
        "pron": "ЛЕФТ ЭНД БЭК САЙД - 1) Лефт тюрн сигнал 2) Райт тёрн сигнал 3) Фор-вэй флэшер\n4) Брейк лайтс 5) Клиаренс лайт 6) тейл лайт",
        "uz": "ЧАП ВА ОРҚА ТАРАФ – 1) ЧАП БУРИЛИШ ЧИРОҚЛАРИ 2) ЎНГ БУРИЛИШ ЧИРОҚЛАРИ\n3) АВАРЕЙКА ЧИРОҚЛАРИ 4) ТОРМОЗ ЧИРОҚЛАРИ 5) ТЕПА ВА ОРҚА ГАБАРИД ЧИРОҚЛАРИ"
      },
      {
        "id": "external-right",
        "labelUz": "Ўнг томон",
        "labelEn": "Right side",
        "en": "CHECK RIGHT SIDE 1)Right turn signal 2) Four way flasher 3) Cleareance light",
        "pron": "ЧЕК РАЙТ САЙД 1) Райт тёрн сигнал 2) Фор-вэй флэшер 3) Клиаренс лайт",
        "uz": "ЭГЗАМИНАТОР ИЛТИМОС ЎНГ ТОМОН ЧИРОҚЛАРИНИ ТЕКШИРИШГА ЁРДАМ БЕРИНГ\n1) ЎНГ БУРИЛИШ ЧИРОҚЛАРИ 2) АВАРЕЙКА ЧИРОҚЛАРИ 5) ЎНГ ГАБАРИД ЧИРОҚЛАРИ"
      },
      {
        "id": "external-front",
        "labelUz": "Олд қисм",
        "labelEn": "Front side",
        "en": "FRONT SIDE - 1) Left turn signal 2)Right turn signal 3)Four way flasher 4) Cleareance light 5)Low beam 6)High beam",
        "pron": "ФРОНТ САЙД - 1)Лефт тюрн сигнал 2)Райт тюрн сигнал 3)Фор вай флашер 4) Клеринс лайт 5) Лов бим 6) Хай бим",
        "uz": "ОЛДИ ТАРАФ – 1) ЧАП БУРИЛИШ ЧИРОҚЛАРИ 2) ЎНГ БУРИЛИШ ЧИРОҚЛАРИ\n3) АВАРЕЙКА ЧИРОҚЛАР 4) ТЕПА ГАБАРИД ЧИРОҚЛАРИ 5) БЛИЖНИЙ ЧИРОҚЛАРИ\n6) ДАЛНИЙ ЧИРОҚЛАРИ"
      }
    ]
  },
  {
    "id": "front-passenger-side",
    "titleUz": "Тягачнинг олд қисми ва ён томонлари",
    "titleEn": "Front and sides of the tractor",
    "page": 1,
    "items": [
      {
        "id": "front-side-lights-reflectors",
        "labelUz": "Чироқлар ва нур қайтаргичлар",
        "labelEn": "Lights and reflectors",
        "en": "FRONT TRUCK AND BOTH SIDES\nALL MY LIGHTS AND REFLECTORS - properly mounted, NOT CRACKED NOT MISSING, PROPER COLOR",
        "pron": "ФРОНТ ТРАК ЭНД БОЗ САЙДС\nАЛ МАЙ ЛАЙТС ЭНД РЕФЛЕКТОРС - проперли маунтед, нат крэкд, но миссинг, пропер калор",
        "uz": "ТРАК ОЛД ТОМОНИ ВА ИККИ ЁН\nҲАММА ЧИРОҚЛАР ВА РЕФЛЕКТОРЛАР - ёрилмаган, синмаган отражател линзалари йўқолмаган тўғри рангда"
      },
      {
        "id": "passenger-side-hoses",
        "labelUz": "Йўловчи томонидаги шланглар",
        "labelEn": "Passenger-side hoses",
        "en": "PASSENGER SIDE\nALL HOSES - NO AIR LEAK OR FLUID LEAKS",
        "pron": "ПАСЕНЖЕР САЙД\nАЛ ХОСЕС - НО ЭЙР ЛЕК ОР ФЛУИД ЛИКС",
        "uz": "ПАСАЖИР ТОМОН\nҲАММА ШИЛАНГЛАР ВА СИМЛАР – мой ёки ҳаво қўйвормаяпди"
      }
    ]
  },
  {
    "id": "engine-fluids",
    "titleUz": "Двигатель бўлими",
    "titleEn": "Engine compartment",
    "page": 2,
    "items": [
      {
        "id": "engine-hoses",
        "labelUz": "Ҳайдовчи томонидаги шланглар",
        "labelEn": "All hoses",
        "en": "ALL HOSES - no air leaks or fluid leaks",
        "pron": "АЛ ҲОСЕС - НО ЭЙР ЛЕК ОР ФЛУИД ЛИКС",
        "uz": "ҲАММА ШИЛАНГЛАР ВА СИМЛАР – мой ёки ҳаво қўйвормаяпди"
      },
      {
        "id": "fluid-reservoirs",
        "labelUz": "Совитиш суюқлиги ва рул кучайтиргичи бачоклари",
        "labelEn": "Coolant tank and power steering reservoir",
        "en": "COOLANT TANK, POWER STEERING RESERVOIR - properly mounted, not cracked, no leaking, cap secured fluid on level",
        "pron": "КУЛАНТ ТАНК, ПОВЕР СТЕРИНГ РЕЗЕРВИОР- проперли моунтед, нот кракет, но лекинг, кап секюред, флуид он левел",
        "uz": "АНТИФРИЗ БАЧОГИ, МОЙ ЎЛЧАГИЧ, ГИДРАВЛИКА МОЙ БАЧОГИ - қопғоғи маҳкамланган, суюқлик нормада"
      },
      {
        "id": "oil-dipstick",
        "labelUz": "Мой ўлчагич",
        "labelEn": "Oil dipstick",
        "en": "OIL DEEPSTICK-PULL OUT, CLEAN, PUT BACK, PULL OUT, CHECK LEVEL, PUT BACK",
        "pron": "ОЙЛ ДИПСТИК – пул аут, клин, пут бэк, пул аут, чек левел, пут бэк",
        "uz": "МОЙ ЎЛЧАГИЧ – тортиб олинг, артинг, жойига қўйинг, яна тортиб олинг, мой сатҳини текширинг, жойига қўйинг."
      }
    ]
  },
  {
    "id": "steering",
    "titleUz": "Рул бошқаруви",
    "titleEn": "Steering system",
    "page": 2,
    "items": [
      {
        "id": "steering-free-play",
        "priorId": "steering-linkage",
        "labelUz": "Рул валининг эркин юриши",
        "labelEn": "Steering shaft play",
        "en": "STEERING SHAFT - not bent, no more than 10 degrees of play",
        "pron": "СТИРИНГ ШАФТ - нот бент, но мор зэн тен дигриз ов плей",
        "uz": "РУЛЛАВОЙ ЎҚ – ҚИШАЙМАГАН, 10 ГРАДУСДАН КЎП ЎЙНАМАЙДИ"
      },
      {
        "id": "steering-box",
        "labelUz": "Рул редуктори ва шланглари",
        "labelEn": "Gear box and hoses",
        "en": "GEAR BOX AND HOSES - properly mounted not cracked no leaking",
        "pron": "ГЕАР БОКС ЭНД ХОУЗЕС - проперли маунтед, нат крэкд, но ликинг",
        "uz": "РУЛЛАВОЙ КАЛОНКА - маҳкамланган, ёрилмаган ёки синмаган, оқмаяпти"
      },
      {
        "id": "steering-linkage",
        "labelUz": "Рул вали, ричаги ва тягалари",
        "labelEn": "Steering shaft and linkage",
        "en": "STEERING SHAFT, PITMAN ARM, DRAG LINK, TIE ROD - properly mounted not cracked no bent",
        "pron": "СТИРИНГ ШАФТ ПИТМАН АРМ, ДРАГ ЛИНК, ТАЙ РОД - проперли маунтед, нат крэкд, но бент",
        "uz": "ПИТМАН РИЧАГ, РУЛЛАВОЙ ТЯГА, РУЛЛАВОЙ РИЧАГ, ТЯГА - маҳкамланган, ёрилмаган, сурилмаган"
      },
      {
        "id": "steering-fasteners",
        "labelUz": "Тожсимон гайкалар ва шплинтлар",
        "labelEn": "Castle nuts and cotter pins",
        "en": "CASTLE NUTS AND COTTER PINS- not cracked, no missing",
        "pron": "КАСЛ НАТС АНД КАТТИР ПИНС - нот кракет, но миссинг",
        "uz": "ТОЖСИМОН ГАЙКАЛАР ВА ШПЛИНТЛАР – ёрилмаган, ҳаммаси жойида."
      }
    ]
  },
  {
    "id": "suspension-brakes",
    "titleUz": "Осма ва ғилдирак тормози",
    "titleEn": "Suspension and wheel brake",
    "page": 2,
    "items": [
      {
        "id": "spring-mounts",
        "priorId": "leaf-spring-assembly",
        "labelUz": "Олд ва орқа рессора таянчлари",
        "labelEn": "Front and rear spring mounts",
        "en": "SPRING MOUNTS FRONT AND BACK- properly mounted, not cracked, not bent",
        "pron": "СПРИНГ МОУНТС ФРОНТ ЭНД БЭК- проперли моунтед, нот кракет, нот бент",
        "uz": "КРИПЛЕНИЯ ПУРЖИН, РЕСОР, U БОЛТ, АМАРТИЗАТОР - маҳкамланган, ёрилмаган, сурилмаган, оқмаяпти"
      },
      {
        "id": "leaf-spring-assembly",
        "labelUz": "Рессора",
        "labelEn": "Leaf spring",
        "en": "LEAF SPRING- properly mounted, not cracked, not shifted",
        "pron": "ЛЕФ СПРИНГ- проперли моунтед, нот кракет, нот шифтед",
        "uz": "РЕССОРА – маҳкам ўрнатилган, ёрилмаган, сурилмаган."
      },
      {
        "id": "shock-absorber",
        "labelUz": "Амортизатор",
        "labelEn": "Shock absorber",
        "en": "SHOCK ABSORBER - properly mounted, not cracked, no leaking",
        "pron": "ШОК АБСОРБЕР - проперли маунтед, нат крэкд, но ликинг",
        "uz": "АМОРТИЗАТОР – маҳкам ўрнатилган, ёрилмаган, суюқлик оқмаяпти."
      },
      {
        "id": "wheel-brake-hose",
        "labelUz": "Тормоз шланги",
        "labelEn": "Brake hose",
        "en": "BREAK HOSE - properly mounted no cracked no leaking",
        "pron": "БРЕК ҲОУС - проперли маунтед, но крэкд, но ликинг",
        "uz": "ҲАВО ТОРМОЗ ШИЛАНГИ – маҳкамланган, дарс кетмаган, ҳаво оқмаябди"
      },
      {
        "id": "drum-linings",
        "labelUz": "Барабан ва колодкалар",
        "labelEn": "Drum and pads",
        "en": "DRUM AND PADS - properly mounted no cracked no oil or grease",
        "pron": "ДРАМ ЭНД ПЭДС - проперли маунтед, нат крэкд, но ойл ор грис",
        "uz": "БАРАБАН ВА КАЛОТКАЛАР – маҳкамланган, дарс кетмаган, ёғ йўқ"
      }
    ]
  },
  {
    "id": "wheel-tire",
    "titleUz": "Ғилдирак ва шина",
    "titleEn": "Wheel and tire",
    "page": 2,
    "items": [
      {
        "id": "steer-tire-tread",
        "labelUz": "Шина",
        "labelEn": "Tire",
        "en": "TIRE- properly mounted, no bulges, no cuts , tread depth at least 4/32",
        "pron": "ТАЙР - проперли маунтед, но бульджес, но катс, трэд депс эт лист 4/32",
        "uz": "БАЛОН – маҳкамланган, тешилмаган, ейиланмаган, тишлари амида 4/32"
      },
      {
        "id": "rim-and-lugs",
        "labelUz": "Ғилдирак диски",
        "labelEn": "Rims",
        "en": "RIMS - properly mounted, not cracked no illegal welds",
        "pron": "РИМС - проперли маунтед, нат крэкд, но иллигал велдс",
        "uz": "ДИСКА – маҳкамланган, дарс кетмаган, пайвандланмаган"
      },
      {
        "id": "lug-nuts",
        "priorId": "rim-and-lugs",
        "labelUz": "Ғилдирак гайкалари",
        "labelEn": "Lug nuts",
        "en": "LUG NUTS - properly mounted, no shininess, no rust trails",
        "pron": "ЛАГ НАТС - проперли маунтед, но шининесс, но раст трейлс",
        "uz": "ҒИЛДИРАК БОЛТЛАРИ – маҳкамланган, ейланмаган, занг излари йўқ"
      },
      {
        "id": "valve-pressure",
        "labelUz": "Шина вентили",
        "labelEn": "Air valve",
        "en": "AIR VALVE - properly mounted, not cracked, no leaking, i check with tyre pressure guage",
        "pron": "ЭЙР ВАЛВ - проперли маунтед, нат крэкд, но лекинг, ай чек уиз тайер прэшер гейдж",
        "uz": "САСОК – маҳкамланган, ҳаво, оқмаяпди, дарс кетмаган, босим ўлчагич билан текширилади"
      }
    ]
  },
  {
    "id": "cab-and-frames",
    "titleUz": "Кабина атрофи ва рамалар",
    "titleEn": "Cab exterior and frames",
    "page": 2,
    "items": [
      {
        "id": "cab-lights-and-mirrors",
        "labelUz": "Чироқлар ва нур қайтаргичлар",
        "labelEn": "Lights and reflectors",
        "en": "ALL MY LIGHTS AND REFLECTORS - properly mounted no cracked no missing proper color",
        "pron": "АЛ МАЙ ЛАЙТС ЭНД РЕФЛЕКТОРС - проперли маунтед, нат крэкд, но миссинг, пропер калор",
        "uz": "ҲАММА ЧИРОҚЛАР ВА НУР ҚАЙТАРУВЧИЛАР - ёрилмаган, синмаган отражател линзалари йўқолмаган тўғри рангда"
      },
      {
        "id": "cab-mirror",
        "labelUz": "Ён кўзгу",
        "labelEn": "Mirror",
        "en": "MIRROR - properly mounted not cracked no missing bolts",
        "pron": "МИРРОРС - проперли моунтед, нот кракед , но миссинг болтс",
        "uz": "БАКАВОЙЛАР – маҳкамланган, дарс кетмаган, синмаган, болтлари йўқолмаган",
        "priorId": "cab-lights-and-mirrors"
      },
      {
        "id": "battery-box",
        "labelUz": "Аккумулятор",
        "labelEn": "Battery",
        "en": "BATTERY - properly mounted no cracked no corrosion",
        "pron": "БАТРЙ - проперли моунтед, нат крэкд, но коррожн,",
        "uz": "БАТАРЕЯ ҚУТИСИ - маҳкамланган, зангламаган, суюқлиги оқмаган, симлари очилиб дарс кетмаган"
      },
      {
        "id": "def-fuel-tanks",
        "labelUz": "DEF ва ёқилғи баки",
        "labelEn": "DEF and fuel tank",
        "en": "D.E.F AND FUEL TANK - properly mounted no cracked no leaking cap secured",
        "pron": "Д.И.Ф ЭНД ФЮЛ ТЕНК - проперли маунтед, нат крэкд, но ликинг, кэп сикьюрд",
        "uz": "ДЕФ ВА ЁҚИЛҒИ БАЧОК – маҳкамланган, қопқоғи ёпиқ, оқмаган"
      },
      {
        "id": "tractor-trailer-frames",
        "labelUz": "Тягач рамаси",
        "labelEn": "Truck frame",
        "en": "TRUCK FRAME- not bent, no illegal welds",
        "pron": "ТРАК ФРЕЙМ - нот бент, но иллегал велдс",
        "uz": "ТРАК ВА ТРЕЙЛЕР РАМАСИ - дарс кетмаган, қишаймаган, пайвандланмаган"
      },
      {
        "id": "trailer-frame",
        "labelUz": "Тиркама рамаси",
        "labelEn": "Trailer frame",
        "en": "TRAILER FRAME - not bent, no illegal welds, no missing cross members, no holes on floor",
        "pron": "ТРЕЙЛЕР ФРЕЙМ - нот бент, но иллегал велдс, но мессинг крос мемберс, но холс он флур",
        "uz": "ТРЕЙЛЕР РАМАСИ - дарс кетмаган, қишаймаган, пайвандланмаган, кўндаланг тўсинлари жойида, полида тешик йўқ",
        "priorId": "tractor-trailer-frames"
      }
    ]
  },
  {
    "id": "coupling-connections",
    "titleUz": "Тягач ва тиркамани улаш",
    "titleEn": "Connections and coupling",
    "page": 2,
    "items": [
      {
        "id": "air-lines-glad-hands",
        "labelUz": "Ҳаво шланглари",
        "labelEn": "Air lines",
        "en": "AIR LINES: -truck and trailer properly mounted no cracked no leaking",
        "pron": "ЭЙР ЛАЙНС - ТРАК ЭНД ТРЕЙЛЕР проперли маунтед, нат крэкд, но ликинг",
        "uz": "ҲАВО ШИЛАНГЛАРИ – ҚИЗИЛ АВАРЕЙНИЙ, КЎК СЕРВИС - маҳкамланган, дарс кетмаган, ҳаво оқмаяпди"
      },
      {
        "id": "glad-hands",
        "labelUz": "Ҳаво шланги улагичлари",
        "labelEn": "Glad hands",
        "en": "GLAD HANDS - properly mounted no cracked no leaking, rubber seal in place",
        "pron": "ГЛАД ҲАНДС - проперли маунтед, нат крэкд, но ликин, раббир сил ин плейс",
        "uz": "ҲАВО ШИЛАНГ УШЛАГИЧЛАРИ - маҳкамланган, дарс кетмаган, ҳаво оқмаган",
        "priorId": "air-lines-glad-hands"
      },
      {
        "id": "electrical-cable",
        "labelUz": "Электр кабели",
        "labelEn": "Electrical cable",
        "en": "ELECTRICAL CABLE - truck and trailer properly mounted, not cracked or frayed, safety latch in place",
        "pron": "ЭЛЕКТРИКАЛ КАБЕЛ - ТРАК ЭНД ТРЕЙЛЕР проперли маунтед, нат крэкд ор фрейд, сафити леч ин плейс",
        "uz": "ЭЛЕКТРИК КАБЕЛ ЯШИЛ - маҳкамланган, дарс кетмаган, йиртилма ан, тўғри уланган"
      },
      {
        "id": "safety-latch",
        "labelUz": "Хавфсизлик тиргаки",
        "labelEn": "Safety latch",
        "en": "Safety latch - not cracked, not bent, locked",
        "pron": "Сафити леч - нат крэкд, нот бент, локд",
        "uz": "ҲАВСИЗЛИК ТИРГАКИ - дарс кетмаган, қишаймаган, қулфланган",
        "priorId": "coupling-release-handle"
      },
      {
        "id": "apron-fifth-wheel",
        "labelUz": "Тиркама плитаси",
        "labelEn": "Apron",
        "en": "APRON - properly mounted no cracked, no rust holes",
        "pron": "ЭПРОН - проперли маунтед, нат крэкд, но раст хоулс",
        "uz": "ТРЕЙЛЕР АПРОНИ - маҳкамланган, занглаб тешилмаган, дарс кетмаган, қишаймаган,"
      },
      {
        "id": "fifth-wheel",
        "labelUz": "Эгарли улаш қурилмаси",
        "labelEn": "Fifth wheel",
        "en": "FIFTH (5) WHEEL - properly mounted, not cracked, not broken, no gap between fifth wheel and apron",
        "pron": "ФИФС (5) ВИЛ - проперли маунтед, нат крэкд, нот брокин, но гэп битвин фифс вил энд эпрон",
        "uz": "5-ҒИЛДИРАК - маҳкамланган, дарс кетмаган, қишаймаган, плита ва апрон ўртасида бўш жой йўқ",
        "priorId": "apron-fifth-wheel"
      },
      {
        "id": "coupling-release-handle",
        "labelUz": "Қулфни бўшатиш дастаги",
        "labelEn": "Release handle",
        "en": "RELEASE HANDLE - properly mounted, not cracked, not bent, locked",
        "pron": "РЕЛИЗ ҲЭНДЛ - проперли маунтед, нат крэкд , нот бент, локд",
        "uz": "ОЧУВЧИ РУЧКА - маҳкамланган, дарс кетмаган, қишаймаган, қулфланган"
      },
      {
        "id": "kingpin-locking-jaws",
        "labelUz": "Шкворень ва қулф жағлари",
        "labelEn": "Kingpin and locking jaws",
        "en": "KINGPIN AND LOCKJAWS-properly mounted not cracked, not broken, lock jaws around kingpin",
        "pron": "КИНГ ПИН ЭНД ЛОК ЖОВС - проперлй моунтед, нот кракед , нот брокин, лок жовс эроунд кинг пин",
        "uz": "КИНГ ПИН - маҳкамланган, дарс кетмаган, қишаймаган. ҚУЛФ ЖАҒЛАРИ – кинг пин атрофидан ўралган, дарс кетмаган, қишаймаган"
      }
    ]
  },
  {
    "id": "trailer-exterior",
    "titleUz": "Тиркаманинг ён ва орқа томонлари",
    "titleEn": "Trailer sides and rear",
    "page": 2,
    "items": [
      {
        "id": "dot-reflective-tape",
        "labelUz": "Нур қайтарувчи тасма",
        "labelEn": "DOT tape",
        "en": "DOT TAPE - properly mounted, no cracked no pealing",
        "pron": "Ди О Ти ТЕЙП - проперлй моунтед, нат крэкд, нот пилинг",
        "uz": "НУР ҚАЙТАРУВЧИ ЛЕНТАЛАР ТРЕЙЛЕР ИККИ ЁНИ ВА ОРҚАСИ - маҳкамланган, дарс кетмаган, йўқолмаган"
      },
      {
        "id": "landing-gear",
        "labelUz": "Таянч оёқлари",
        "labelEn": "Landing gear",
        "en": "LANDING GEAR - not cracked< fully raised",
        "pron": "ЛЕНДИНГ ГЕАР - нат крэкд , фули рэйзд",
        "uz": "ЛЕНДИНГ ГЕАР - охиригача кўтарилган, маҳкамланган, дарс кетмаган, қишаймаган"
      },
      {
        "id": "landing-gear-handle",
        "labelUz": "Таянч оёқлари дастаги",
        "labelEn": "Handle",
        "en": "HANDLE- locked",
        "pron": "ХЕНДИЛ- локд",
        "uz": "Дастак - қулфланган",
        "priorId": "landing-gear"
      },
      {
        "id": "turning-clearance",
        "labelUz": "Таянч оёқлари ва лойтўсгич оралиғи",
        "labelEn": "Landing gear clearance",
        "en": "SAFE SPACE BETWEEN LANDING GEAR AND MUDFLAP",
        "pron": "СЭЙФ СПЭЙС БИТВИН ЛЭНДИНГ ГЭАР ЭНД МАДФЛАП",
        "uz": "ЛЕНДИНГ ГЕАР ВА МАДФЛАП ОРАСИДАГИ ХАВФСИЗ МАСОФА БОР"
      },
      {
        "id": "trailer-lights-reflectors",
        "labelUz": "Тиркама чироқлари ва нур қайтаргичлари",
        "labelEn": "Trailer lights and reflectors",
        "en": "ALL MY LIGHTS AND REFLECTORS - properly mounted no cracked no missing proper color",
        "pron": "АЛ МАЙ ЛАЙТС ЭНД РЕФЛЕКТОРС - проперли маунтед, нат крэкд, но миссинг, пропер калор",
        "uz": "ҲАММА ЧИРОҚЛАР ВА НУР ҚАЙТАРУВЧИЛАР - ёрилмаган, синмаган отражател линзалари йўқолмаган тўғри рангда"
      }
    ]
  }
];
