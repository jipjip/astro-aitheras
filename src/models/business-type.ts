// The schema.org `@type` for LocalBusinessSchema. These are suggestions for people who are the
// business; any LocalBusiness subtype is valid (https://schema.org/LocalBusiness). schema.org has
// no type for tutors or coaches: LocalBusiness fits them. A massage therapist or beautician is a
// HealthAndBeautyBusiness, a physiotherapist Physiotherapy, a yoga or dance teacher with a studio
// a SportsActivityLocation. ProfessionalService is no longer advised by schema.org.
// `(string & {})` allows any string while keeping these as editor suggestions.
export type BusinessType =
	| "LocalBusiness"
	| "HealthAndBeautyBusiness"
	| "Physiotherapy"
	| "SportsActivityLocation"
	| (string & {});
