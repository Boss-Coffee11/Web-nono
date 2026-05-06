import Link from "next/link";

const featuredWork = {
  title: "In my Dream",
  label: "Featured Work",
  release: "2025 秋M3 / Album",
  image: "/Images/InMyDream.jpg",
  description:
    "ゲストボーカルを迎えて制作したフルアルバム。やわらかいかわいさと、少し大人っぽい空気感の両方を感じられる一枚です。",
  youtubeUrl: "https://www.youtube.com/watch?v=OKIdrIeujcY",
  boothUrl: "https://etoilefleur.booth.pm/items/7488504",
};

const discographyHighlights = [
  {
    title: "Dreamin' Coordinate",
    type: "Album",
    image: "/Images/Dreamin.jpg",
    description: "ふんわりとした可愛さを詰めこんだ作品。",
    href: "/discography",
  },
  {
    title: "Baby Blue Eyes",
    type: "mini Album",
    image: "/Images/BBE.jpg",
    description: "透明感のある色味が印象的な一枚。",
    href: "/discography",
  },
  {
    title: "桜色ピュアメモリー",
    type: "mini Album",
    image: "/Images/Cherry.jpg",
    description: "やさしい季節感と甘さを感じる作品。",
    href: "/discography",
  },
  {
    title: "Ownmirage",
    type: "Album",
    image: "/Images/Ownmirage.jpg",
    description: "少し幻想的で大人っぽい空気をまとった作品。",
    href: "/discography",
  },
];

const noticeItems = [
  {
    label: "おしらせ",
    title: "ライブ出演やイベント参加時はここからご案内",
    text: "特別な出演情報や単発のイベント告知は、必要なときだけ特設ページにつなぐ運用を想定しています。",
  },
  {
    label: "近況",
    title: "日々のゆるやかな更新は X を中心に",
    text: "配信のこと、制作のこと、ちいさなお知らせは X でゆるやかにお知らせしていく設計です。",
  },
];

const linkCards = [
  {
    title: "YouTube",
    label: "楽曲・MV",
    text: "オリジナル曲やMV、クロスフェードはこちら。",
    href: "https://www.youtube.com/@_suzukinono",
  },
  {
    title: "BOOTH",
    label: "CD / 頒布物",
    text: "CDや頒布物の一覧はこちらから。",
    href: "https://etoilefleur.booth.pm/",
  },
  {
    title: "X",
    label: "告知",
    text: "イベント参加や最新のお知らせを掲載。",
    href: "https://x.com/_suzukinono",
  },
  {
    title: "Twitch",
    label: "作業配信・ゲーム配信",
    text: "作業配信やゲーム配信をゆるやかにしています。",
    href: "https://www.twitch.tv/suzukinono6",
  },
  {
    title: "FANBOX",
    label: "応援・ファン向け案内",
    text: "制作進捗やファン向けのお知らせはこちら。",
    href: "https://nonochan.fanbox.cc/",
  },
];

const bearMembers = [
  { name: "鈴咲のの", icon: "/Images/nono_icon.jpg" },
  { name: "久野兎", icon: "/Images/kuno_icon.jpg" },
  { name: "まりも", icon: "/Images/marimo_icon.jpg" },
];

export default function HomePage() {
  return (
    <div className="topPageV2">
      <section className="topHeroSection homeContainer">
        <div className="topHeroText">
          <p className="topEyebrow">Sweet Voice Idol</p>
          <h1 className="topHeroTitle">鈴咲のの</h1>
          <p className="topHeroLead">
            同人音楽・歌・ボイス・配信を中心に、
            <br />
            かわいさも、やわらかさも、少し大人っぽさも大切にしながら活動中。
          </p>

          <div className="topHeroButtons">
            <Link href="/discography" className="topButton topButtonPrimary">
              作品を見る
            </Link>
            <a
              href="https://www.youtube.com/@_suzukinono"
              target="_blank"
              rel="noreferrer"
              className="topButton topButtonSecondary"
            >
              YouTubeを見る
            </a>
            <Link href="/profile" className="topButton topButtonGhost">
              Profile
            </Link>
          </div>
        </div>

        <div className="topHeroVisualWrap">
          <div className="topHeroVisualCard">
            <div
              className="topHeroVisualImage"
              style={{
                backgroundImage: "url(/Images/nono_main.jpg)",
              }}
            />
            <p className="topHeroVisualCaption">main visual</p>
          </div>
        </div>
      </section>

      <section className="homeContainer homeSection">
        <div className="sectionTitleV2">
          <p>Pick Up</p>
          <h2>Featured Work</h2>
        </div>

        <div className="featureWorkCard">
          <div
            className="featureWorkJacket"
            style={{ backgroundImage: `url(${featuredWork.image})` }}
          />
          <div className="featureWorkContent">
            <p className="featureWorkLabel">{featuredWork.label}</p>
            <h3>{featuredWork.title}</h3>
            <p className="featureWorkMeta">{featuredWork.release}</p>
            <p className="featureWorkDescription">{featuredWork.description}</p>

            <div className="featureWorkActions">
              <a
                href={featuredWork.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="topButton topButtonPrimary"
              >
                試聴する
              </a>
              <a
                href={featuredWork.boothUrl}
                target="_blank"
                rel="noreferrer"
                className="topButton topButtonSecondary"
              >
                BOOTHで見る
              </a>
              <Link href="/discography" className="topButton topButtonGhost">
                作品詳細へ
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="homeContainer homeSection">
        <div className="sectionTitleV2">
          <p>About</p>
          <h2>Profile Preview</h2>
        </div>

        <div className="aboutPreviewGrid">
          <div className="aboutPreviewCard">
            <p className="softLabel">About Nono</p>
            <h3>かわいい空気感と、少し大人っぽい歌声</h3>
            <p>
              「私らしく楽しく」をモットーに、
              <br />
              同人音楽や配信を中心に活動しているアーティスト。
              <br />
              ふんわりした可愛さの中に、少しだけきらめきと透明感を混ぜた表現を大切にしています。
            </p>

            <div className="miniInfoList">
              <span>歌</span>
              <span>ボイス</span>
              <span>同人音楽</span>
              <span>配信</span>
            </div>

            <Link href="/profile" className="inlineTextLink">
              詳しいプロフィールを見る →
            </Link>
          </div>

          <div className="aboutPreviewCard">
            <p className="softLabel">Color & Mood</p>
            <h3>いろんな色の自分を、そのまま大切に</h3>
            <p>
              サイト全体のグラデーションは、
              <br />
              いろんな表情や気持ち、歌の色をやわらかく重ねたイメージ。
              <br />
              作品ごとの空気の違いも楽しめるような世界観を目指しています。
            </p>
          </div>
        </div>
      </section>

      <section className="homeContainer homeSection">
        <div className="sectionTitleV2">
          <p>Works</p>
          <h2>Discography Preview</h2>
        </div>

        <div className="albumPreviewGrid">
          {discographyHighlights.map((item) => (
            <article key={item.title} className="albumPreviewCard">
              <div
                className="albumPreviewCover"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="albumPreviewBody">
                <p className="albumPreviewType">{item.type}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link href={item.href} className="inlineTextLink">
                  一覧と作品詳細を見る →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="sectionBottomAction">
          <Link href="/discography" className="topButton topButtonGhost">
            Discography へ
          </Link>
        </div>
      </section>

      <section className="homeContainer homeSection">
        <div className="bearsSectionCard">
          <div className="bearsText">
            <p className="softLabel">Unit</p>
            <h2>くまのこべあーず</h2>
            <p>
              鈴咲ののも参加しているボーカルユニット。
              <br />
              こどもかわいい空気感をまとった、やさしくて楽しい世界を届けています。
            </p>
            <Link href="/profile" className="inlineTextLink">
              プロフィールページで見る →
            </Link>
          </div>

          <div className="bearsMembers">
            {bearMembers.map((member) => (
              <div key={member.name} className="bearMemberCard">
                <div
                  className="bearMemberIcon"
                  style={{ backgroundImage: `url(${member.icon})` }}
                />
                <span>{member.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="homeContainer homeSection">
        <div className="sectionTitleV2">
          <p>Small News</p>
          <h2>おしらせ</h2>
        </div>

        <div className="noticeGrid">
          {noticeItems.map((item) => (
            <article key={item.title} className="noticeCard">
              <p className="noticeLabel">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="homeContainer homeSection">
        <div className="contactTeaserCard">
          <div className="contactTeaserText">
            <p className="softLabel">Contact</p>
            <h2>歌唱依頼・ボイス依頼のご相談はこちら</h2>
            <p>
              依頼概要、サンプル、料金表、注意事項などをまとめた
              <br />
              Contactページを用意して、相談しやすい導線にしています。
            </p>

            <ul className="contactTeaserList">
              <li>依頼の流れ</li>
              <li>サンプル / 実績掲載</li>
              <li>料金表の掲示</li>
              <li>依頼時の注意事項</li>
            </ul>
          </div>

          <div className="contactTeaserAction">
            <Link href="/contact" className="topButton topButtonPrimary">
              Contactページを見る
            </Link>
          </div>
        </div>
      </section>

      <section className="homeContainer homeSection">
        <div className="sectionTitleV2">
          <p>Links</p>
          <h2>Watch / Listen / Follow</h2>
        </div>

        <div className="linkCardGrid">
          {linkCards.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="linkInfoCard"
            >
              <p className="linkInfoLabel">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="homeContainer homeSection">
        <div className="supportBand">
          <div>
            <p className="softLabel">Support</p>
            <h2>FANBOXで応援する</h2>
            <p>
              制作進捗やファン向けのおしらせ、限定コンテンツは
              FANBOX にまとめていく想定です。
            </p>
          </div>

          <a
            href="https://nonochan.fanbox.cc/"
            target="_blank"
            rel="noreferrer"
            className="topButton topButtonSecondary"
          >
            FANBOXを見る
          </a>
        </div>
      </section>
    </div>
  );
}
