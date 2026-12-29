// Данные для фотографий блюд
const dishDetails = {
  // Блюда с фото
  "АССОРТИ БРУСКЕТТ, КРУАССАН": {
    photo: "/images/dishes/41.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БАТАТ ФРИ, ТЁРТЫЙ ПАРМЕЗАН": {
    photo: "/images/dishes/43.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БАТАТ, ДЗАДЗИКИ, ЛИМОН": {
    photo: "/images/dishes/47.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БИФШТЕКС, ТОЛЧЁНЫЙ КАРТОФЕЛЬ, ЛИМОННАЯ СМЕТАНА": {
    photo: "/images/dishes/59.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БРИОШЬ, РОСТБИФ, ЯЙЦО": {
    photo: "/images/dishes/13.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БРИСКЕТ, ЙОГУРТ, КАРТОФЕЛЬ": {
    photo: "/images/dishes/60.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БУРГЕР ГОВЯДИНА, РУККОЛА, ГОРГОНЗОЛА": {
    photo: "/images/dishes/64.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ГРЕЧЕСКИЙ САЛАТ": {
    photo: "/images/dishes/51.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЗАПЕЧЁННЫЕ ПЕРЦЫ, СОУС ТОННАТО": {
    photo: "/images/dishes/50.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЗЕЛЁНЫЙ САЛАТ, ЛОСОСЬ, ПАРМЕЗАН": {
    photo: "/images/dishes/52.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЗЕЛЁНЫЙ САЛАТ, ТУНЕЦ, ЯЙЦО": {
    photo: "/images/dishes/55.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЙОГУРТ, ЯГОДЫ, МИНДАЛЬ": {
    photo: "/images/dishes/20.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КРАБ, СТРАЧАТЕЛЛА, ТОМАТ": {
    photo: "/images/dishes/53.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КРЕВЕТКИ, КАРТОФЕЛЬ, ПЕСТО": {
    photo: "/images/dishes/57.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КРЕВЕТКИ, АВОКАДО, ТОМАТ": {
    photo: "/images/dishes/1.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КРОКЕТЫ БАТАТ, ЛОСОСЬ, ТОМАТ": {
    photo: "/images/dishes/3.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КРОКЕТЫ КРАБ, КЛУБНИКА, ТОМАТ": {
    photo: "/images/dishes/КРОКЕТЫ-КРАБ-КЛУБНИКА-ТОМАТ.png",
    composition: "Состав будет добавлен позже"
  },
  "КРУАССАН, ИНДЕЙКА, СКРЭМБЛ": {
    photo: "/images/dishes/17.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КРУАССАН, ЛОСОСЬ, КРЕМ-ЧИЗ, АВОКАДО": {
    photo: "/images/dishes/16.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КРУАССАН, ТРЮФЕЛЬ, СТРАЧАТЕЛЛА, ТОМАТ": {
    photo: "/images/dishes/18.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЛОСОСЬ НА ГРИЛЕ, ПЮРЕ ИЗ ЦВЕТНОЙ КАПУСТЫ": {
    photo: "/images/dishes/62.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЛОСОСЬ ПОД ШУБОЙ": {
    photo: "/images/dishes/LOSOS-POD-SHUBOJ.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЛОСОСЬ, ПАРМЕЗАН": {
    photo: "/images/dishes/37.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЛЬНЯНОЙ ХЛЕБ, КРАБ, СТРАЧАТЕЛЛА": {
    photo: "/images/dishes/LINYANOY-HLEB-KRAB-STRAHATELLA.webp",
    composition: "Состав будет добавлен позже"
  },
  "МОЦАРЕЛЛА, МЁД, ТРЮФЕЛЬНОЕ МАСЛО": {
    photo: "/images/dishes/44.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ОВСЯНАЯ КАША, ГОЛУБИКА, БАНАН": {
    photo: "/images/dishes/11.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ОЛАДЬИ ИЗ ЦУКИНИ, ЛОСОСЬ, СТРАЧАТЕЛЛА": {
    photo: "/images/dishes/6.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ОПАЛЁННЫЙ ТУНЕЦ, ГУАКАМОЛЕ, ТОМАТ": {
    photo: "/images/dishes/48.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ОРЗО, КРЕВЕТКИ, ТРЮФЕЛЬ": {
    photo: "/images/dishes/61.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ПАНИНИ, ПАСТРАМИ, ТОМАТ, ГАУДА": {
    photo: "/images/dishes/15.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ПАСТА ТОРТИЛЬОНИ, ГОВЯЖЬИ ЩЁЧКИ, УСТРИЧНЫЙ СОУС": {
    photo: "/images/dishes/66.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ПАСТРАМИ, ХАШБРАУН, ТОМАТ": {
    photo: "/images/dishes/2.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ПЕППЕРОНИ": {
    photo: "/images/dishes/39.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "РИСОВАЯ КАША, ГОЛУБИКА, ГРАНОЛА": {
    photo: "/images/dishes/12.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "РОСТБИФ, СОУС ТОННАТО": {
    photo: "/images/dishes/РОСТБИФ-СОУС-ТОННАТО.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "САЛАТ РОСТБИФ, КАРТОФЕЛЬ, ПЕЧЁНЫЙ БАКЛАЖАН": {
    photo: "/images/dishes/56.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "САЛАТ С УТИНОЙ ГРУДКОЙ, ПЕРСИК": {
    photo: "/images/dishes/SALAT-S-UTINOJ-GRUDKOJ-PERSIK.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СВЁКЛА, ТРЮФЕЛЬ, ФИСТАШКА": {
    photo: "/images/dishes/46.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СПАГЕТТИ ИЗ ЦУКИНИ, КРЕВЕТКИ, ТОМАТ": {
    photo: "/images/dishes/63.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СЫРНИКИ, МУСС ИЗ ВАРЁНОЙ СГУЩЕНКИ": {
    photo: "/images/dishes/19.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СЫРНЫЙ КРЕМ-СУП, ИНДЕЙКА": {
    photo: "/images/dishes/35.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ТАРТАР ТУНЕЦ, КЛУБНИКА, ГРАНАТ": {
    photo: "/images/dishes/45.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ТЫКВЕННЫЙ КРЕМ-СУП, ЛОСОСЬ": {
    photo: "/images/dishes/34.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "УТИНАЯ ГРУДКА, РАТАТУЙ, МЁД": {
    photo: "/images/dishes/UTINAYA-GRUDKA-RATATUJ-MED.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ФРИ, ПАРМЕЗАН, ТРЮФЕЛЬ": {
    photo: "/images/dishes/42.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЦУКИНИ, ТОМАТ, КРЕМ-ЧИЗ": {
    photo: "/images/dishes/54.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЦЫПЛЕНОК, ПЕСТО, ТОМАТ": {
    photo: "/images/dishes/38.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЧЕСНОЧНЫЕ КРЕВЕТКИ, ГУАКАМОЛЕ": {
    photo: "/images/dishes/49.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЧЕТЫРЕ СЫРА": {
    photo: "/images/dishes/40.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ШАКШУКА, КРЕМ-ЧИЗ, ЗАПЕЧЁННЫЙ ПЕРЕЦ": {
    photo: "/images/dishes/7.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ОЛИВЬЕ КРАБ / БРИСКЕТ, ПЮРЕ ИЗ ЗЕЛЕНОГО ГОРОШКА, КРАСНАЯ ИКРА": {
    photo: "/images/dishes/OLIVE-KRAB-BRISKET-PURE-IZ-ZELENOGO-GOROSHKA-KRASNAYA-IKRA.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ГЛАЗУНЬЯ": {
    photo: "/images/dishes/67.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СКРЭМБЛ": {
    photo: "/images/dishes/68.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ОМЛЕТ": {
    photo: "/images/dishes/69.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КУРИНЫЙ БУЛЬОН, ОРЗО": {
    photo: "/images/dishes/33.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ГОВЯЖЬИ ЩЁКИ, ОРЗО, ШПИНАТ": {
    photo: "/images/dishes/58.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КРУАССАН / БЛИНЫ, КРАСНАЯ ИКРА, МАСЛО С ТРАВАМИ": {
    photos: [
      "/images/dishes/KRUSSAN-KRASNAYA-IKRA-MASLO-S-TRAVAMI.jpg",
      "/images/dishes/BLINY-KRASNAYA-IKRA-MASLO-S-TRAVAMI.jpg"
    ],
    composition: "Состав будет добавлен позже"
  },
  "ФРАНЦУЗСКИЙ ОМЛЕТ, ИНДЕЙКА": {
    photo: "/images/dishes/10.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СКРЭМБЛ, КРЕВЕТКИ, ЗАПЕЧЁННЫЙ ПЕРЕЦ, ОЛИВКИ": {
    photo: "/images/dishes/8.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СКРЭМБЛ, ТРЮФЕЛЬ, СТРАЧАТЕЛЛА": {
    photo: "/images/dishes/9.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КАЦУ-СЭНДВИЧ, ЦЫПЛЁНОК, ТОМАТ": {
    photo: "/images/dishes/14.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЗЕЛЁНЫЙ САЛАТ, АВОКАДО, БОБЫ": {
    photo: "/images/dishes/ZELENIY-SALAT-AVOKADO-BOBI.JPG",
    composition: "Состав будет добавлен позже"
  },
  "ШНИЦЕЛЬ, РОМАНО, ЦЕЗАРЬ, ПАРМЕЗАН": {
    photo: "/images/dishes/65.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ТОСТ, КРЕВЕТКИ, АВОКАДО, ЧЕРРИ": {
    photo: "/images/dishes/TOST-KREVETKI.JPG",
    composition: "Состав будет добавлен позже"
  },
  "ЛЕПЁШКА РОТИ, ЛОСОСЬ, ЛИМОН": {
    photo: "/images/dishes/5.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БУРРАТА, ЗАПЕЧЁННЫЙ ПЕРЕЦ, ТОМАТ": {
    photo: "/images/dishes/BURRATA-ZAPECHENIY-PEREC-TOMAT.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЗАПЕЧЁННЫЙ РАМИРО, ЛИМОННЫЙ КРЕМ-ЧИЗ, СОУС ТОННАТО": {
    photo: "/images/dishes/ZAPECHENIY-RAMIRO.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "АРБУЗ, ФЕТА, ТАРХУН": {
    photo: "/images/dishes/ARBUZ-FETA.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ОКРОШКА, РОСТБИФ, ЛИМОННАЯ СМЕТАНА": {
    photo: "/images/dishes/OKROSHKA.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ГАСПАЧО, РАКОВЫЕ ШЕЙКИ, БАЗИЛИК": {
    photo: "/images/dishes/GASPACHO.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КРОКЕТЫ КРАБ, КЛУБНИКА, ТОМАТ": {
    photo: "/images/dishes/KROKETI-KRAB-KLUBNIKA-TOMAT.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЗЕЛЁНАЯ ГРЕЧА, СВЁКЛА, ТОМАТ, ЯЙЦО": {
    photo: "/images/dishes/4.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ХРУСТЯЩИЙ БАКЛАЖАН, ТОМАТЫ, ФЕТА": {
    photo: "/images/dishes/21.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ВИТЕЛЛО ТОННАТО": {
    photo: "/images/dishes/22.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СМЭШ-КАРТОФЕЛЬ, КРАСНАЯ ИКРА": {
    photo: "/images/dishes/23.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЗЕЛЁНЫЙ САЛАТ, КРЕВЕТКИ, ГРЕЙПФРУТ": {
    photo: "/images/dishes/24.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ФИЛЕ СИБАСА, ЦУКИНИ, ЗАПЕЧЁННЫЙ ПЕРЕЦ": {
    photo: "/images/dishes/26.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ТЁПЛЫЕ ОЛИВКИ, РОЗМАРИН, ЧЕСНОК": {
    photo: "/images/dishes/27.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "КОЛОТЫЙ ПАРМЕЗАН, ВАРЕНЬЕ ИЗ ИНЖИРА": {
    photo: "/images/dishes/28.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ТАРТИН, КРАСНАЯ ИКРА": {
    photo: "/images/dishes/29.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БРИОШЬ, ПЕЧЁНЫЙ ПЕРЕЦ, АНЧОУС": {
    photo: "/images/dishes/30.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ХРУСТЯЩИЙ ТАРТИН, ПРОШУТТО": {
    photo: "/images/dishes/31.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БУРГУНДСКИЕ УЛИТКИ": {
    photo: "/images/dishes/32.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ТИГРОВЫЕ КРЕВЕТКИ, БЕЛОЕ ВИНО, ЧЕРРИ": {
    photo: "/images/dishes/25.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЧЁРНЫЙ ТРЮФЕЛЬ, ПАРМЕЗАН": {
    photo: "/images/dishes/36.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "НЬОККИ С МОРЕПРОДУКТАМИ, ЧИЛИ, ПАРМЕЗАН": {
    photo: "/images/dishes/70.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЗЕЛЁНЫЙ САЛАТ, ТУНЕЦ, БЕЙБИ-КАРТОФЕЛЬ": {
    photo: "/images/dishes/71.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ЛЕПЁШКА РОТИ, РВАНАЯ ГОВЯДИНА, МАРИНОВАННЫЙ ЛУК": {
    photo: "/images/dishes/72.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СЭНДВИЧ БРИОШЬ, РВАНАЯ ГОВЯДИНА, КАРАМЕЛЕЗИРОВАНННЫЙ ЛУК": {
    photo: "/images/dishes/73.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "УТИНАЯ ГРУДКА, КРЕМ-ПЮРЕ ИЗ СЕЛЬДЕРЕЯ": {
    photo: "/images/dishes/74.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ФИЛЕ СИБАСА, ЦУКИНИ, ТОМАТЫ ЧЕРРИ": {
    photo: "/images/dishes/75.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "МИМОЗА, ЛОСОСЬ СЛАБОЙ СОЛИ, КРАСНАЯ ИКРА": {
    photo: "/images/dishes/76.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "СУП С МОРЕПРОДУКТАМИ": {
    photo: "/images/dishes/77.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ПАСТА ТОРТИЛЬОНИ, РВАНАЯ ГОВЯДИНА, ТОМАТНАЯ САЛЬСА": {
    photo: "/images/dishes/78.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "БЕФСТРОГАНОВ, РВАНАЯ ГОВЯДИНА, СМЭШ-КАРТОФЕЛЬ": {
    photo: "/images/dishes/79.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ПАСТА ЛИНГВИНИ, КРАБ, ЧИЛИ": {
    photo: "/images/dishes/80.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "ОЛИВЬЕ ГОВЯДИНА | КРАБ": {
    photo: "/images/dishes/81.jpeg",
    composition: "Состав будет добавлен позже"
  },
  "САЛАТ С УТИНОЙ ГРУДКОЙ, ГРУША, ГРАНАТ": {
    photo: "/images/dishes/82.jpeg",
    composition: "Состав будет добавлен позже"
  },
};

export function getDishDetails(dishName) {
  if (!dishName) {
    return getDefaultDetails();
  }
  
  const upperDishName = dishName.toUpperCase().trim();
  
  // Точное совпадение
  if (dishDetails[upperDishName]) {
    const details = dishDetails[upperDishName];
    
    // Если есть массив photos, преобразуем в совместимую структуру
    if (details.photos && Array.isArray(details.photos)) {
      return {
        photo: details.photos[0], // первое фото для совместимости
        photos: details.photos,   // полный массив для нового компонента
        composition: details.composition
      };
    }
    
    // Если есть одиночное photo, оставляем как есть
    return details;
  }
  
  // Если не нашли, возвращаем заглушку
  return getDefaultDetails(dishName);
}

// Функция для создания SVG-заглушки
function getDefaultDetails(dishName = '') {
  const displayName = dishName.length > 30 ? dishName.substring(0, 30) + '...' : dishName;
  
  return {
    photo: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill="#f8f4ea"/>
        <rect x="20" y="20" width="360" height="260" rx="12" fill="#e8dcc9" stroke="#b08d57" stroke-width="2"/>
        <text x="200" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#8b6b4d">
          Фото скоро будет
        </text>
        <text x="200" y="160" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#8b6b4d" opacity="0.7">
          ${displayName}
        </text>
        <circle cx="200" cy="210" r="30" fill="#b08d57" opacity="0.1"/>
        <text x="200" y="215" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#8b6b4d">🍽️</text>
      </svg>
    `)}`,
    composition: "Состав будет добавлен позже"
  };
}

export default dishDetails;