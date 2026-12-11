CREATE TYPE "MemberRole" AS ENUM ('operator', 'parent');

ALTER TABLE "members"
ADD COLUMN "role" "MemberRole" NOT NULL DEFAULT 'parent';
