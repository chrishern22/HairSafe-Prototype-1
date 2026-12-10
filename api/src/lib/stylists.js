// Shared stylist queries + shaping for API responses.
import { supabase } from './supabase.js';

export const CHICO = { lat: 39.7285, lng: -121.8375 };
export const MILE_LIMIT = 75;

// Haversine distance in miles between two lat/lng points.
export function distanceMiles(aLat, aLng, bLat, bLng) {
  const R = 3958.8;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(bLat - aLat);
  const dLng = rad(bLng - aLng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)) * 10) / 10;
}

// Fetch all non-locked stylist profiles with relations, shaped for the client.
export async function fetchStylists() {
  const { data: profiles, error } = await supabase
    .from('stylistprofile')
    .select('*')
    .neq('status', 'locked')
    .order('created_at');
  if (error) throw error;
  if (!profiles?.length) return [];

  const ids = profiles.map((p) => p.stylist_profile_id);
  const [services, avail, specJ, typeJ, reviews, photos] = await Promise.all([
    supabase.from('service').select('*').in('stylist_profile_id', ids),
    supabase.from('availability').select('*').in('stylist_profile_id', ids),
    supabase.from('stylistspecialization').select('*, specialization(specialization_id, name)').in('stylist_profile_id', ids),
    supabase.from('stylisthairtype').select('*, hairtype(hair_type_id, name)').in('stylist_profile_id', ids),
    supabase.from('review').select('stylist_profile_id, star_rating').in('stylist_profile_id', ids),
    supabase.from('portfoliophoto').select('stylist_profile_id, image_url').in('stylist_profile_id', ids).order('uploaded_at'),
  ]);
  for (const r of [services, avail, specJ, typeJ, reviews, photos]) if (r.error) throw r.error;

  const byStylist = (rows, fn) => {
    const m = {};
    for (const row of rows || []) {
      (m[row.stylist_profile_id] ||= []).push(fn ? fn(row) : row);
    }
    return m;
  };

  const svcMap = byStylist(services.data, (s) => ({
    id: s.service_id, name: s.name, description: s.description, price: Number(s.price),
  }));
  const availMap = byStylist(avail.data, (a) => ({
    day: a.day_of_week, start: a.start_time.slice(0, 5), end: a.end_time.slice(0, 5),
  }));
  const specMap = byStylist(specJ.data, (j) => j.specialization);
  const typeMap = byStylist(typeJ.data, (j) => j.hairtype);
  const photoMap = byStylist(photos.data, (p) => p.image_url);
  const ratingMap = {};
  for (const r of reviews.data || []) {
    const e = (ratingMap[r.stylist_profile_id] ||= { sum: 0, n: 0 });
    e.sum += r.star_rating; e.n += 1;
  }

  return profiles.map((p) => {
    const rating = ratingMap[p.stylist_profile_id];
    const dist =
      p.latitude != null && p.longitude != null
        ? distanceMiles(CHICO.lat, CHICO.lng, Number(p.latitude), Number(p.longitude))
        : null;
    return {
      id: p.stylist_profile_id,
      userId: p.user_id,
      displayName: p.display_name,
      bio: p.bio,
      licenseNumber: p.license_number,
      city: p.city,
      zip: p.zip_code,
      bookingUrl: p.booking_url,
      photoUrl: p.photo_url || null,
      otherSpecialization: p.other_specialization || null,
      status: p.status,
      distanceMiles: dist,
      specializations: (specMap[p.stylist_profile_id] || [])
        .filter(Boolean)
        .map((s) => ({ id: s.specialization_id, name: s.name })),
      hairTypes: (typeMap[p.stylist_profile_id] || [])
        .filter(Boolean)
        .map((t) => ({ id: t.hair_type_id, name: t.name })),
      services: svcMap[p.stylist_profile_id] || [],
      availability: availMap[p.stylist_profile_id] || [],
      avgRating: rating ? rating.sum / rating.n : 0,
      reviewCount: rating?.n || 0,
      // First portfolio image — used only by the Home page rotation (Level 3
      // keeps stylist lists text-only; full portfolio lives on the profile).
      previewPhoto: (photoMap[p.stylist_profile_id] || [])[0] || null,
    };
  });
}

// Score a stylist for quiz-based matching: specialization overlap (2 pts)
// + hair-type match (3 pts); callers then sort by score, rating, distance.
export function matchScore(stylist, { specializationIds = [], hairTypeId } = {}) {
  let score = 0;
  const specIds = stylist.specializations.map((s) => s.id);
  score += specIds.filter((x) => specializationIds.includes(x)).length * 2;
  if (hairTypeId && stylist.hairTypes.some((t) => t.id === hairTypeId)) score += 3;
  return score;
}
