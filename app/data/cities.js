// Данные о городах, отелях и достопримечательностях
const CITIES_DATA = {
    moscow: {
        name: 'Москва',
        coords: [55.7558, 37.6173],
        airports: [
            { id: 'svo', name: 'Шереметьево', coords: [55.9726, 37.4146] },
            { id: 'dme', name: 'Домодедово', coords: [55.4103, 37.9027] },
            { id: 'vko', name: 'Внуково', coords: [55.5915, 37.2615] }
        ],
        stations: [
            { id: 'kazansky', name: 'Казанский вокзал', coords: [55.7740, 37.6564] },
            { id: 'leningradsky', name: 'Ленинградский вокзал', coords: [55.7767, 37.6556] },
            { id: 'kievsky', name: 'Киевский вокзал', coords: [55.7432, 37.5670] },
            { id: 'yaroslavsky', name: 'Ярославский вокзал', coords: [55.7765, 37.6570] },
            { id: 'belorussky', name: 'Белорусский вокзал', coords: [55.7760, 37.5810] },
            { id: 'savelovsky', name: 'Савёловский вокзал', coords: [55.7930, 37.5880] },
            { id: 'paveletsky', name: 'Павелецкий вокзал', coords: [55.7290, 37.6390] },
            { id: 'kursky', name: 'Курский вокзал', coords: [55.7570, 37.6610] },
            { id: 'rigsky', name: 'Рижский вокзал', coords: [55.7920, 37.6320] }
        ],
        hotels: [
            { id: 'h1', name: 'Националь', coords: [55.7570, 37.6160], price: 15000, rating: 4.8, address: 'ул. Моховая, 15/1' },
            { id: 'h2', name: 'Метрополь', coords: [55.7585, 37.6200], price: 12000, rating: 4.7, address: 'Театральный пр-д, 2' },
            { id: 'h3', name: 'Hilton Moscow Leningradskaya', coords: [55.7720, 37.6530], price: 9000, rating: 4.5, address: 'Каланчёвская ул., 21/40' },
            { id: 'h4', name: 'Измайлово Альфа', coords: [55.7880, 37.7510], price: 4000, rating: 4.2, address: 'Измайловское ш., 71' },
            { id: 'h5', name: 'Cosmos Moscow', coords: [55.8200, 37.6450], price: 5500, rating: 4.3, address: 'пр-т Мира, 150' },
            { id: 'h6', name: 'Swissotel Красные Холмы', coords: [55.7260, 37.6470], price: 11000, rating: 4.7, address: 'Космодамианская наб., 52/6' },
            { id: 'h7', name: 'Marriott Grand Hotel', coords: [55.7670, 37.6500], price: 13000, rating: 4.6, address: 'ул. Тверская, 26/1' },
            { id: 'h8', name: 'Radisson Collection', coords: [55.7470, 37.5550], price: 10000, rating: 4.6, address: 'Кутузовский пр-т, 2/1' },
            { id: 'h9', name: 'Измайлово Гамма', coords: [55.7890, 37.7550], price: 3500, rating: 4.1, address: 'Измайловское ш., 71/3Г' },
            { id: 'h10', name: 'AZIMUT Олимпик', coords: [55.7830, 37.6300], price: 6500, rating: 4.3, address: 'Олимпийский пр-т, 18/1' },
            { id: 'h11', name: 'Холидей Инн Таганский', coords: [55.7420, 37.6700], price: 5000, rating: 4.2, address: 'ул. Таганская, 17' },
            { id: 'h12', name: 'Ибис Москва Киевская', coords: [55.7400, 37.5650], price: 4000, rating: 4.1, address: 'ул. Киевская, 2' }
        ],
        places: [
            { id: 'p1', name: 'Красная площадь', coords: [55.7540, 37.6200], desc: 'Главная площадь страны', hours: 'Круглосуточно', price: 0, avgCheck: 0, rating: 4.9, reviews: 150000, type: 'Достопримечательность', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Red_Square_Moscow_2017.jpg/400px-Red_Square_Moscow_2017.jpg' },
            { id: 'p2', name: 'Кремль', coords: [55.7517, 37.6178], desc: 'Исторический центр Москвы', hours: '10:00-17:00 (чт-вых)', price: 700, avgCheck: 0, rating: 4.8, reviews: 120000, type: 'Достопримечательность', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Moscow_Kremlin_2017.jpg/400px-Moscow_Kremlin_2017.jpg' },
            { id: 'p3', name: 'Третьяковская галерея', coords: [55.7412, 37.6208], desc: 'Музей русского искусства', hours: '10:00-18:00 (пн-вых)', price: 600, avgCheck: 0, rating: 4.7, reviews: 80000, type: 'Музей', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Tretyakov_Gallery_2017.jpg/400px-Tretyakov_Gallery_2017.jpg' },
            { id: 'p4', name: 'Парк Горького', coords: [55.7310, 37.6050], desc: 'Центральный парк культуры', hours: 'Круглосуточно', price: 0, avgCheck: 1500, rating: 4.6, reviews: 95000, type: 'Парк', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Gorky_Park_Moscow_2018.jpg/400px-Gorky_Park_Moscow_2018.jpg' },
            { id: 'p5', name: 'ВДНХ', coords: [55.8210, 37.6410], desc: 'Выставка достижений народного хозяйства', hours: 'Круглосуточно', price: 0, avgCheck: 1000, rating: 4.5, reviews: 110000, type: 'Парк', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/VDNH_2018.jpg/400px-VDNH_2018.jpg' },
            { id: 'p6', name: 'Арбат', coords: [55.7490, 37.5900], desc: 'Знаменитая пешеходная улица', hours: 'Круглосуточно', price: 0, avgCheck: 2000, rating: 4.4, reviews: 70000, type: 'Улица', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Arbat_Street_Moscow_2017.jpg/400px-Arbat_Street_Moscow_2017.jpg' },
            { id: 'p7', name: 'Храм Христа Спасителя', coords: [55.7447, 37.6056], desc: 'Кафедральный собор', hours: '08:00-20:00', price: 0, avgCheck: 0, rating: 4.7, reviews: 60000, type: 'Храм', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Cathedral_of_Christ_the_Saviour_in_Moscow.jpg/400px-Cathedral_of_Christ_the_Saviour_in_Moscow.jpg' },
            { id: 'p8', name: 'Большой театр', coords: [55.7601, 37.6186], desc: 'Главный театр страны', hours: '12:00-20:00', price: 3000, avgCheck: 5000, rating: 4.8, reviews: 50000, type: 'Театр', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Bolshoi_Theatre_2017.jpg/400px-Bolshoi_Theatre_2017.jpg' }
        ]
    },
    spb: {
        name: 'Санкт-Петербург',
        coords: [59.9343, 30.3351],
        airports: [
            { id: 'led', name: 'Пулково', coords: [59.8003, 30.2625] }
        ],
        stations: [
            { id: 'moskovsky', name: 'Московский вокзал', coords: [59.9293, 30.3620] },
            { id: 'vitebsky', name: 'Витебский вокзал', coords: [59.9194, 30.3290] },
            { id: 'baltiysky', name: 'Балтийский вокзал', coords: [59.9070, 30.2980] },
            { id: 'finlyandsky', name: 'Финляндский вокзал', coords: [59.9560, 30.3560] },
            { id: 'ladoga', name: 'Ладожский вокзал', coords: [59.9320, 30.4400] }
        ],
        hotels: [
            { id: 'h1', name: 'Астория', coords: [59.9320, 30.3080], price: 14000, rating: 4.8, address: 'ул. Большая Морская, 39' },
            { id: 'h2', name: 'Европа', coords: [59.9350, 30.3260], price: 13000, rating: 4.7, address: 'Невский пр-т, 36' },
            { id: 'h3', name: 'Park Inn Невский', coords: [59.9280, 30.3580], price: 6000, rating: 4.3, address: 'Невский пр-т, 114' },
            { id: 'h4', name: 'Октябрьская', coords: [59.9285, 30.3650], price: 4500, rating: 4.1, address: 'Лиговский пр-т, 10' },
            { id: 'h5', name: 'Sokos Palace Bridge', coords: [59.9310, 30.2980], price: 8000, rating: 4.5, address: 'В.О., 1-я линия, 28' },
            { id: 'h6', name: 'W Hotel', coords: [59.9360, 30.3200], price: 16000, rating: 4.8, address: 'Вознесенский пр-т, 6' },
            { id: 'h7', name: 'Кемпински Мойка 22', coords: [59.9340, 30.3140], price: 15000, rating: 4.7, address: 'наб. реки Мойки, 22' },
            { id: 'h8', name: 'Holiday Inn Московские Ворота', coords: [59.9050, 30.3200], price: 5500, rating: 4.3, address: 'Московский пр-т, 97' },
            { id: 'h9', name: 'Ибис Санкт-Петербург', coords: [59.9240, 30.3450], price: 4000, rating: 4.2, address: 'ул. Марата, 26' },
            { id: 'h10', name: 'Азимут Санкт-Петербург', coords: [59.9260, 30.3700], price: 5000, rating: 4.2, address: 'Лермонтовский пр-т, 43/1' },
            { id: 'h11', name: 'Парк Инн Пулковская', coords: [59.8100, 30.3100], price: 4500, rating: 4.1, address: 'пл. Победы, 1' },
            { id: 'h12', name: 'Crowne Plaza Airport', coords: [59.8050, 30.2800], price: 7000, rating: 4.4, address: 'ул. Стартовая, 6' }
        ],
        places: [
            { id: 'p1', name: 'Эрмитаж', coords: [59.9410, 30.3129], desc: 'Один из крупнейших музеев мира', hours: '10:30-18:00 (пн-вых)', price: 800, avgCheck: 0, rating: 4.9, reviews: 200000, type: 'Музей', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Winter_Palace_Panorama_2018.jpg/400px-Winter_Palace_Panorama_2018.jpg' },
            { id: 'p2', name: 'Петропавловская крепость', coords: [59.9500, 30.3167], desc: 'Историческая крепость', hours: '10:00-19:00', price: 450, avgCheck: 0, rating: 4.6, reviews: 90000, type: 'Достопримечательность', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Peter_and_Paul_Fortress_2017.jpg/400px-Peter_and_Paul_Fortress_2017.jpg' },
            { id: 'p3', name: 'Невский проспект', coords: [59.9340, 30.3350], desc: 'Главная улица города', hours: 'Круглосуточно', price: 0, avgCheck: 2500, rating: 4.7, reviews: 130000, type: 'Улица', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Nevsky_Prospekt_2018.jpg/400px-Nevsky_Prospekt_2018.jpg' },
            { id: 'p4', name: 'Исаакиевский собор', coords: [59.9340, 30.3060], desc: 'Крупнейший православный храм', hours: '10:00-18:00', price: 450, avgCheck: 0, rating: 4.7, reviews: 75000, type: 'Храм', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Saint_Isaac%27s_Cathedral_2017.jpg/400px-Saint_Isaac%27s_Cathedral_2017.jpg' },
            { id: 'p5', name: 'Разводные мосты', coords: [59.9280, 30.2980], desc: 'Знаменитые мосты Невы', hours: 'Ночью (по графику)', price: 0, avgCheck: 0, rating: 4.8, reviews: 85000, type: 'Достопримечательность', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Palace_Bridge_2018.jpg/400px-Palace_Bridge_2018.jpg' },
            { id: 'p6', name: 'Петергоф', coords: [59.8800, 29.9100], desc: 'Дворцово-парковый ансамбль', hours: '09:00-20:00', price: 1000, avgCheck: 1500, rating: 4.9, reviews: 140000, type: 'Парк', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Peterhof_Fountain_2018.jpg/400px-Peterhof_Fountain_2018.jpg' },
            { id: 'p7', name: 'Русский музей', coords: [59.9370, 30.3320], desc: 'Крупнейшее собрание русского искусства', hours: '10:00-18:00 (вт-вых)', price: 600, avgCheck: 0, rating: 4.6, reviews: 55000, type: 'Музей', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Mikhailovsky_Palace_2017.jpg/400px-Mikhailovsky_Palace_2017.jpg' },
            { id: 'p8', name: 'Дворцовая площадь', coords: [59.9390, 30.3150], desc: 'Главная площадь города', hours: 'Круглосуточно', price: 0, avgCheck: 0, rating: 4.8, reviews: 100000, type: 'Достопримечательность', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Palace_Square_2018.jpg/400px-Palace_Square_2018.jpg' }
        ]
    },
    kazan: {
        name: 'Казань',
        coords: [55.7961, 49.1064],
        airports: [
            { id: 'kzn', name: 'Казань', coords: [55.6083, 49.2778] }
        ],
        stations: [
            { id: 'kazan1', name: 'Казань-Пассажирская', coords: [55.7870, 49.1140] },
            { id: 'kazan2', name: 'Казань-2 (Восстание)', coords: [55.8100, 49.0800] }
        ],
        hotels: [
            { id: 'h1', name: 'Ramada Kazan', coords: [55.7900, 49.1150], price: 7000, rating: 4.5, address: 'ул. Спартаковская, 6' },
            { id: 'h2', name: 'Мираж', coords: [55.7950, 49.1080], price: 6000, rating: 4.4, address: 'ул. Московская, 5' },
            { id: 'h3', name: 'Ногай', coords: [55.7820, 49.1200], price: 3500, rating: 4.2, address: 'ул. Парижской Коммуны, 8' },
            { id: 'h4', name: 'Kazan Palace', coords: [55.7880, 49.1300], price: 5000, rating: 4.3, address: 'ул. Карла Маркса, 10' },
            { id: 'h5', name: 'Волга', coords: [55.8000, 49.0950], price: 3000, rating: 4.0, address: 'ул. Саид-Галеева, 1' },
            { id: 'h6', name: 'Hilton Garden Inn', coords: [55.7930, 49.1200], price: 8500, rating: 4.6, address: 'ул. Баумана, 43' },
            { id: 'h7', name: 'Шаляпин', coords: [55.7850, 49.1150], price: 4500, rating: 4.3, address: 'ул. Университетская, 7' },
            { id: 'h8', name: 'Биляр Палас', coords: [55.7980, 49.1000], price: 5500, rating: 4.4, address: 'ул. Островского, 2' },
            { id: 'h9', name: 'Корстон', coords: [55.8080, 49.1300], price: 6500, rating: 4.4, address: 'ул. Николая Ершова, 1' },
            { id: 'h10', name: 'Ибис Казань', coords: [55.7830, 49.1080], price: 3800, rating: 4.1, address: 'ул. Право-Булачная, 43/1' }
        ],
        places: [
            { id: 'p1', name: 'Казанский Кремль', coords: [55.7986, 49.1064], desc: 'Историческая крепость и главная достопримечательность', hours: '08:00-22:00', price: 0, avgCheck: 0, rating: 4.8, reviews: 90000, type: 'Достопримечательность', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Kazan_Kremlin_2018.jpg/400px-Kazan_Kremlin_2018.jpg' },
            { id: 'p2', name: 'Мечеть Кул-Шариф', coords: [55.7980, 49.1050], desc: 'Главная мечеть Татарстана', hours: '09:00-20:00', price: 0, avgCheck: 0, rating: 4.9, reviews: 80000, type: 'Храм', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Kul_Sharif_Mosque_2018.jpg/400px-Kul_Sharif_Mosque_2018.jpg' },
            { id: 'p3', name: 'Улица Баумана', coords: [55.7900, 49.1100], desc: 'Пешеходная улица в центре', hours: 'Круглосуточно', price: 0, avgCheck: 1500, rating: 4.6, reviews: 60000, type: 'Улица', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Bauman_Street_Kazan_2018.jpg/400px-Bauman_Street_Kazan_2018.jpg' },
            { id: 'p4', name: 'Старо-Татарская слобода', coords: [55.7820, 49.1000], desc: 'Исторический район', hours: 'Круглосуточно', price: 0, avgCheck: 1000, rating: 4.5, reviews: 40000, type: 'Район', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Staraya_Tatarskaya_Sloboda_2018.jpg/400px-Staraya_Tatarskaya_Sloboda_2018.jpg' },
            { id: 'p5', name: 'Дворец земледельцев', coords: [55.7950, 49.1030], desc: 'Здание Министерства сельского хозяйства', hours: 'Круглосуточно (внешний осмотр)', price: 0, avgCheck: 0, rating: 4.4, reviews: 35000, type: 'Архитектура', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Palace_of_Agriculture_Kazan_2018.jpg/400px-Palace_of_Agriculture_Kazan_2018.jpg' },
            { id: 'p6', name: 'Центр семьи Казан', coords: [55.7920, 49.0980], desc: 'Дворец бракосочетаний в виде чаши', hours: 'Круглосуточно', price: 0, avgCheck: 0, rating: 4.3, reviews: 25000, type: 'Архитектура', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Kazan_Family_Center_2018.jpg/400px-Kazan_Family_Center_2018.jpg' },
            { id: 'p7', name: 'Национальный музей РТ', coords: [55.7880, 49.1120], desc: 'Главный музей Татарстана', hours: '10:00-18:00 (пн-вых)', price: 300, avgCheck: 0, rating: 4.4, reviews: 20000, type: 'Музей', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/National_Museum_of_Tatarstan_2018.jpg/400px-National_Museum_of_Tatarstan_2018.jpg' },
            { id: 'p8', name: 'Аквапарк Ривьера', coords: [55.7850, 49.0850], desc: 'Крупнейший аквапарк в Поволжье', hours: '10:00-22:00', price: 1500, avgCheck: 2000, rating: 4.5, reviews: 45000, type: 'Развлечения', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Riviera_Aquapark_Kazan_2018.jpg/400px-Riviera_Aquapark_Kazan_2018.jpg' }
        ]
    },
    novosibirsk: {
        name: 'Новосибирск',
        coords: [55.0084, 82.9357],
        airports: [
            { id: 'ovb', name: 'Толмачёво', coords: [55.0125, 82.6500] }
        ],
        stations: [
            { id: 'nsk1', name: 'Новосибирск-Главный', coords: [55.0350, 82.8960] },
            { id: 'nsk2', name: 'Новосибирск-Западный', coords: [55.0200, 82.8500] }
        ],
        hotels: [
            { id: 'h1', name: 'DoubleTree by Hilton', coords: [55.0200, 82.9200], price: 8000, rating: 4.6, address: 'ул. Каменская, 7' },
            { id: 'h2', name: 'Азимут', coords: [55.0250, 82.9300], price: 5000, rating: 4.3, address: 'ул. Ленина, 21' },
            { id: 'h3', name: 'Маринс Парк Отель', coords: [55.0300, 82.9100], price: 4500, rating: 4.2, address: 'ул. Вокзальная магистраль, 1' },
            { id: 'h4', name: 'Central Hotel', coords: [55.0280, 82.9250], price: 3500, rating: 4.1, address: 'ул. Мичурина, 6' },
            { id: 'h5', name: 'River Park', coords: [55.0150, 82.9400], price: 6000, rating: 4.4, address: 'ул. Добролюбова, 2' },
            { id: 'h6', name: 'Mercure Новосибирск', coords: [55.0320, 82.9150], price: 7000, rating: 4.5, address: 'ул. Орджоникидзе, 31' },
            { id: 'h7', name: 'Гранд Отель', coords: [55.0260, 82.9350], price: 4000, rating: 4.2, address: 'ул. Ленина, 26' },
            { id: 'h8', name: 'Золотая Долина', coords: [55.0400, 82.9000], price: 4800, rating: 4.3, address: 'ул. Ипподромская, 18' },
            { id: 'h9', name: 'Сибирь', coords: [55.0340, 82.9050], price: 3200, rating: 4.0, address: 'ул. Ленина, 21' },
            { id: 'h10', name: 'Холидей Инн Новосибирск', coords: [55.0220, 82.9280], price: 5500, rating: 4.3, address: 'ул. Державина, 28' }
        ],
        places: [
            { id: 'p1', name: 'Театр оперы и балета', coords: [55.0300, 82.9240], desc: 'Крупнейший театр Сибири', hours: '10:00-20:00', price: 1500, avgCheck: 2500, rating: 4.7, reviews: 50000, type: 'Театр', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Novosibirsk_Opera_Theatre_2018.jpg/400px-Novosibirsk_Opera_Theatre_2018.jpg' },
            { id: 'p2', name: 'Зоопарк', coords: [55.0550, 82.9600], desc: 'Один из крупнейших зоопарков России', hours: '09:00-21:00', price: 500, avgCheck: 800, rating: 4.8, reviews: 70000, type: 'Зоопарк', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Novosibirsk_Zoo_2018.jpg/400px-Novosibirsk_Zoo_2018.jpg' },
            { id: 'p3', name: 'Красный проспект', coords: [55.0350, 82.9200], desc: 'Главная улица города', hours: 'Круглосуточно', price: 0, avgCheck: 1500, rating: 4.5, reviews: 40000, type: 'Улица', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Krasny_Prospekt_2018.jpg/400px-Krasny_Prospekt_2018.jpg' },
            { id: 'p4', name: 'Собор Александра Невского', coords: [55.0220, 82.9180], desc: 'Первый каменный храм города', hours: '08:00-19:00', price: 0, avgCheck: 0, rating: 4.6, reviews: 25000, type: 'Храм', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Alexander_Nevsky_Cathedral_Novosibirsk_2018.jpg/400px-Alexander_Nevsky_Cathedral_Novosibirsk_2018.jpg' },
            { id: 'p5', name: 'Набережная Оби', coords: [55.0100, 82.9400], desc: 'Набережная вдоль реки Обь', hours: 'Круглосуточно', price: 0, avgCheck: 500, rating: 4.4, reviews: 35000, type: 'Парк', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Ob_River_Embankment_2018.jpg/400px-Ob_River_Embankment_2018.jpg' },
            { id: 'p6', name: 'Музей Солнца', coords: [55.0400, 82.9500], desc: 'Уникальный музей, посвящённый Солнцу', hours: '11:00-19:00 (пн-вых)', price: 300, avgCheck: 0, rating: 4.3, reviews: 15000, type: 'Музей', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Sun_Museum_Novosibirsk_2018.jpg/400px-Sun_Museum_Novosibirsk_2018.jpg' },
            { id: 'p7', name: 'Бугринский мост', coords: [54.9900, 82.9600], desc: 'Современный вантовый мост', hours: 'Круглосуточно', price: 0, avgCheck: 0, rating: 4.5, reviews: 20000, type: 'Достопримечательность', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Bugrinsky_Bridge_2018.jpg/400px-Bugrinsky_Bridge_2018.jpg' },
            { id: 'p8', name: 'Центральный парк', coords: [55.0380, 82.9150], desc: 'Главный парк города', hours: 'Круглосуточно', price: 0, avgCheck: 500, rating: 4.2, reviews: 30000, type: 'Парк', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Central_Park_Novosibirsk_2018.jpg/400px-Central_Park_Novosibirsk_2018.jpg' }
        ]
    },
    ekaterinburg: {
        name: 'Екатеринбург',
        coords: [56.8389, 60.6057],
        airports: [
            { id: 'svx', name: 'Кольцово', coords: [56.7431, 60.8028] }
        ],
        stations: [
            { id: 'ekb1', name: 'Екатеринбург-Пассажирский', coords: [56.8580, 60.6050] },
            { id: 'ekb2', name: 'Екатеринбург-Сортировочный', coords: [56.8800, 60.5800] }
        ],
        hotels: [
            { id: 'h1', name: 'Hyatt Regency', coords: [56.8400, 60.6100], price: 12000, rating: 4.8, address: 'ул. Бориса Ельцина, 8' },
            { id: 'h2', name: 'Вознесенский', coords: [56.8450, 60.6000], price: 7000, rating: 4.5, address: 'ул. Мамина-Сибиряка, 52' },
            { id: 'h3', name: 'Novotel', coords: [56.8350, 60.6200], price: 6000, rating: 4.4, address: 'ул. Энгельса, 7' },
            { id: 'h4', name: 'Гранд Авеню', coords: [56.8500, 60.5950], price: 4500, rating: 4.2, address: 'пр-т Ленина, 40' },
            { id: 'h5', name: 'Онегин', coords: [56.8380, 60.6300], price: 5500, rating: 4.3, address: 'ул. Розы Люксембург, 49' },
            { id: 'h6', name: 'Московская Горка', coords: [56.8420, 60.5900], price: 5000, rating: 4.3, address: 'ул. Московская, 131' },
            { id: 'h7', name: 'Park Inn Екатеринбург', coords: [56.8550, 60.6100], price: 5500, rating: 4.3, address: 'ул. Мамина-Сибиряка, 98' },
            { id: 'h8', name: 'Исеть', coords: [56.8480, 60.5850], price: 4000, rating: 4.1, address: 'ул. Челюскинцев, 106' },
            { id: 'h9', name: 'Атлантик', coords: [56.8350, 60.6100], price: 3500, rating: 4.0, address: 'ул. 8 Марта, 50' },
            { id: 'h10', name: 'Ramada Yekaterinburg', coords: [56.8450, 60.6200], price: 7500, rating: 4.5, address: 'ул. Хохрякова, 23' }
        ],
        places: [
            { id: 'p1', name: 'Храм на Крови', coords: [56.8440, 60.6090], desc: 'Храм на месте расстрела царской семьи', hours: '08:00-20:00', price: 0, avgCheck: 0, rating: 4.7, reviews: 60000, type: 'Храм', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Church_on_the_Blood_2018.jpg/400px-Church_on_the_Blood_2018.jpg' },
            { id: 'p2', name: 'Плотинка', coords: [56.8380, 60.6050], desc: 'Исторический центр города', hours: 'Круглосуточно', price: 0, avgCheck: 1000, rating: 4.6, reviews: 50000, type: 'Достопримечательность', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Plotinka_Ekaterinburg_2018.jpg/400px-Plotinka_Ekaterinburg_2018.jpg' },
            { id: 'p3', name: 'Ельцин Центр', coords: [56.8410, 60.6120], desc: 'Музей первого президента России', hours: '10:00-21:00 (пн-вых)', price: 500, avgCheck: 1000, rating: 4.5, reviews: 40000, type: 'Музей', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Yeltsin_Center_2018.jpg/400px-Yeltsin_Center_2018.jpg' },
            { id: 'p4', name: 'Дом Севастьянова', coords: [56.8390, 60.6080], desc: 'Историческое здание в неоготическом стиле', hours: 'Круглосуточно (внешний осмотр)', price: 0, avgCheck: 0, rating: 4.5, reviews: 25000, type: 'Архитектура', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Sevastyanov_House_2018.jpg/400px-Sevastyanov_House_2018.jpg' },
            { id: 'p5', name: 'Ганина Яма', coords: [56.9400, 60.4800], desc: 'Монастырь на месте захоронения царской семьи', hours: '08:00-20:00', price: 0, avgCheck: 0, rating: 4.6, reviews: 35000, type: 'Храм', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Ganina_Yama_2018.jpg/400px-Ganina_Yama_2018.jpg' },
            { id: 'p6', name: 'Оперный театр', coords: [56.8420, 60.5980], desc: 'Театр оперы и балета', hours: '12:00-20:00', price: 1500, avgCheck: 2500, rating: 4.6, reviews: 30000, type: 'Театр', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Opera_Theatre_Ekaterinburg_2018.jpg/400px-Opera_Theatre_Ekaterinburg_2018.jpg' },
            { id: 'p7', name: 'Небоскрёб Высоцкий', coords: [56.8370, 60.6020], desc: 'Небоскрёб со смотровой площадкой', hours: '10:00-22:00', price: 500, avgCheck: 1000, rating: 4.4, reviews: 20000, type: 'Достопримечательность', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Vysotsky_Skyscraper_2018.jpg/400px-Vysotsky_Skyscraper_2018.jpg' },
            { id: 'p8', name: 'Литературный квартал', coords: [56.8350, 60.5900], desc: 'Музейный комплекс писателей Урала', hours: '10:00-18:00 (пн-вых)', price: 300, avgCheck: 0, rating: 4.3, reviews: 15000, type: 'Музей', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Literary_Quarter_Ekaterinburg_2018.jpg/400px-Literary_Quarter_Ekaterinburg_2018.jpg' }
        ]
    }
};