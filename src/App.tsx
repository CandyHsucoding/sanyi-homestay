type Chapter = {
  title: string;
  description: string;
  imageTone: string;
};

type TimelineItem = {
  time: string;
  title: string;
  detail: string;
};

type Highlight = {
  icon: string;
  title: string;
  text: string;
};

const bookingUrl =
  "https://www.booking.com/hotel/tw/xian-yan-shan-zhuang.zh-tw.html?aid=367380&label=xian-yan-shan-zhuang-X2LsUwhYXbpQNH1clX2%2AOwS714148440938%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-2408439419214%3Alp9217672%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YfOICo1LOVmedCheM5IsVuI&sid=f7067d3727c59386cc5f041e356c62fe&dest_id=-2636137&dest_type=city&dist=0&group_adults=2&hapos=1&hpos=1&no_rooms=1&req_adults=2&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1780364066&srpvid=35a10a43810b0561&type=total&ucfs=1";
const lineUrl = "https://line.me/R/ti/p/@your-line-id";

const highlights: Highlight[] = [
  {
    icon: "棟",
    title: "包棟 Villa",
    text: "適合家庭、好友與小團體入住，保留同行者專屬的山居時光。",
  },
  {
    icon: "房",
    title: "4 間臥室",
    text: "多人旅行也能保有舒適休息空間，適合兩天一夜慢旅行。",
  },
  {
    icon: "浴",
    title: "4 間衛浴",
    text: "包棟住宿更從容，早晚盥洗不必互相等待。",
  },
  {
    icon: "廚",
    title: "設備齊全廚房",
    text: "可準備早餐、宵夜或簡單料理，讓旅行多一點家的溫度。",
  },
  {
    icon: "停",
    title: "免費私人停車",
    text: "自駕抵達三義更方便，適合安排周邊景點串遊。",
  },
  {
    icon: "園",
    title: "花園露台",
    text: "在山林綠意間聊天、看景、放空，感受苗栗山城慢節奏。",
  },
  {
    icon: "唱",
    title: "卡拉 OK",
    text: "夜晚回到山莊後，讓家人朋友的聚會更有記憶點。",
  },
  {
    icon: "遊",
    title: "桌遊娛樂",
    text: "雨天、夜晚或親子時光，都能在室內自在同樂。",
  },
];

const chapters: Chapter[] = [
  {
    title: "第一章｜落腳山林，初見五月雪",
    description: "抵達雙湖村大坑，先在山林 Villa 放下行李，讓桐花白與午後山風成為旅程開場。",
    imageTone: "from-tung via-cream to-forest-100",
  },
  {
    title: "第二章｜時光長廊，走過挑炭古道",
    description: "沿著昔日挑炭足跡前行，在石階、林蔭與古道故事之間，讀懂三義的山城時間。",
    imageTone: "from-forest-100 via-cream to-[#d4b389]",
  },
  {
    title: "第三章｜大地狂燥，震撼火炎山",
    description: "走向赭紅惡地地景，看見山稜與風化紋理交織出的自然力量。",
    imageTone: "from-[#d99a69] via-cream to-forest-100",
  },
  {
    title: "第四章｜世紀遺痕，凝望龍騰斷橋",
    description: "在磚拱遺構前停步，讓鐵道記憶與百年時間在午後光影中慢慢浮現。",
    imageTone: "from-[#c8a27c] via-tung to-forest-100",
  },
];

const dayOne: TimelineItem[] = [
  {
    time: "13:30",
    title: "抵達三義",
    detail: "沿山線進入苗栗三義，先把步調從城市切換成山城慢速。",
  },
  {
    time: "14:30",
    title: "漫步挑炭古道",
    detail: "選一段親子友善路線，感受林蔭、石階與古道故事。",
  },
  {
    time: "15:30",
    title: "入住纖宴山莊",
    detail: "15:00 後可入住，回到包棟 Villa 整理行李、泡茶、看山。",
  },
  {
    time: "18:30",
    title: "享用山莊設施",
    detail: "使用廚房、露台、卡拉 OK 與桌遊，讓家庭好友自在相聚。",
  },
];

const dayTwo: TimelineItem[] = [
  {
    time: "08:30",
    title: "火炎山健行",
    detail: "走訪三義代表性自然地景，依同行者體力安排合適路段。",
  },
  {
    time: "12:30",
    title: "龍騰斷橋",
    detail: "凝望百年鐵道遺痕，把山城時間感收入相片。",
  },
  {
    time: "14:00",
    title: "鐵道咖啡",
    detail: "在舊山線周邊停留，享受咖啡、鐵道與午後慢行。",
  },
  {
    time: "16:00",
    title: "回程",
    detail: "11:00 前完成退房後，可依路線彈性安排景點與返程。",
  },
];

const attractions = ["挑炭古道", "火炎山", "龍騰斷橋", "桐花步道"];

function MapPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-55">
      <div className="map-line left-[6%] top-[18%] h-44 w-72 rotate-[-8deg]" />
      <div className="map-line right-[2%] top-[8%] h-56 w-80 rotate-[12deg]" />
      <div className="map-line bottom-[16%] left-[38%] h-40 w-72 rotate-[4deg]" />
      <div className="absolute left-[13%] top-[25%] h-3 w-3 rounded-full bg-clay shadow-[0_0_0_8px_rgba(180,109,66,.13)]" />
      <div className="absolute right-[20%] top-[24%] h-3 w-3 rounded-full bg-forest-500 shadow-[0_0_0_8px_rgba(99,125,59,.13)]" />
      <div className="absolute bottom-[25%] left-[47%] h-3 w-3 rounded-full bg-wood shadow-[0_0_0_8px_rgba(139,94,52,.14)]" />
    </div>
  );
}

function ImagePlaceholder({
  label,
  tone,
}: {
  label: string;
  tone: string;
}) {
  return (
    <div className={`relative min-h-52 overflow-hidden rounded-[1.65rem] bg-gradient-to-br ${tone}`}>
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-forest-700/20 to-transparent" />
      <div className="absolute bottom-8 left-8 h-16 w-36 rounded-[50%] bg-forest-500/20 blur-sm" />
      <div className="absolute bottom-0 left-0 h-24 w-full">
        <div className="absolute bottom-0 left-[-8%] h-24 w-[55%] rounded-t-[100%] bg-forest-700/70" />
        <div className="absolute bottom-0 right-[-5%] h-28 w-[70%] rounded-t-[100%] bg-forest-500/55" />
        <div className="absolute bottom-0 left-[20%] h-16 w-[58%] rounded-t-[100%] bg-forest-300/70" />
      </div>
      <div className="absolute right-7 top-7 rounded-full bg-tung/70 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-bark">
        PHOTO
      </div>
      <div className="absolute left-7 top-7 max-w-[13rem] text-lg font-bold leading-snug text-bark">
        {label}
      </div>
    </div>
  );
}

function WoodSign({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex -rotate-1 items-center rounded-[0.85rem] bg-wood px-5 py-3 text-tung shadow-card ring-4 ring-[#d5b58c]/45">
      <span className="font-serif text-xl font-black tracking-wide md:text-2xl">{children}</span>
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.32em] text-clay">{eyebrow}</p>
      <WoodSign>{title}</WoodSign>
      {text ? <p className="mt-5 text-base leading-8 text-bark/75 md:text-lg">{text}</p> : null}
    </div>
  );
}

function Timeline({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <div className="rounded-[1.6rem] border border-wood/15 bg-tung/80 p-6 shadow-card backdrop-blur">
      <div className="mb-6 flex items-center gap-3">
        <span className="stamp-icon">日</span>
        <h3 className="font-serif text-2xl font-black text-bark">{title}</h3>
      </div>
      <div className="space-y-5">
        {items.map((item) => (
          <div key={`${title}-${item.time}`} className="relative grid grid-cols-[4.5rem_1fr] gap-4">
            <div className="text-sm font-black text-forest-700">{item.time}</div>
            <div className="relative border-l-2 border-dashed border-forest-300 pb-1 pl-5">
              <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-clay ring-4 ring-cream" />
              <h4 className="font-bold text-bark">{item.title}</h4>
              <p className="mt-1 text-sm leading-7 text-bark/70">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-paper text-bark">
      <section className="relative min-h-[92vh] px-5 pb-12 pt-6 md:px-8">
        <MapPattern />
        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between rounded-full border border-wood/15 bg-tung/70 px-5 py-3 shadow-card backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-forest-700 text-tung">
              <span className="text-sm font-black">山</span>
            </div>
            <div>
              <p className="font-serif text-lg font-black">三義時空微旅行</p>
              <p className="text-xs font-semibold tracking-[0.18em] text-forest-700">纖宴山莊民宿</p>
            </div>
          </div>
          <a
            href="#booking"
            className="hidden rounded-full bg-forest-700 px-5 py-3 text-sm font-bold text-tung shadow-soft transition hover:bg-forest-900 sm:inline-flex"
          >
            查看訂房
          </a>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 pt-14 lg:grid-cols-[1.02fr_.98fr] lg:pt-20">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-clay/25 bg-tung/75 px-4 py-2 text-sm font-bold text-clay shadow-card">
              <span className="h-2 w-2 rounded-full bg-clay" />
              Villa／包棟型民宿｜苗栗三義雙湖村
            </div>
            <h1 className="font-serif text-5xl font-black leading-tight text-forest-900 md:text-7xl">
              三義時空
              <span className="block text-clay">微旅行</span>
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-medium leading-9 text-bark/76 md:text-2xl">
              住進山林 Villa，展開一場桐花、古道與鐵道的慢旅行
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-7 py-4 text-base font-black text-tung shadow-soft transition hover:-translate-y-0.5 hover:bg-forest-900"
              >
                查看房型與訂房
              </a>
              <a
                href="#itinerary"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-wood/25 bg-tung/80 px-7 py-4 text-base font-black text-bark shadow-card transition hover:-translate-y-0.5 hover:bg-white"
              >
                規劃兩日微旅行
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-7 -top-7 h-24 w-24 rounded-full border-[14px] border-tung/80" />
            <div className="rounded-[2rem] border border-wood/15 bg-tung/75 p-4 shadow-soft backdrop-blur">
              <ImagePlaceholder label="包棟 Villa、花園露台與山林慢旅照片預留" tone="from-tung via-cream to-forest-100" />
              <div className="grid gap-3 pt-4 sm:grid-cols-3">
                {["4 房 4 衛", "免費 Wi-Fi", "私人停車"].map((tag) => (
                  <div key={tag} className="rounded-2xl bg-forest-50 px-4 py-3 text-center text-sm font-black text-forest-700">
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8" id="about">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.88fr_1.12fr]">
          <ImagePlaceholder label="纖宴山莊民宿｜山林 Villa 照片預留" tone="from-forest-100 via-tung to-[#d7c0a2]" />
          <div className="rounded-[1.8rem] border border-wood/15 bg-tung/75 p-8 shadow-card backdrop-blur md:p-10">
            <p className="mb-3 text-sm font-black tracking-[0.3em] text-clay">ABOUT VILLA</p>
            <h2 className="font-serif text-3xl font-black text-forest-900 md:text-4xl">
              纖宴山莊民宿
            </h2>
            <p className="mt-6 text-lg leading-9 text-bark/78">
              纖宴山莊民宿位於苗栗縣三義鄉双湖村 22 鄰大坑 55 之 3 號，是適合家庭、好友與小團體入住的 Villa／包棟型民宿。旅人可以在山林之間共享起居室、設備齊全廚房、花園、共用休息室與露台，把三義旅行安排成更自在的慢生活停留。
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {["家庭包棟", "好友小旅行", "山城慢活"].map((item) => (
                <div key={item} className="rounded-2xl border border-wood/10 bg-cream/65 px-4 py-4 text-center font-bold text-bark">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <SectionIntro
          eyebrow="Villa Highlights"
          title="民宿亮點卡片"
          text="包棟住宿需要的不只是床位，而是能一起煮飯、聊天、唱歌、玩桌遊與好好休息的完整空間。"
        />
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <article key={item.title} className="rounded-[1.4rem] border border-wood/15 bg-tung/78 p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-forest-100 text-forest-700">
                <span className="font-serif text-2xl font-black">{item.icon}</span>
              </div>
              <h3 className="font-serif text-xl font-black text-forest-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-bark/70">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <SectionIntro
          eyebrow="Four Chapters"
          title="四大微旅行章節"
          text="把三義的自然地景、老山線記憶與山林 Villa 串成一段可慢慢收藏的兩日旅行。"
        />
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {chapters.map((chapter) => (
            <article key={chapter.title} className="group rounded-[1.8rem] border border-wood/15 bg-tung/75 p-4 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
              <ImagePlaceholder label={chapter.title} tone={chapter.imageTone} />
              <div className="p-4">
                <h3 className="font-serif text-2xl font-black leading-snug text-forest-900">{chapter.title}</h3>
                <p className="mt-3 leading-8 text-bark/72">{chapter.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:px-8" id="itinerary">
        <SectionIntro
          eyebrow="Two-Day Route"
          title="Day 1 / Day 2 兩日行程"
          text="用不趕路的節奏，把古道、包棟住宿、健行、老橋與咖啡安排在剛好的距離裡。"
        />
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <Timeline title="Day 1｜入住山林 Villa" items={dayOne} />
          <Timeline title="Day 2｜走向山城地景" items={dayTwo} />
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-wood/15 bg-forest-700 p-6 text-tung shadow-soft md:p-10">
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.32em] text-cream">Nearby</p>
              <h2 className="font-serif text-3xl font-black md:text-4xl">周邊景點</h2>
              <p className="mt-5 leading-8 text-tung/78">
                從山莊出發，把三義最有代表性的山徑、地景、鐵道與桐花步道串成一張復古旅行地圖。
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {attractions.map((place, index) => (
                <div key={place} className="flex items-center gap-4 rounded-2xl bg-tung/12 p-4 ring-1 ring-tung/15">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream text-forest-700">
                    <span className="font-serif text-xl font-black">{index % 2 === 0 ? "岳" : "驛"}</span>
                  </div>
                  <div>
                    <p className="font-serif text-xl font-black">{place}</p>
                    <p className="text-sm text-tung/68">車程與路線可依季節彈性安排</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8" id="booking">
        <SectionIntro
          eyebrow="Booking"
          title="訂房資訊"
          text="想安排家庭包棟、好友旅行或三義兩日微旅行，可以先查看 Booking 房況，再用 LINE 詢問細節。"
        />
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[1.8rem] border border-wood/15 bg-tung/80 p-8 shadow-card">
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-forest-700 px-6 py-4 text-base font-black text-tung shadow-soft transition hover:bg-forest-900"
              >
                Booking.com 訂房
              </a>
              <a
                href={lineUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-wood/25 bg-cream px-6 py-4 text-base font-black text-bark shadow-card transition hover:bg-tung"
              >
                LINE 詢問
              </a>
            </div>
            <div className="mt-7 space-y-4 text-base leading-7">
              <div className="flex gap-3">
                <span className="contact-mark">址</span>
                <div>
                  <p className="font-black">地址</p>
                  <p className="text-bark/70">苗栗縣三義鄉双湖村 22 鄰大坑 55 之 3 號</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="contact-mark">入</span>
                <div>
                  <p className="font-black">入住時間</p>
                  <p className="text-bark/70">15:00 後</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="contact-mark">退</span>
                <div>
                  <p className="font-black">退房時間</p>
                  <p className="text-bark/70">11:00 前</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="contact-mark">型</span>
                <div>
                  <p className="font-black">住宿型態</p>
                  <p className="text-bark/70">Villa／包棟型民宿，4 間臥室、起居室、4 間衛浴</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="contact-mark">訂</span>
                <div>
                  <p className="font-black">訂房連結</p>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="break-all text-forest-700 underline decoration-forest-300 underline-offset-4 hover:text-forest-900"
                  >
                    Booking.com｜纖宴山莊民宿
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="min-h-[24rem] overflow-hidden rounded-[1.8rem] border border-dashed border-wood/35 bg-cream/70 p-4 shadow-card">
            <div className="grid h-full min-h-[22rem] place-items-center rounded-[1.25rem] bg-tung/65 text-center">
              <div className="max-w-sm px-5">
                <div className="stamp-icon mx-auto mb-4 h-12 w-12 text-lg">圖</div>
                <p className="font-serif text-2xl font-black text-forest-900">Google Map iframe 預留區</p>
                <p className="mt-3 text-sm leading-7 text-bark/65">
                  之後可將 Google Maps 分享嵌入碼貼到這個區塊，替換成「纖宴山莊民宿」真實位置地圖。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
