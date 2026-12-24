import Link from 'next/link';

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="מדלן - דף הבית"><span className="brand-mark">מ</span><span>מדלן</span></Link>
          <span className="header-label">כלים למשקיעים</span>
        </div>
      </header>
      <main className="content">
        <div className="eyebrow"><span aria-hidden="true">✦</span> השקעה מתחילה בהחלטה טובה</div>
        <h1>מוצאים את הנכס<br /><span>שמתאים לכם.</span></h1>
        <p className="intro">דרך פשוטה וממוקדת יותר לבחון עסקאות, בהתאם למה שחשוב לכם.</p>
        <section className="search-card" aria-labelledby="search-title">
          <div className="card-icon" aria-hidden="true">⌂</div>
          <div className="card-copy">
            <div className="card-heading"><h2 id="search-title">חיפוש נכסים</h2><span className="badge">בקרוב</span></div>
            <p>כאן תוכלו להגדיר את החיפוש ולבחון עסקאות שמתאימות ליעדים שלכם.</p>
          </div>
        </section>
        <p className="note"><span aria-hidden="true">ⓘ</span> המערכת נמצאת בשלבי פיתוח. נתוני עסקאות והמלצות יופיעו בהמשך.</p>
      </main>
      <footer>מדלן <span>·</span> לקבל החלטות מתוך הבנה</footer>
    </>
  );
}
