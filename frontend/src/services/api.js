// МОК-ДАННЫЕ
const mockMenuData = [
  // ============ ЕДА ============
  
  // ЗАВТРАКИ НА ВЕСЬ ДЕНЬ 
  {
    id: 1, name: "КРЕВЕТКИ, АВОКАДО, ТОМАТ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "790 р", options: null, isAddon: false,
    composition: "Креветки, гуакамоле, авокадо, оливковое масло, чесночное масло, салат из томатов с петрушкой, скрэмбл"
  },
  {
    id: 2, name: "ПАСТРАМИ, ХАШБРАУН, ТОМАТ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "750 р", options: null, isAddon: false,
    composition: "Пастрами говядина, котлеты хашбраун (картофель, кукурузный крахмал, масло подсолнечное, паприка, чёрный перец, соль), салат из томатов с петрушкой, гуакамоле, шпинат"
  },
  {
    id: 3, name: "КРОКЕТЫ БАТАТ, ЛОСОСЬ, ТОМАТ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "790 р", options: null, isAddon: false,
    composition: "Крокеты из батата, пармезан, моцарелла, фета, панировочные сухари, слабосолёный лосось, романо, редис, гуакамоле, салат из томатов с петрушкой"
  },
  {
    id: 4, name: "ЗЕЛЁНАЯ ГРЕЧА, СВЁКЛА, ТОМАТ, ЯЙЦО",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "690 р", options: null, isAddon: false,
    composition: "Зелёная греча, томаты, свёкла отварная, авокадо, яйцо куриное, пармезан, тыквенные семечки, петрушка, соль, перец чёрный, оливковое масло"
  },
  {
    id: 5, name: "ЛЕПЁШКА РОТИ, ЛОСОСЬ, ЛИМОН",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "990 р", options: null, isAddon: false,
    composition: "Лепёшка роти, лосось слабой соли, крем-чиз, укроп, лук, лимон"
  },
  {
    id: 6, name: "ОЛАДЬИ ИЗ ЦУКИНИ, ЛОСОСЬ, СТРАЧАТЕЛЛА",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "790 р", options: null, isAddon: false,
    composition: "Цукини, мука, яйцо, соль, перец, лосось, страчателла, лук сибулет, петрушка, зелёное масло (растительное масло, шпинат, петрушка)"
  },
  {
    id: 7, name: "ШАКШУКА, КРЕМ-ЧИЗ, ЗАПЕЧЁННЫЙ ПЕРЕЦ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "770 р", options: null, isAddon: false,
    composition: "Шакшука из 3 яиц, крем-чиз, запеченный перец, томатная сальса, зеленый лук, тартин подсушенный"
  },
  {
    id: 8, name: "СКРЭМБЛ, КРЕВЕТКИ, ЗАПЕЧЁННЫЙ ПЕРЕЦ, ОЛИВКИ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "790 р", options: null, isAddon: false,
    composition: "Скрэмбл, креветки, перец рамиро, пармезан, оливки каламата, микс зелени"
  },
  {
    id: 9, name: "СКРЭМБЛ, ТРЮФЕЛЬ, СТРАЧАТЕЛЛА",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "730 р", options: null, isAddon: false,
    composition: "Скрэмбл, трюфель, страчателла, трюфельное масло, зелень"
  },
  {
    id: 10, name: "ФРАНЦУЗСКИЙ ОМЛЕТ, ИНДЕЙКА",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "690 р", options: null, isAddon: false,
    composition: "Яйца, соль, перец, пастрами индейка, гауда, романо, редис, томаты с петрушкой, греческая заправка"
  },
  {
    id: 11, name: "ОВСЯНАЯ КАША, ГОЛУБИКА, БАНАН",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "450 р", options: null, isAddon: false,
    composition: "Овсяные хлопья, молоко, ванильный сахар, банан, голубика"
  },
  {
    id: 12, name: "РИСОВАЯ КАША, ГОЛУБИКА, ГРАНОЛА",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "480 р", options: null, isAddon: false,
    composition: "Рис, молоко, ванильный сахар, гранола (изюм, фундук, миндаль, овсяные хлопья, мед), голубика"
  },
  {
    id: 13, name: "СЭНДВИЧ БРИОШЬ, РВАНАЯ ГОВЯДИНА, КАРАМЕЛЕЗИРОВАНННЫЙ ЛУК",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "890 р", options: null, isAddon: false,
    composition: "Бриошь, бургерный соус, рваная говядина, луковое варенье, моцарелла, релиш"
  },
  {
    id: 14, name: "КАЦУ-СЭНДВИЧ, ЦЫПЛЁНОК, ТОМАТ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "790 р", options: null, isAddon: false,
    composition: "Шницель, микс зелени, томат, сладкий чили, бриошь"
  },
  {
    id: 15, name: "ПАНИНИ, ПАСТРАМИ, ТОМАТ, ГАУДА",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "590 р", options: null, isAddon: false,
    composition: "Панини, соус сэндвичный (горчица зернистая, майонез, кетчуп), гауда, пастрами говядина, томаты"
  },
  {
    id: 16, name: "КРУАССАН, ЛОСОСЬ, КРЕМ-ЧИЗ, АВОКАДО",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "630 р", options: null, isAddon: false,
    composition: "Круассан, крем-чиз, гуакамоле, авокадо, масло чесночное, лимонный фреш, соль, перец, лосось с/с, руккола"
  },
  {
    id: 17, name: "КРУАССАН, ИНДЕЙКА, СКРЭМБЛ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "650 р", options: null, isAddon: false,
    composition: "Круассан, пастрами индейка, соус бургерный (майонез, соус кимчи), романо, запечённый перец рамиро, скрэмбл, сливочное масло, пармезан"
  },
  {
    id: 18, name: "КРУАССАН, ТРЮФЕЛЬ, СТРАЧАТЕЛЛА, ТОМАТ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "590 р", options: null, isAddon: false,
    composition: "Круассан, страчателла, томат, трюфельная паста"
  },
  {
    id: 19, name: "СЫРНИКИ, МУСС ИЗ ВАРЁНОЙ СГУЩЕНКИ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "630 р", options: null, isAddon: false,
    composition: "Сырники подаем с муссом из вареной сгущенки, посыпаем лепестками миндаля и голубикой"
  },
  {
    id: 20, name: "ЙОГУРТ, ЯГОДЫ, МИНДАЛЬ",
    description: "", priceInfo: "", category: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    mainCategory: "Еда", subCategory: "ЗАВТРАКИ НА ВЕСЬ ДЕНЬ",
    volumeInfo: null, basePrice: "490 р", options: null, isAddon: false,
    composition: "Греческий йогурт, малиновое варенье, цедра лайма, голубика, миндаль"
  },
  

  // СПЕШЛ 
  {
    id: 21, name: "СМЭШ-КАРТОФЕЛЬ, КРАСНАЯ ИКРА",
    description: "", priceInfo: "", category: "СПЕШЛ",
    mainCategory: "Еда", subCategory: "СПЕШЛ",
    volumeInfo: null, basePrice: "1090 р", options: null, isAddon: false,
    composition: "Картофель беби, сливочный крем (cremette, сливки 33%, сливочное масло мягкое, лимонный сок, соль), красная икра, укроп"
  },
  {
    id: 22, name: "ТАРТИН, КРАСНАЯ ИКРА",
    description: "", priceInfo: "", category: "СПЕШЛ",
    mainCategory: "Еда", subCategory: "СПЕШЛ",
    volumeInfo: null, basePrice: "950 р", options: null, isAddon: false,
    composition: "Тартин, сливочное масло, красная икра"
  },
  {
    id: 23, name: "МИМОЗА, ЛОСОСЬ СЛАБОЙ СОЛИ, КРАСНАЯ ИКРА",
    description: "", priceInfo: "", category: "СПЕШЛ",
    mainCategory: "Еда", subCategory: "СПЕШЛ",
    volumeInfo: null, basePrice: "990 р", options: null, isAddon: false,
    composition: "Лосось слабой соли, яйцо, майонез японский, картофель, морковь, икра"
  },
  {
    id: 24, name: "ОЛИВЬЕ ГОВЯДИНА | КРАБ",
    description: "", priceInfo: "", category: "СПЕШЛ",
    mainCategory: "Еда", subCategory: "СПЕШЛ",
    volumeInfo: null, basePrice: "850 | 890 р", options: null, isAddon: false,
    composition: "Рваная говядина | краб , картофель, морковь, горошек зеленый, огурцы маринованные, японский майонез, укроп, яйцо"
  },
  {
    id: 25, name: "САЛАТ С УТИНОЙ ГРУДКОЙ, ГРУША, ГРАНАТ",
    description: "", priceInfo: "", category: "СПЕШЛ",
    mainCategory: "Еда", subCategory: "СПЕШЛ",
    volumeInfo: null, basePrice: "950 р", options: null, isAddon: false,
    composition: "Микс салата, груша, зерна граната, дор блю, филе утиной грудки, кедровые орехи, медово-горчичная заправка"
  },
  {
    id: 26, name: "ЛЕПЁШКА РОТИ, РВАНАЯ ГОВЯДИНА, МАРИНОВАННЫЙ ЛУК",
    description: "", priceInfo: "", category: "СПЕШЛ",
    mainCategory: "Еда", subCategory: "СПЕШЛ",
    volumeInfo: null, basePrice: "990 р", options: null, isAddon: false,
    composition: "Лепешка роти, томатная сальса, рваная говядина, маринованный лук, бургерный соус, зеленый лук"
  },
  {
    id: 27, name: "УТИНАЯ ГРУДКА, КРЕМ-ПЮРЕ ИЗ СЕЛЬДЕРЕЯ",
    description: "", priceInfo: "", category: "СПЕШЛ",
    mainCategory: "Еда", subCategory: "СПЕШЛ",
    volumeInfo: null, basePrice: "1090 р", options: null, isAddon: false,
    composition: "Филе утиной грудки, крем-пюре из сельдерея, апельсиновый демигласс, микс салата, оливковое масло"
  },
  {
    id: 28, name: "ПАСТА ЛИНГВИНИ, КРАБ, ЧИЛИ",
    description: "", priceInfo: "", category: "СПЕШЛ",
    mainCategory: "Еда", subCategory: "СПЕШЛ",
    volumeInfo: null, basePrice: "990 р", options: null, isAddon: false,
    composition: "Паста лингвини, краб, сливочное масло, чили, чесночное масло, петрушка, фреш лимона, цедра лимона"
  },
  {
    id: 29, name: "НЬОККИ С МОРЕПРОДУКТАМИ, ЧИЛИ, ПАРМЕЗАН",
    description: "", priceInfo: "", category: "СПЕШЛ",
    mainCategory: "Еда", subCategory: "СПЕШЛ",
    volumeInfo: null, basePrice: "890 р", options: null, isAddon: false,
    composition: "Картофельные ньокки, креветки, кальмар, пармезан, чили , масло чесночное, масло сливочное, петрушка"
  },
  

  // К ВИНУ
  {
    id: 30, name: "ТЁПЛЫЕ ОЛИВКИ, РОЗМАРИН, ЧЕСНОК",
    description: "", priceInfo: "", category: "К ВИНУ",
    mainCategory: "Еда", subCategory: "К ВИНУ",
    volumeInfo: null, basePrice: "490 р", options: null, isAddon: false,
    composition: "Зелёные оливки, оливки каламата, розмарин, тимьян, чеснок, оливковое масло"
  },
  {
    id: 31, name: "КОЛОТЫЙ ПАРМЕЗАН, ВАРЕНЬЕ ИЗ ИНЖИРА",
    description: "", priceInfo: "", category: "К ВИНУ",
    mainCategory: "Еда", subCategory: "К ВИНУ",
    volumeInfo: null, basePrice: "590 р", options: null, isAddon: false,
    composition: "Пармезан, варенье из инжира, дроблёная фисташка, клубника, голубика"
  },
  {
    id: 32, name: "БРИОШЬ, ПЕЧЁНЫЙ ПЕРЕЦ, АНЧОУС",
    description: "", priceInfo: "", category: "К ВИНУ",
    mainCategory: "Еда", subCategory: "К ВИНУ",
    volumeInfo: null, basePrice: "590 р", options: null, isAddon: false,
    composition: "Бриошь, сливочное масло, страчателла, анчоус, перец печёный, сибулет"
  },
  {
    id: 33, name: "БУРГУНДСКИЕ УЛИТКИ",
    description: "", priceInfo: "", category: "К ВИНУ",
    mainCategory: "Еда", subCategory: "К ВИНУ",
    volumeInfo: null, basePrice: "750 р", options: null, isAddon: false,
    composition: "Улитки, тартин"
  },

  // СУПЫ 
  {
    id: 34, name: "КУРИНЫЙ БУЛЬОН, ОРЗО",
    description: "", priceInfo: "", category: "СУПЫ",
    mainCategory: "Еда", subCategory: "СУПЫ",
    volumeInfo: null, basePrice: "450 р", options: null, isAddon: false,
    composition: "Куриный бульон, куриная грудка, орзо, отварное яйцо, укроп, соль"
  },
  {
    id: 35, name: "ТЫКВЕННЫЙ КРЕМ-СУП, ЛОСОСЬ",
    description: "", priceInfo: "", category: "СУПЫ",
    mainCategory: "Еда", subCategory: "СУПЫ",
    volumeInfo: null, basePrice: "590 р", options: null, isAddon: false,
    composition: "Тыква, репчатый лук, морковь, масло растительное, масло чесночное, мёд, сливки 33%, лосось с/с, тыквенные семечки, руккола, оливковое масло, соль"
  },
  {
    id: 36, name: "СЫРНЫЙ КРЕМ-СУП, ИНДЕЙКА",
    description: "", priceInfo: "", category: "СУПЫ",
    mainCategory: "Еда", subCategory: "СУПЫ",
    volumeInfo: null, basePrice: "630 р", options: null, isAddon: false,
    composition: "Картофель, лук, чеснок, морковь, куриный бульон, гауда, плавленный сыр, соль, перец, фета крамбл, чили масло, пастрами индейка, гренки из тартина"
  },
  {
    id: 37, name: "СУП С МОРЕПРОДУКТАМИ",
    description: "", priceInfo: "", category: "СУПЫ",
    mainCategory: "Еда", subCategory: "СУПЫ",
    volumeInfo: null, basePrice: "990 р", options: null, isAddon: false,
    composition: "Пряный суп на томатной сальсе. Добавляем сибас, лосось, креветки, кальмар, пасту Орзо, лимонный фреш, чили масло, оливку зеленую"
  },

  // РИМСКАЯ ПИЦЦА 
  {
    id: 38, name: "ЛОСОСЬ, ПАРМЕЗАН",
    description: "", priceInfo: "", category: "РИМСКАЯ ПИЦЦА",
    mainCategory: "Еда", subCategory: "РИМСКАЯ ПИЦЦА",
    volumeInfo: null, basePrice: "1390 р", options: null, isAddon: false,
    composition: "Основа, красная икра, руккола, пармезан, лосось, сливки, моцарелла"
  },
  {
    id: 39, name: "ЦЫПЛЕНОК, ПЕСТО, ТОМАТ",
    description: "", priceInfo: "", category: "РИМСКАЯ ПИЦЦА",
    mainCategory: "Еда", subCategory: "РИМСКАЯ ПИЦЦА",
    volumeInfo: null, basePrice: "1100 р", options: null, isAddon: false,
    composition: "Основа, томат, перец рамиро, цыпленок, сливки, пармезан, моцарелла, песто"
  },
  {
    id: 40, name: "ПЕППЕРОНИ",
    description: "", priceInfo: "", category: "РИМСКАЯ ПИЦЦА",
    mainCategory: "Еда", subCategory: "РИМСКАЯ ПИЦЦА",
    volumeInfo: null, basePrice: "890 р", options: null, isAddon: false,
    composition: "Основа, пепперони, лук ялтинский, моцарелла, соус томатный, сибулет"
  },
  {
    id: 41, name: "ЧЕТЫРЕ СЫРА",
    description: "", priceInfo: "", category: "РИМСКАЯ ПИЦЦА",
    mainCategory: "Еда", subCategory: "РИМСКАЯ ПИЦЦА",
    volumeInfo: null, basePrice: "1190 р", options: null, isAddon: false,
    composition: "Основа, сливки 33%, дор блю, пармезан, моцарелла"
  },

  // ЗАКУСКИ 
  {
    id: 42, name: "АССОРТИ БРУСКЕТТ, КРУАССАН",
    description: "", priceInfo: "", category: "ЗАКУСКИ",
    mainCategory: "Еда", subCategory: "ЗАКУСКИ",
    volumeInfo: null, basePrice: "1090 р", options: null, isAddon: false,
    composition: "Круассан, гуакамоле-киви, краб, крем-чиз, лосось с/с, соус бургерный, пастрами говядина, гуакамоле, креветки, руккола, крем-бальзамик"
  },
  {
    id: 43, name: "ФРИ, ПАРМЕЗАН, ТРЮФЕЛЬ",
    description: "", priceInfo: "", category: "ЗАКУСКИ",
    mainCategory: "Еда", subCategory: "ЗАКУСКИ",
    volumeInfo: null, basePrice: "390 р", options: null, isAddon: false,
    composition: "Картофель фри, тёртый пармезан, соль, трюфельное масло"
  },
  {
    id: 44, name: "БАТАТ ФРИ, ТЁРТЫЙ ПАРМЕЗАН",
    description: "", priceInfo: "", category: "ЗАКУСКИ",
    mainCategory: "Еда", subCategory: "ЗАКУСКИ",
    volumeInfo: null, basePrice: "450 р", options: null, isAddon: false,
    composition: "Батат-фри, пармезан"
  },
  {
    id: 45, name: "МОЦАРЕЛЛА, МЁД, ТРЮФЕЛЬНОЕ МАСЛО",
    description: "", priceInfo: "", category: "ЗАКУСКИ",
    mainCategory: "Еда", subCategory: "ЗАКУСКИ",
    volumeInfo: null, basePrice: "450 р", options: null, isAddon: false,
    composition: "Палочки моцареллы, панировка, мёд, трюфельное масло"
  },
  {
    id: 46, name: "ХРУСТЯЩИЙ БАКЛАЖАН, ТОМАТЫ, ФЕТА",
    description: "", priceInfo: "", category: "ЗАКУСКИ",
    mainCategory: "Еда", subCategory: "ЗАКУСКИ",
    volumeInfo: null, basePrice: "750 р", options: null, isAddon: false,
    composition: "Обжаренный баклажан в панировке, салат из томатов с оливковым маслом и петрушкой, тертая фета"
  },
  {
    id: 47, name: "БАТАТ, ДЗАДЗИКИ, ЛИМОН",
    description: "", priceInfo: "", category: "ЗАКУСКИ",
    mainCategory: "Еда", subCategory: "ЗАКУСКИ",
    volumeInfo: null, basePrice: "650 р", options: null, isAddon: false,
    composition: "Крокеты из батата с сыром, дзадзики (огурец, лимонный сок, йогурт греческий, сметана, масло чили, лук зеленый, оливковое масло, соль, черный перец, чеснок), цедра лимона"
  },
  {
    id: 48, name: "ТИГРОВЫЕ КРЕВЕТКИ, БЕЛОЕ ВИНО, ЧЕРРИ",
    description: "", priceInfo: "", category: "ЗАКУСКИ",
    mainCategory: "Еда", subCategory: "ЗАКУСКИ",
    volumeInfo: null, basePrice: "990 р", options: null, isAddon: false,
    composition: "Тигровые креветки, томаты черри, оливковое масло, чеснок, сливочое масло, белое вино, куриный бульон, петрушка, тартин"
  },
  {
    id: 49, name: "ЧЕСНОЧНЫЕ КРЕВЕТКИ, ГУАКАМОЛЕ",
    description: "", priceInfo: "", category: "ЗАКУСКИ",
    mainCategory: "Еда", subCategory: "ЗАКУСКИ",
    volumeInfo: null, basePrice: "690 р", options: null, isAddon: false,
    composition: "Креветки, чеснок, оливковое масло, гуакамоле, лайм, чёрный перец"
  },

  // САЛАТЫ 
  {
    id: 50, name: "ГРЕЧЕСКИЙ САЛАТ",
    description: "", priceInfo: "", category: "САЛАТЫ",
    mainCategory: "Еда", subCategory: "САЛАТЫ",
    volumeInfo: null, basePrice: "690 | 1090 р", options: null, isAddon: false,
    composition: "Томаты, очищенные огурцы, красный перец рамиро, маринованный красный лук, уксус винный белый, сахар, крамбл из сыра фета, гренки из тартина, укроп, каперсы, оливки каламата, заправка (оливковое масло, фреш лимона, уксус винный белый, орегано сухой, чеснок запечённый, мёд цветочный, горчица столовая)"
  },
  {
    id: 51, name: "ЗЕЛЁНЫЙ САЛАТ, ЛОСОСЬ, ПАРМЕЗАН",
    description: "", priceInfo: "", category: "САЛАТЫ",
    mainCategory: "Еда", subCategory: "САЛАТЫ",
    volumeInfo: null, basePrice: "690 р", options: null, isAddon: false,
    composition: "Романо, шпинат, огурец, редис, лосось с/с, тёртый пармезан, ореховая заправка"
  },
  {
    id: 52, name: "КРАБ, СТРАЧАТЕЛЛА, ТОМАТ",
    description: "", priceInfo: "", category: "САЛАТЫ",
    mainCategory: "Еда", subCategory: "САЛАТЫ",
    volumeInfo: null, basePrice: "950 р", options: null, isAddon: false,
    composition: "Романо, руккола, томат, страчателла, краб, песто, зелёное масло"
  },
  {
    id: 53, name: "ЦУКИНИ, ТОМАТ, КРЕМ-ЧИЗ",
    description: "", priceInfo: "", category: "САЛАТЫ",
    mainCategory: "Еда", subCategory: "САЛАТЫ",
    volumeInfo: null, basePrice: "650 р", options: null, isAddon: false,
    composition: "Цукини, кукурузный крахмал, томат, крем-чиз, соус чили-манго, соус сладкий чили, кунжут, руккола"
  },
  {
    id: 54, name: "ЗЕЛЁНЫЙ САЛАТ, КРЕВЕТКИ, ГРЕЙПФРУТ",
    description: "", priceInfo: "", category: "САЛАТЫ",
    mainCategory: "Еда", subCategory: "САЛАТЫ",
    volumeInfo: null, basePrice: "850 р", options: null, isAddon: false,
    composition: "Тигровые креветки, руккола, шпинат, фрилис, авокадо, томаты черри, грейпфрут, цитрусовый соус (оливковое масло, апельсиновый сок, лимонный сок, мёд, горчица дижонская, соль, чёрный перец), шичими"
  },
  {
    id: 55, name: "ЗЕЛЁНЫЙ САЛАТ, ТУНЕЦ, БЕЙБИ-КАРТОФЕЛЬ",
    description: "", priceInfo: "", category: "САЛАТЫ",
    mainCategory: "Еда", subCategory: "САЛАТЫ",
    volumeInfo: null, basePrice: "750 р", options: null, isAddon: false,
    composition: "Микс салата, бейби картофель , лук маринованный, яйцо, томаты черри, лук, тунец консервированный, оливки каламата, медово-горчичная заправка"
  },

  // НА ГОРЯЧЕЕ 
  {
    id: 56, name: "КРЕВЕТКИ, КАРТОФЕЛЬ, ПЕСТО",
    description: "", priceInfo: "", category: "НА ГОРЯЧЕЕ",
    mainCategory: "Еда", subCategory: "НА ГОРЯЧЕЕ",
    volumeInfo: null, basePrice: "870 р", options: null, isAddon: false,
    composition: "Креветки, чесночное масло, сливки 33%, пармезан, песто, бейби картофель, чеснок гранулированный, орегано, укроп, соль, перец"
  },
  {
    id: 57, name: "БИФШТЕКС, ТОЛЧЁНЫЙ КАРТОФЕЛЬ, ЛИМОННАЯ СМЕТАНА",
    description: "", priceInfo: "", category: "НА ГОРЯЧЕЕ",
    mainCategory: "Еда", subCategory: "НА ГОРЯЧЕЕ",
    volumeInfo: null, basePrice: "890 р", options: null, isAddon: false,
    composition: "Бифштекс, фета, картофель бейби отварной, сливочное масло, петрушка, укроп, лук сибулет, цедра лайма, лимонная сметана, карамелизированный лук, зелёное масло, чеснок"
  },
  {
    id: 58, name: "ЛОСОСЬ НА ГРИЛЕ, ПЮРЕ ИЗ ЦВЕТНОЙ КАПУСТЫ",
    description: "", priceInfo: "", category: "НА ГОРЯЧЕЕ",
    mainCategory: "Еда", subCategory: "НА ГОРЯЧЕЕ",
    volumeInfo: null, basePrice: "1250 р", options: null, isAddon: false,
    composition: "Лосось, цедра лайма, оливковое масло, соль, перец, пюре цветная капуста (цветная капуста, сливочное масло, молоко, сливки 10%), сибулет, медово-горчичный дрессинг (зернистая горчица, оливковое масло, сок лайма, мёд, соль)"
  },
  {
    id: 59, name: "ФИЛЕ СИБАСА, ЦУКИНИ, ТОМАТЫ ЧЕРРИ",
    description: "", priceInfo: "", category: "НА ГОРЯЧЕЕ",
    mainCategory: "Еда", subCategory: "НА ГОРЯЧЕЕ",
    volumeInfo: null, basePrice: "1190 р", options: null, isAddon: false,
    composition: "Филе сибаса, цукини, шпинат, чеснок, соус из запечённого перца (перец запечённый, чеснок, лимонный сок, винный уксус красный, соль, сахар, оливковое масло), лимонная цедра, растительное / оливковое масло, соль, чёрный перец"
  },
  {
    id: 60, name: "СПАГЕТТИ ИЗ ЦУКИНИ, КРЕВЕТКИ, ТОМАТ",
    description: "", priceInfo: "", category: "НА ГОРЯЧЕЕ",
    mainCategory: "Еда", subCategory: "НА ГОРЯЧЕЕ",
    volumeInfo: null, basePrice: "870 р", options: null, isAddon: false,
    composition: "Растительное масло, чеснок, сливочное масло, креветки, конкассе черри, спагетти из цукини, пармезан, петрушка, вода"
  },
  {
    id: 61, name: "БУРГЕР ГОВЯДИНА, РУККОЛА, ГОРГОНЗОЛА",
    description: "", priceInfo: "", category: "НА ГОРЯЧЕЕ",
    mainCategory: "Еда", subCategory: "НА ГОРЯЧЕЕ",
    volumeInfo: null, basePrice: "790 р", options: null, isAddon: false,
    composition: "Булочка для бургера, бургерный соус, котлета говяжья, луковый мармелад, релиш, дорблю"
  },
  {
    id: 62, name: "ШНИЦЕЛЬ, РОМАНО, ЦЕЗАРЬ, ПАРМЕЗАН",
    description: "", priceInfo: "", category: "НА ГОРЯЧЕЕ",
    mainCategory: "Еда", subCategory: "НА ГОРЯЧЕЕ",
    volumeInfo: null, basePrice: "890 р", options: null, isAddon: false,
    composition: "Куриный шницель, романо, айсберг, пармезан, соус цезарь"
  },
  {
    id: 63, name: "БЕФСТРОГАНОВ, РВАНАЯ ГОВЯДИНА, СМЭШ-КАРТОФЕЛЬ",
    description: "", priceInfo: "", category: "НА ГОРЯЧЕЕ",
    mainCategory: "Еда", subCategory: "НА ГОРЯЧЕЕ",
    volumeInfo: null, basePrice: "970 р", options: null, isAddon: false,
    composition: "Смэш-картофель, сливочное масло, луковый мармелад, шампиньоны, рваная говядина, сливки, огурцы маринованные, лук фри"
  },
  {
    id: 64, name: "ПАСТА ТОРТИЛЬОНИ, РВАНАЯ ГОВЯДИНА, ТОМАТНАЯ САЛЬСА",
    description: "", priceInfo: "", category: "НА ГОРЯЧЕЕ",
    mainCategory: "Еда", subCategory: "НА ГОРЯЧЕЕ",
    volumeInfo: null, basePrice: "990 р", options: null, isAddon: false,
    composition: "Паста тортильони, томатная сальса, сливочное масло, рваная говядина, пармезан"
  }
];

console.log('✅ Загружены мок-данные: ' + mockMenuData.length + ' блюд');

// СЕРВИС ДЛЯ РАБОТЫ С МЕНЮ
export const menuService = {
  async getDishes() {
    return mockMenuData;
  },
  
  async getAll() {
    return this.getDishes();
  },
  
  async getRecommended() {
    const dishes = await this.getDishes();
    return dishes.slice(0, 3);
  },
  
  async getByCategory(category) {
    const dishes = await this.getDishes();
    return dishes.filter(dish => 
      dish.subCategory === category || 
      dish.mainCategory === category
    );
  }
};

export default {
  menuService
};