/* Constraints migration */
ALTER TABLE Users ADD CONSTRAINT chk_users_email CHECK (email LIKE '%@%');
ALTER TABLE CRMs ADD CONSTRAINT chk_crms_name CHECK (name != '');
ALTER TABLE Reviews ADD CONSTRAINT chk_reviews_rating CHECK (rating >= 1 AND rating <= 5);