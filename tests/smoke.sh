#!/usr/bin/env bash
# HairSafe API smoke test — Prototype 2 grading script.
# Exercises 3+ GET reads + 1 POST write + a 400 validation check.
#   BASE_URL  (default http://localhost:3000)
#   AUTH      (optional; sent as x-api-key header if the server has API_KEY set)
#   DEMO_USER_ID (optional; defaults to the seeded demo customer)
# Exits non-zero on any failure.
set -u

BASE_URL="${BASE_URL:-http://localhost:3000}"
AUTH="${AUTH:-}"
USER_ID="${DEMO_USER_ID:-11111111-1111-1111-1111-111111111107}"  # db/02_seed.sql demo customer (Jordan Lee)
AUTH_HEADER=()
[ -n "$AUTH" ] && AUTH_HEADER=(-H "x-api-key: $AUTH")
PASS=0; FAIL=0; REVIEW_ID=""

check() { # name expected_status curl_args...
  local name="$1" want="$2"; shift 2
  local code
  code=$(curl -s -o /tmp/hairsafe_smoke.json -w '%{http_code}' "$@")
  if [ "$code" = "$want" ]; then
    echo "PASS  $name (HTTP $code)"; PASS=$((PASS+1))
  else
    echo "FAIL  $name — expected $want, got $code"; cat /tmp/hairsafe_smoke.json; echo; FAIL=$((FAIL+1))
  fi
}

echo "== HairSafe smoke test → $BASE_URL =="

# ---- Reads ----
check "GET /api/health"            200 ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} "$BASE_URL/api/health"
check "GET /api/stylists"          200 ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} "$BASE_URL/api/stylists?mode=all"
check "GET /api/stylists?mode=top3" 200 ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} "$BASE_URL/api/stylists?mode=top3"
check "GET /api/education"         200 ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} "$BASE_URL/api/education?top20=1"
check "GET /api/recommendations"   200 ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} "$BASE_URL/api/recommendations"

# ---- Grab a real stylist id for dependent calls ----
STYLIST_ID=$(curl -s ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} "$BASE_URL/api/stylists?mode=all" | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
if [ -z "$STYLIST_ID" ]; then
  echo "FAIL  could not read a stylist id from /api/stylists"; FAIL=$((FAIL+1))
else
  check "GET /api/stylists/:id"  200 ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} "$BASE_URL/api/stylists/$STYLIST_ID"

  # ---- Writes ----
  check "POST /api/reviews"        201 -X POST "$BASE_URL/api/reviews" \
    ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} -H 'Content-Type: application/json' \
    -d "{\"stylist_profile_id\":\"$STYLIST_ID\",\"star_rating\":5,\"comment\":\"Smoke test review — lovely experience.\",\"user_id\":\"$USER_ID\"}"
  REVIEW_ID=$(grep -o '"id":"[^"]*"' /tmp/hairsafe_smoke.json | head -1 | cut -d'"' -f4)

  check "POST /api/reviews (invalid → 400)" 400 -X POST "$BASE_URL/api/reviews" \
    ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} -H 'Content-Type: application/json' \
    -d "{\"stylist_profile_id\":\"$STYLIST_ID\"}"

  check "POST /api/saved-stylists" 201 -X POST "$BASE_URL/api/saved-stylists" \
    ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} -H 'Content-Type: application/json' \
    -d "{\"user_id\":\"$USER_ID\",\"stylist_profile_id\":\"$STYLIST_ID\"}"

  check "DELETE /api/saved-stylists" 200 -X DELETE \
    ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} \
    "$BASE_URL/api/saved-stylists?user_id=$USER_ID&stylist_profile_id=$STYLIST_ID"

  # Clean up the row this run created so repeated runs don't stack test data.
  if [ -n "$REVIEW_ID" ]; then
    check "DELETE /api/reviews/:id (cleanup)" 200 -X DELETE \
      ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} "$BASE_URL/api/reviews/$REVIEW_ID"
  fi
fi

check "POST /api/quiz-results (invalid → 400)" 400 -X POST "$BASE_URL/api/quiz-results" \
  ${AUTH_HEADER[@]+"${AUTH_HEADER[@]}"} -H 'Content-Type: application/json' \
  -d '{"user_id":"not-a-uuid","answers":{}}'

echo "== $PASS passed, $FAIL failed =="
[ "$FAIL" -eq 0 ] || exit 1
