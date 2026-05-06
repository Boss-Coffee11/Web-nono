const sampleWorks = [
  {
    title: "オリジナル楽曲 / MV",
    description: "オリジナル曲・MV公開など、音楽活動の実績サンプルとして掲載。",
  },
  {
    title: "歌唱参加 / ゲスト参加",
    description: "外部作品への歌唱参加やゲスト参加の例をまとめる想定。",
  },
  {
    title: "ボイス / そのほか",
    description: "ボイス案件やサンプル音声などを掲載するスペース。",
  },
];

const priceRows = [
  { category: "歌唱", note: "要相談 / 内容・尺・用途に応じてご案内" },
  { category: "ボイス", note: "要相談 / 文字数・使用範囲に応じてご案内" },
  { category: "そのほか", note: "コーラス・仮歌・追加作業などはご相談ください" },
];

const notes = [
  "ご依頼内容、使用用途、納期、ご予算をできるだけ具体的にお知らせください。",
  "公開範囲やクレジット表記の有無、実績公開可否についても事前にご共有ください。",
  "内容によってはお受けできない場合や、納期調整をお願いする場合があります。",
  "詳細条件はやり取りの中で調整する前提で、まずはお気軽にご相談ください。",
];

export default function ContactPage() {
  return (
    <div className="contactPageV2 homeContainer">
      <section className="contactHeroCard">
        <p className="topEyebrow">Contact</p>
        <h1>歌唱依頼・ボイス依頼について</h1>
        <p>
          ご依頼を検討している方向けに、
          <br />
          依頼の流れ・サンプル・料金の考え方・注意事項をまとめています。
        </p>
      </section>

      <section className="contactSectionCard">
        <div className="sectionTitleV2 leftAlign">
          <p>Guide</p>
          <h2>依頼の流れ</h2>
        </div>

        <ol className="contactFlowList">
          <li>ご依頼内容・用途・納期・ご予算をご相談</li>
          <li>内容確認後、お引き受け可否と条件をご案内</li>
          <li>詳細すり合わせ後に制作進行</li>
          <li>納品・必要に応じて最終確認</li>
        </ol>
      </section>

      <section className="contactSectionCard">
        <div className="sectionTitleV2 leftAlign">
          <p>Samples</p>
          <h2>サンプル / 実績</h2>
        </div>

        <div className="contactSampleGrid">
          {sampleWorks.map((item) => (
            <article key={item.title} className="contactSampleCard">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contactSectionCard">
        <div className="sectionTitleV2 leftAlign">
          <p>Price</p>
          <h2>料金表</h2>
        </div>

        <div className="contactPriceTable">
          {priceRows.map((row) => (
            <div key={row.category} className="contactPriceRow">
              <strong>{row.category}</strong>
              <span>{row.note}</span>
            </div>
          ))}
        </div>

        <p className="contactSmallNote">
          ※ ここはあとで本番用の金額に差し替える前提の仮置きです。
        </p>
      </section>

      <section className="contactSectionCard">
        <div className="sectionTitleV2 leftAlign">
          <p>Notes</p>
          <h2>ご依頼時の注意事項</h2>
        </div>

        <ul className="contactNotesList">
          {notes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="contactSectionCard contactActionCard">
        <div>
          <p className="softLabel">Inquiry</p>
          <h2>お問い合わせ先</h2>
          <p>
            ここには本番用の連絡先やフォーム導線を入れてください。
            <br />
            たとえば、メールアドレス・Googleフォーム・各種連絡窓口など。
          </p>
        </div>

        <a href="#" className="topButton topButtonPrimary">
          連絡先をここに設定
        </a>
      </section>
    </div>
  );
}
