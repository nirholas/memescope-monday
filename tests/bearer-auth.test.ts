import assert from "node:assert/strict"
import { test } from "node:test"

import { isBearerAuthorized } from "../lib/bearer-auth.ts"

test("accepts the exact bearer secret", () => {
  assert.equal(isBearerAuthorized("Bearer s3cret-value", "s3cret-value"), true)
})

test("rejects a wrong secret, a prefix of the secret and a longer value", () => {
  assert.equal(isBearerAuthorized("Bearer s3cret-valuX", "s3cret-value"), false)
  assert.equal(isBearerAuthorized("Bearer s3cret", "s3cret-value"), false)
  assert.equal(isBearerAuthorized("Bearer s3cret-value-and-more", "s3cret-value"), false)
})

test("rejects a missing header, a missing scheme and a different scheme", () => {
  assert.equal(isBearerAuthorized(null, "s3cret-value"), false)
  assert.equal(isBearerAuthorized(undefined, "s3cret-value"), false)
  assert.equal(isBearerAuthorized("s3cret-value", "s3cret-value"), false)
  assert.equal(isBearerAuthorized("Basic s3cret-value", "s3cret-value"), false)
})

test("an unset or empty secret never authorizes anyone", () => {
  assert.equal(isBearerAuthorized("Bearer ", ""), false)
  assert.equal(isBearerAuthorized("Bearer undefined", undefined), false)
  assert.equal(isBearerAuthorized("Bearer ", undefined), false)
})
