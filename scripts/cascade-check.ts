// scripts/cascade-check.ts
import { db } from "../src/prisma/db";
import assert from "node:assert/strict";

async function main() {
  const run = crypto.randomUUID();

  const user = await db.orm.public.User.create({
    email: `test-${run}@example.com`,
    passwordHash: "testing-testing"
  })
  const bookmark = await db.orm.public.Bookmark.create({
    userId: user.id,
    url: `https://example.com/${run}`,
  })
  const tag = await db.orm.public.Tag.create({
    name: `test-${run}`
  })
  const marktag = await db.orm.public.BookmarkTag.create({
    bookmarkId: bookmark.id,
    tagId: tag.id
  })
const snapshot = async () => ({
  user: await db.orm.public.User.where({ id: user.id }).first(),
  bookmark: await db.orm.public.Bookmark.where({ id: bookmark.id }).first(),
  link: await db.orm.public.BookmarkTag
    .where({ bookmarkId: bookmark.id, tagId: tag.id })
    .first(),
  tag: await db.orm.public.Tag.where({ id: tag.id }).first(),
});

  // 1. was everything created?
  const before = await snapshot();
  console.log("before", before);
  assert.ok(before.user && before.bookmark && before.link && before.tag);

  // 2. delete only the user
  await db.orm.public.User.where({ id: user.id }).deleteAll();

  // 3. did the cascade work?
  const after = await snapshot();
  console.log("after", after);
  assert.equal(after.user, null);
  assert.equal(after.bookmark, null);
  assert.equal(after.link, null);
  assert.ok(after.tag); // tags don't belong to a user, so it survives

  // 4. remove the leftover tag
  await db.orm.public.Tag.where({ id: tag.id }).deleteAll();
  console.log("cascade check passed");  
}

main().finally(() => process.exit());