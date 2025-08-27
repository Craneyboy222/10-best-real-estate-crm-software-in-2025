/* Indexes migration */
CREATE INDEX idx_crms_name ON CRMs(name);
CREATE INDEX idx_reviews_user_id ON Reviews(user_id);
CREATE INDEX idx_reviews_crm_id ON Reviews(crm_id);