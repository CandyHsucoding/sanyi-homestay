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

const chapters: Chapter[] = [
  {
    title: "第一章｜落腳山林，初見五月雪",
    description: "從雙湖村大坑緩緩進山，讓桐花白與林間微風成為旅行的第一個註腳。",
    imageTone: "from-tung via-cream to-forest-100",
  },
  {
    title: "第二章｜時光長廊，走過挑炭古道",
    description: "沿著昔日挑炭足跡前行，在石階、林蔭與山徑之間聽見三義山城的故事。",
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
    detail: "沿山線進入雙湖村，先把步調放慢。",
  },
  {
    time: "14:30",
    title: "漫步挑炭古道",
    detail: "選一段親子友善路線，感受林蔭與古道故事。",
  },
  {
    time: "16:30",
    title: "入住纖宴山莊",
    detail: "回到大坑山林民宿，整理行李、泡茶、看山。",
  },
  {
    time: "18:30",
    title: "享用民宿設施",
    detail: "共享廚房、觀景陽台與放鬆空間，適合好友或小團體慢慢聚。",
  },
];

const dayTwo: TimelineItem[] = [
  {
    time: "08:30",
    title: "火炎山健行",
    detail: "走訪三義代表性自然地景，依體力選擇合適路段。",
  },
  {
    time: "12:30",
    title: "龍騰斷橋",
    detail: "凝望百年鐵道遺痕，把山城時間感收入相片。",
  },
  {
    time: "14:00",
    title: "鐵道咖啡",
    detail: "在舊山線周邊停留，享受咖啡與午後慢行。",
  },
  {
    time: "16:00",
    title: "回程",
    detail: "帶著桐花、古道、山稜與老橋的記憶下山。",
  },
];

const facilities = [
  {
    icon: "宿",
    title: "舒適住宿",
    text: "清爽房型、柔和光線與山居氛圍，適合親子、好友與小團體入住。",
  },
  {
    icon: "憩",
    title: "放鬆設施",
    text: "旅行後能自在停留的休憩角落，讓山林夜晚回到舒服的節奏。",
  },
  {
    icon: "炊",
    title: "共享廚房",
    text: "可安排簡單料理、熱茶與同行者的晚間小聚。",
  },
  {
    icon: "景",
    title: "觀景陽台",
    text: "眺望三義山色，晨間看霧、午後聽風、夜裡看星。",
  },
];

const attractions = [
  "挑炭古道",
  "火炎山",
  "龍騰斷橋",
  "桐花步道",
];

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
      <div className="absolute left-7 top-7 max-w-[12rem] text-lg font-bold leading-snug text-bark">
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
              <p className="font-serif text-lg font-black">纖宴山莊民宿</p>
              <p className="text-xs font-semibold tracking-[0.18em] text-forest-700">SANYI SLOW TRIP</p>
            </div>
          </div>
          <a
            href="#contact"
            className="hidden rounded-full bg-forest-700 px-5 py-3 text-sm font-bold text-tung shadow-soft transition hover:bg-forest-900 sm:inline-flex"
          >
            LINE 預約
          </a>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 pt-14 lg:grid-cols-[1.02fr_.98fr] lg:pt-20">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-clay/25 bg-tung/75 px-4 py-2 text-sm font-bold text-clay shadow-card">
              <span className="h-2 w-2 rounded-full bg-clay" />
              三義時空微旅行｜纖宴山莊民宿
            </div>
            <h1 className="font-serif text-5xl font-black leading-tight text-forest-900 md:text-7xl">
              三義時空
              <span className="block text-clay">微旅行</span>
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-medium leading-9 text-bark/76 md:text-2xl">
              尋山、聽風，住進桐花與古道之間
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-7 py-4 text-base font-black text-tung shadow-soft transition hover:-translate-y-0.5 hover:bg-forest-900"
              >
                <span aria-hidden="true">LINE</span>
                立即預約住宿
              </a>
              <a
                href="#itinerary"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-wood/25 bg-tung/80 px-7 py-4 text-base font-black text-bark shadow-card transition hover:-translate-y-0.5 hover:bg-white"
              >
                <span aria-hidden="true">↓</span>
                查看兩日行程
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-7 -top-7 h-24 w-24 rounded-full border-[14px] border-tung/80" />
            <div className="rounded-[2rem] border border-wood/15 bg-tung/75 p-4 shadow-soft backdrop-blur">
              <ImagePlaceholder label="桐花、古道、山城與夜宿大坑" tone="from-tung via-cream to-forest-100" />
              <div className="grid gap-3 pt-4 sm:grid-cols-3">
                {["雙湖村大坑", "親子友善", "山林慢旅"].map((tag) => (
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
          <ImagePlaceholder label="纖宴山莊民宿｜山林住宿照片預留" tone="from-forest-100 via-tung to-[#d7c0a2]" />
          <div className="rounded-[1.8rem] border border-wood/15 bg-tung/75 p-8 shadow-card backdrop-blur md:p-10">
            <p className="mb-3 text-sm font-black tracking-[0.3em] text-clay">ABOUT STAY</p>
            <h2 className="font-serif text-3xl font-black text-forest-900 md:text-4xl">
              纖宴山莊民宿｜雙湖村大坑
            </h2>
            <p className="mt-6 text-lg leading-9 text-bark/78">
              位於三義雙湖村大坑的山林民宿，鄰近挑炭古道、五月雪桐花步道、火炎山與龍騰斷橋，適合親子、好友、慢旅行與小團體住宿。
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {["古道散步", "桐花山景", "小團體住宿"].map((item) => (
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
          eyebrow="Four Chapters"
          title="四大微旅行章節"
          text="把三義的自然地景、老山線記憶與山林住宿串成一段可慢慢收藏的兩日旅行。"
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
          text="用不趕路的節奏，把古道、住宿、健行、老橋與咖啡安排在剛好的距離裡。"
        />
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <Timeline title="Day 1｜住進山林" items={dayOne} />
          <Timeline title="Day 2｜走向地景" items={dayTwo} />
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <SectionIntro
          eyebrow="Facilities"
          title="設施介紹"
          text="保留民宿該有的自在與實用，讓親子、好友與小團體都有能停留的角落。"
        />
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((facility) => {
            return (
              <article key={facility.title} className="rounded-[1.4rem] border border-wood/15 bg-tung/78 p-6 shadow-card">
                <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-forest-100 text-forest-700">
                  <span className="font-serif text-2xl font-black">{facility.icon}</span>
                </div>
                <h3 className="font-serif text-xl font-black text-forest-900">{facility.title}</h3>
                <p className="mt-3 text-sm leading-7 text-bark/70">{facility.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-wood/15 bg-forest-700 p-6 text-tung shadow-soft md:p-10">
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.32em] text-cream">Nearby</p>
              <h2 className="font-serif text-3xl font-black md:text-4xl">周邊景點</h2>
              <p className="mt-5 leading-8 text-tung/78">
                從民宿出發，把三義最有代表性的山徑、地景、鐵道與桐花步道串成一張復古旅行地圖。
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

      <section className="px-5 py-16 md:px-8" id="contact">
        <SectionIntro
          eyebrow="Booking"
          title="聯絡預約"
          text="想安排親子旅行、好友小聚或兩日山城慢旅，可以先用 LINE 詢問日期與房型。"
        />
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[1.8rem] border border-wood/15 bg-tung/80 p-8 shadow-card">
            <a
              href="https://line.me/R/ti/p/@your-line-id"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-forest-700 px-6 py-4 text-lg font-black text-tung shadow-soft transition hover:bg-forest-900"
            >
              <span aria-hidden="true">LINE</span>
              LINE 預約住宿
            </a>
            <div className="mt-7 space-y-4 text-base leading-7">
              <div className="flex gap-3">
                <span className="contact-mark">電</span>
                <div>
                  <p className="font-black">電話</p>
                  <p className="text-bark/70">請替換為民宿電話</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="contact-mark">址</span>
                <div>
                  <p className="font-black">地址</p>
                  <p className="text-bark/70">苗栗縣三義鄉雙湖村大坑｜請替換完整地址</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="contact-mark">旅</span>
                <div>
                  <p className="font-black">適合旅型</p>
                  <p className="text-bark/70">親子、好友、慢旅行、小團體住宿</p>
                </div>
              </div>
            </div>
          </div>
          <div className="min-h-[22rem] overflow-hidden rounded-[1.8rem] border border-dashed border-wood/35 bg-cream/70 p-4 shadow-card">
            <div className="grid h-full min-h-[20rem] place-items-center rounded-[1.25rem] bg-tung/65 text-center">
              <div className="max-w-sm px-5">
                <div className="stamp-icon mx-auto mb-4 h-12 w-12 text-lg">圖</div>
                <p className="font-serif text-2xl font-black text-forest-900">Google Map iframe 預留區</p>
                <p className="mt-3 text-sm leading-7 text-bark/65">
                  之後可將 Google Maps 分享嵌入碼貼到這個區塊，替換成真實位置地圖。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
