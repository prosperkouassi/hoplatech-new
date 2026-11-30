CREATE TABLE IF NOT EXISTS hopla_rate_limits (
  scope VARCHAR(16) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  client_key BINARY(32) NOT NULL,
  hits VARCHAR(128) CHARACTER SET ascii NOT NULL,
  expires_at BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (scope, client_key),
  KEY idx_hopla_rate_limits_expires_at (expires_at)
) ENGINE=InnoDB;
