export type Branch = {
  id: string
  name: string
  shortName: string
  address: string
  phone: string
  tel: string
  hours: string
  map: string
  photos: string
  rating?: string
  reviews?: number
}

export const branches: Branch[] = [
  {
    id: 'rozibakieva',
    name: 'Розыбакиева, 153а',
    shortName: 'Розыбакиева, 153а',
    address: '\u0443\u043b\u0438\u0446\u0430 \u0420\u043e\u0437\u044b\u0431\u0430\u043a\u0438\u0435\u0432\u0430, 153\u0430, 1 \u044d\u0442\u0430\u0436, \u0410\u043b\u043c\u0430\u0442\u044b',
    phone: '+7 702 641 92 77',
    tel: 'tel:+77026419277',
    hours: 'Круглосуточно, 24/7',
    map: 'https://2gis.kz/almaty/firm/70000001060861219',
    photos: 'https://2gis.kz/almaty/gallery/firm/70000001060861219',
    rating: '4.8',
    reviews: 629,
  },
  {
    id: 'kali-nadyrova',
    name: 'Кали Надырова, 4б',
    shortName: 'Кали Надырова, 4б',
    address: '\u0443\u043b\u0438\u0446\u0430 \u041a\u0430\u043b\u0438 \u041d\u0430\u0434\u044b\u0440\u043e\u0432\u0430, 4\u0431, \u0410\u043b\u043c\u0430\u0442\u044b',
    phone: '+7 702 528 91 93',
    tel: 'tel:+77025289193',
    hours: 'Круглосуточно, 24/7',
    map: 'https://2gis.kz/almaty/search/%D0%9A%D0%B0%D0%BB%D0%B8%20%D0%9D%D0%B0%D0%B4%D1%8B%D1%80%D0%BE%D0%B2%D0%B0%204%D0%B1',
    photos: 'https://2gis.kz/almaty/gallery/firm/70000001118589119',
    rating: '4.7',
    reviews: 34,
  },
  {
    id: 'microdistrict-20',
    name: '20-й микрорайон, 32',
    shortName: '20-й микрорайон, 32',
    address: '20-\u0439 \u043c\u0438\u043a\u0440\u043e\u0440\u0430\u0439\u043e\u043d, 32, \u0410\u043b\u0430\u0442\u0430\u0443\u0441\u043a\u0438\u0439 \u0440\u0430\u0439\u043e\u043d, \u0410\u043b\u043c\u0430\u0442\u044b',
    phone: '+7 775 946 19 94',
    tel: 'tel:+77759461994',
    hours: 'Круглосуточно, 24/7',
    map: 'https://go.2gis.com/5Pnqy',
    photos: 'https://2gis.kz/almaty/gallery/firm/70000001092494502',
    rating: '4.7',
    reviews: 328,
  },
]
