import './Reviews.css';

export const Reviews = () => (
    <section className="reviews section" id="reviews">
        <div className="site-container">
            <div className="section-header">
                <h2 className="section-title">Отзывы наших пациентов</h2>
                <a href="/reviews" className="button button--outline">Все отзывы →</a>
            </div>

            {/* До реализации публикации отзывов показываем честное пустое состояние. */}
            <div className="reviews__grid" aria-label="Отзывы пока не опубликованы">
                {[1, 2, 3].map(id => (
                    <article key={id} className="review-card">
                        <span className="review-card__quote" aria-hidden="true">“</span>
                        <p className="review-card__text">Отзывы будут отображаться после модерации.</p>
                        <div className="review-card__author" aria-hidden="true">
                            <span className="review-card__avatar" />
                            <span className="review-card__line" />
                        </div>
                    </article>
                ))}
            </div>

            <div className="reviews__footer">
                <a href="/reviews" className="button button--outline">Оставить отзыв →</a>
            </div>
        </div>
    </section>
);