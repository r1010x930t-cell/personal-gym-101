// 店舗情報・連絡先をここにまとめています(Home と 本納店ページで共通)
export const lineUrl = "https://line.me/R/ti/p/@710lercd";
export const phone = "070-3523-0189";

export type Store = {
  id: string;
  name: string;
  area: string;
  zip: string;
  address: string;
  access: string;
  parking: string;
  mapUrl: string;
  detailPath?: string;
  extra?: string;
  photo?: { src: string; alt: string; caption: string };
};

export const stores: Store[] = [
  {
    id: "mobara",
    name: "茂原店",
    area: "八千代",
    zip: "〒297-0024",
    address: "千葉県茂原市八千代1-3-11",
    access: "茂原駅より徒歩7分",
    parking: "駐車場1台",
    mapUrl: "https://maps.app.goo.gl/mqdpUgkVw6eKmwjS7",
    extra: "お子さま連れOK・kidsスペースあり",
    photo: {
      src: "/images/mobara-kids.webp",
      alt: "茂原店のkidsスペース。やわらかいマットに絵本とおもちゃが置かれ、ベビーゲートで仕切られている",
      caption: "kidsスペース",
    },
  },
  {
    id: "honnou",
    name: "本納店",
    area: "法目",
    zip: "〒299-4113",
    address: "千葉県茂原市法目701-1",
    access: "本納駅より徒歩10分",
    parking: "ジム向かいの駐車場内「12番」にお停めください",
    mapUrl: "https://maps.app.goo.gl/ZEJiw1yQ3dGCnVUA9",
    detailPath: "/honnou",
    extra: "お子さま連れOK",
  },
];
