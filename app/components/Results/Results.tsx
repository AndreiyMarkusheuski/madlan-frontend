import type { ListingsResponse } from '../../types/listings.types';
import './Results.scss';

type Props = {
  response: ListingsResponse | null;
  city: string;
  loading?: boolean;
  error?: boolean;
  onPageChange: (page: number) => void;
};

export function Results({
  response,
  city,
  loading = false,
  error = false,
  onPageChange,
}: Props) {
  const pages = response
    ? Math.ceil(response.total / response.pageSize)
    : 0;

  const ready = !loading && !error && response !== null;

  return (
    <section className="results" aria-labelledby="results-title">
      <span className="results__step">02 / תוצאות</span>

      <h2 id="results-title">נכסים לדוגמה</h2>

      {response && (
        <p aria-live="polite">
          {response.total} תוצאות בסינון הנוכחי · {city}
        </p>
      )}

      {loading && (
        <p role="status">טוען תוצאות...</p>
      )}

      {!loading && error && (
        <p role="alert">לא ניתן לטעון תוצאות. נסו שוב.</p>
      )}

      {ready && !response.recommendationsAvailable && (
        <p role="status">
          אין המלצות זמינות לסינון הזה בדוגמה.
          הנכסים המוצגים אינם מדורגים.
        </p>
      )}

      {ready && response.total === 0 && (
        <p className="results__empty">
          לא נמצאו דוגמאות לסינון הזה.
          אפשר לשנות את הסינון ולחפש שוב.
        </p>
      )}

      {ready && response.total > 0 && (
        <div className="results__grid">
          {response.items.map(item => (
            <article
              key={item.id}
              className={`results__card ${
                item.recommendation
                  ? 'results__card--recommended'
                  : 'results__card--compact'
              }`}
            >
              <div className="results__card-top">
                <span>
                  {item.recommendation
                    ? `המלצה ${item.recommendation.rank}`
                    : 'מודעת הדגמה'}
                </span>

                <bdi>{item.id}</bdi>
              </div>

              <h3>דירה לדוגמה ב{item.city}</h3>

              {item.recommendation ? (
                <dl>
                  <div>
                    <dt>מחיר מבוקש</dt>
                    <dd>
                      <bdi>
                        ₪{item.priceNis.toLocaleString('en-US')}
                      </bdi>
                    </dd>
                  </div>

                  <div>
                    <dt>חדרים</dt>
                    <dd>
                      <bdi>{item.rooms}</bdi>
                    </dd>
                  </div>

                  <div>
                    <dt>שטח</dt>
                    <dd>
                      <bdi>{item.areaSqm}</bdi> מ״ר
                    </dd>
                  </div>
                </dl>
              ) : (
                <>
                  <p>
                    <bdi>
                      ₪{item.priceNis.toLocaleString('en-US')}
                    </bdi>
                    {' · '}
                    <bdi>{item.rooms}</bdi> חדרים
                  </p>

                  <details>
                    <summary>פרטי הנכס</summary>
                    <p>
                      שטח: <bdi>{item.areaSqm}</bdi> מ״ר
                    </p>
                  </details>
                </>
              )}

              {item.recommendation && (
                <details>
                  <summary>למה ההמלצה?</summary>
                  <p>
                    {item.recommendation.reason ||
                      'לא סופקה סיבה להמלצה.'}
                  </p>
                </details>
              )}
            </article>
          ))}
        </div>
      )}

      {ready && pages > 1 && (
        <nav
          className="results__pagination"
          aria-label="עמודי תוצאות"
        >
          <button
            type="button"
            disabled={response.page === 1}
            onClick={() => onPageChange(response.page - 1)}
          >
            → הקודם
          </button>

          <span>
            עמוד <bdi>{response.page}</bdi>
            {' מתוך '}
            <bdi>{pages}</bdi>
          </span>

          <button
            type="button"
            disabled={response.page >= pages}
            onClick={() => onPageChange(response.page + 1)}
          >
            הבא ←
          </button>
        </nav>
      )}
    </section>
  );
}