-- Separate legal distribution database; deliberately not an application migration.
-- Only an authorized publisher may insert versions after verifying all objects.
CREATE TABLE legal_knowledge_versions (
    version TEXT PRIMARY KEY NOT NULL CHECK (length(version) = 64 AND version NOT GLOB '*[^0-9a-f]*'),
    as_of TEXT NOT NULL CHECK (length(as_of) = 10),
    revoked INTEGER NOT NULL DEFAULT 0 CHECK (revoked IN (0, 1))
);
-- A revocation is irreversible. New knowledge always receives a new digest.
CREATE TRIGGER legal_version_immutable
BEFORE UPDATE ON legal_knowledge_versions
WHEN NEW.version != OLD.version OR NEW.as_of != OLD.as_of OR NEW.revoked < OLD.revoked
BEGIN
    SELECT RAISE(ABORT, 'immutable legal version');
END;
CREATE TRIGGER legal_version_no_delete
BEFORE DELETE ON legal_knowledge_versions
BEGIN
    SELECT RAISE(ABORT, 'immutable legal version');
END;
-- INSERT OR REPLACE must not bypass the update guard, even without recursive triggers.
CREATE TRIGGER legal_version_no_replacement
BEFORE INSERT ON legal_knowledge_versions
WHEN EXISTS (
    SELECT 1 FROM legal_knowledge_versions
    WHERE version = NEW.version AND (as_of != NEW.as_of OR revoked > NEW.revoked)
)
BEGIN
    SELECT RAISE(ABORT, 'immutable legal version');
END;
