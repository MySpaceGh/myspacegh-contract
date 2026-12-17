/**
 * Canonical domain enums for the MySpaceGH platform.
 *
 * SOURCE OF TRUTH: backend/app/Enums/*.php (Laravel). These string-literal
 * unions MUST mirror those PHP enums exactly. When the backend changes an enum,
 * update this file in the same change and bump consumers (web + mobile).
 *
 * Do NOT add UI-only concepts here (e.g. mobile's `Role = seeker | agent`).
 * This package is backend-shaped: only what the API actually emits.
 */

/** mirrors backend/app/Enums/BookingStatus.php */
export type BookingStatus =
  | 'pending'
  | 'pending_agent'
  | 'confirmed'
  | 'paid'
  | 'completed'
  | 'cancelled';

export const BOOKING_STATUSES: readonly BookingStatus[] = [
  'pending',
  'pending_agent',
  'confirmed',
  'paid',
  'completed',
  'cancelled',
] as const;

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  pending: 'Pending',
  pending_agent: 'Pending Agent Response',
  confirmed: 'Confirmed',
  paid: 'Paid',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

/** mirrors backend/app/Enums/FacilityStatus.php */
export type FacilityStatus =
  | 'draft'
  | 'pending'
  | 'active'
  | 'paused'
  | 'inactive'
  | 'rejected'
  | 'unavailable'
  | 'taken';

export const FACILITY_STATUSES: readonly FacilityStatus[] = [
  'draft',
  'pending',
  'active',
  'paused',
  'inactive',
  'rejected',
  'unavailable',
  'taken',
] as const;

export const FACILITY_STATUS_LABELS: Record<FacilityStatus, string> = {
  draft: 'Draft',
  pending: 'Pending Review',
  active: 'Active',
  paused: 'Paused',
  inactive: 'Inactive',
  rejected: 'Rejected',
  unavailable: 'Unavailable',
  taken: 'Taken',
};

/**
 * Statuses a facility owner is allowed to set themselves. `taken` lets an owner
 * mark a rented-out listing (and later relist by moving it back to `active`);
 * admin-set statuses (inactive/rejected/unavailable) remain owner-locked.
 */
export type OwnerSettableFacilityStatus = Extract<
  FacilityStatus,
  'active' | 'paused' | 'pending' | 'taken'
>;

/** mirrors backend/app/Enums/PaymentDuration.php */
export type PaymentDuration =
  | 'hourly'
  | 'nightly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'one-time';

export const PAYMENT_DURATIONS: readonly PaymentDuration[] = [
  'hourly',
  'nightly',
  'daily',
  'weekly',
  'monthly',
  'yearly',
  'one-time',
] as const;

/** mirrors backend/app/Enums/FacilityType.php */
export type FacilityTypeSlug =
  | 'house'
  | 'apartment'
  | 'store'
  | 'office'
  | 'warehouse'
  | 'event'
  | 'other';

/** mirrors backend/app/Enums/TransactionStatus.php */
export type TransactionStatus = 'pending' | 'successful' | 'failed';

/** mirrors backend/app/Enums/PayoutStatus.php */
export type PayoutStatus =
  | 'pending'
  | 'processing'
  | 'successful'
  | 'failed'
  | 'cancelled';

/** mirrors backend/app/Enums/CancellationCategory.php */
export type CancellationCategory =
  | 'client_cancelled'
  | 'agent_declined'
  | 'agent_timeout'
  | 'system';

/** mirrors backend/app/Enums/TermsStatus.php */
export type TermsStatus = 'draft' | 'active' | 'archived';

/** mirrors backend/app/Enums/LegalProduct.php */
export type LegalProduct = 'spaces' | 'services';

/** mirrors backend/app/Enums/LegalDocumentType.php */
export type LegalDocumentType = 'terms' | 'privacy';

/** mirrors backend/app/Enums/TermsAudience.php */
export type TermsAudience = 'user' | 'facility_owner' | 'service_provider';

/**
 * Backend user roles (Spatie permission roles, see database/seeders/RoleSeeder.php).
 * NOT the same as a UI "role"; these are the authoritative server-side roles.
 */
export type UserRole = 'user' | 'facility_owner' | 'service_provider' | 'rider' | 'admin';

export const USER_ROLES: readonly UserRole[] = [
  'user',
  'facility_owner',
  'service_provider',
  'rider',
  'admin',
] as const;

/**
 * Which first-party app is calling, mirrors backend/app/Enums/ClientApp.php.
 * Sent as the `X-App-Id` header on every request. One account is shared by all
 * apps (Google-account model); the backend uses this to name tokens, file push
 * tokens per app, route pushes and default the terms audience.
 */
export type ClientApp = 'spaces_mobile' | 'services_mobile' | 'web' | 'services_web';

export const CLIENT_APPS: readonly ClientApp[] = ['spaces_mobile', 'services_mobile', 'web', 'services_web'] as const;

export const CLIENT_APP_HEADER = 'X-App-Id';

export const CLIENT_APP_LABELS: Record<ClientApp, string> = {
  spaces_mobile: 'MySpaceGH',
  services_mobile: 'MyServiceGH',
  web: 'Web',
  services_web: 'MyServiceGH Web',
};

/**
 * Kind of lister, mirrors backend/app/Enums/ListerType.php. Both kinds hold the
 * `facility_owner` role (identical abilities); this only distinguishes them for
 * labels, terms, and the future house-owner listing cap. Seekers have `null`.
 */
export type ListerType = 'agent' | 'house_owner';

export const LISTER_TYPES: readonly ListerType[] = ['agent', 'house_owner'] as const;

export const LISTER_TYPE_LABELS: Record<ListerType, string> = {
  agent: 'Agent',
  house_owner: 'House owner',
};

/* ------------------------------------------------------------------ *
 * MySpace Rewards (points system)
 * ------------------------------------------------------------------ */

/** mirrors backend/app/Enums/PointTransactionType.php — ledger entry kinds. */
export type PointTransactionType =
  | 'earn_listing_approved'
  | 'earn_listing_quality'
  | 'earn_fast_response'
  | 'earn_booking_paid_agent'
  | 'earn_booking_paid_tenant'
  | 'earn_review_submitted'
  | 'earn_geo_report'
  | 'earn_status_taken'
  | 'earn_availability_confirmed'
  | 'earn_referral_inviter'
  | 'earn_referral_joined'
  | 'reversal'
  | 'redeem_listing_boost'
  | 'redeem_profile_boost'
  | 'redeem_cashback'
  | 'expired'
  | 'admin_adjustment';

export const POINT_TRANSACTION_TYPE_LABELS: Record<PointTransactionType, string> = {
  earn_listing_approved: 'Listing approved',
  earn_listing_quality: 'Quality listing bonus',
  earn_fast_response: 'Fast response',
  earn_booking_paid_agent: 'Booking paid',
  earn_booking_paid_tenant: 'Paid safely through MySpace',
  earn_review_submitted: 'Review submitted',
  earn_geo_report: 'Map accuracy report',
  earn_status_taken: 'Marked as taken',
  earn_availability_confirmed: 'Availability confirmed',
  earn_referral_inviter: 'Friend invited',
  earn_referral_joined: 'Invite welcome bonus',
  reversal: 'Reversal',
  redeem_listing_boost: 'Listing boost',
  redeem_profile_boost: 'Profile boost',
  redeem_cashback: 'Cashback',
  expired: 'Expired',
  admin_adjustment: 'Adjustment',
};

/** mirrors backend/app/Enums/PointRedemptionType.php */
export type PointRedemptionType = 'listing_boost' | 'profile_boost' | 'cashback';

export const POINT_REDEMPTION_TYPE_LABELS: Record<PointRedemptionType, string> = {
  listing_boost: 'Listing boost',
  profile_boost: 'Profile boost',
  cashback: 'Cashback',
};

/** mirrors backend/app/Enums/PointRedemptionStatus.php */
export type PointRedemptionStatus =
  | 'active'
  | 'fulfilled'
  | 'pending'
  | 'cancelled';

export const POINT_REDEMPTION_STATUS_LABELS: Record<PointRedemptionStatus, string> = {
  active: 'Active',
  fulfilled: 'Fulfilled',
  pending: 'Pending',
  cancelled: 'Cancelled',
};

/** mirrors backend/app/Enums/BookingReportType.php */
export type BookingReportType =
  | 'safety'
  | 'fraudulent_amount'
  | 'no_show'
  | 'not_as_described'
  | 'other';

export const BOOKING_REPORT_TYPES: readonly BookingReportType[] = [
  'safety',
  'fraudulent_amount',
  'no_show',
  'not_as_described',
  'other',
] as const;

export const BOOKING_REPORT_TYPE_LABELS: Record<BookingReportType, string> = {
  safety: 'Safety concern',
  fraudulent_amount: 'Fraudulent amount',
  no_show: 'No-show',
  not_as_described: 'Listing not as described',
  other: 'Other',
};

/**
 * mirrors backend/app/Enums/BookingReportStatus.php
 *
 * `open` and `investigating` are the *live* statuses: a booking carrying either
 * is frozen — neither party can confirm completion and it will not auto-close.
 */
export type BookingReportStatus =
  | 'open'
  | 'investigating'
  | 'resolved'
  | 'dismissed';

export const BOOKING_REPORT_STATUSES: readonly BookingReportStatus[] = [
  'open',
  'investigating',
  'resolved',
  'dismissed',
] as const;

export const BOOKING_REPORT_STATUS_LABELS: Record<BookingReportStatus, string> = {
  open: 'Open',
  investigating: 'Investigating',
  resolved: 'Resolved',
  dismissed: 'Dismissed',
};

/** The two statuses that hold a booking frozen. */
export const LIVE_BOOKING_REPORT_STATUSES: readonly BookingReportStatus[] = [
  'open',
  'investigating',
] as const;

/* ------------------------------------------------------------------ *
 * Service providers
 * ------------------------------------------------------------------ */

/**
 * mirrors backend/app/Enums/ServiceProfileStatus.php — a provider profile's
 * moderation lifecycle. Providers may set `pending` (submit), `paused` and
 * `active` (resume a self-paused profile); `inactive` and `rejected` are
 * admin-only.
 */
export type ServiceProfileStatus =
  | 'draft'
  | 'pending'
  | 'active'
  | 'paused'
  | 'inactive'
  | 'rejected';

export const SERVICE_PROFILE_STATUSES: readonly ServiceProfileStatus[] = [
  'draft',
  'pending',
  'active',
  'paused',
  'inactive',
  'rejected',
] as const;

export const SERVICE_PROFILE_STATUS_LABELS: Record<ServiceProfileStatus, string> = {
  draft: 'Draft',
  pending: 'Pending Review',
  active: 'Active',
  paused: 'Paused',
  inactive: 'Inactive',
  rejected: 'Rejected',
};

/**
 * mirrors backend/app/Enums/BookingKind.php — what a booking is for. Returned
 * as `kind` on bookings and chat threads; derived server-side from which
 * foreign key is set.
 */
export type BookingKind = 'facility' | 'service';

export const BOOKING_KINDS: readonly BookingKind[] = ['facility', 'service'] as const;

/**
 * mirrors backend/app/Enums/OfferingFulfilment.php — how a customer gets a
 * service offering. `book` is the provider request flow; `order` is fulfilled
 * by MyServiceGH ops.
 */
export type OfferingFulfilment = 'book' | 'order';

export const OFFERING_FULFILMENTS: readonly OfferingFulfilment[] = ['book', 'order'] as const;

export const OFFERING_FULFILMENT_LABELS: Record<OfferingFulfilment, string> = {
  book: 'Book a provider',
  order: 'Order for delivery',
};

/**
 * mirrors backend/app/Enums/OfferingPriceType.php — how an offering's price
 * reads. `quote` carries no price.
 */
export type OfferingPriceType = 'fixed' | 'starting_from' | 'quote';

export const OFFERING_PRICE_TYPES: readonly OfferingPriceType[] = ['fixed', 'starting_from', 'quote'] as const;

export const OFFERING_PRICE_TYPE_LABELS: Record<OfferingPriceType, string> = {
  fixed: 'Fixed price',
  starting_from: 'Starting from',
  quote: 'Price on request',
};

/**
 * mirrors backend/app/Enums/ServiceBrowseView.php — which side of the
 * Services / Providers toggle a category opens on.
 */
export type ServiceBrowseView = 'services' | 'providers';

export const SERVICE_BROWSE_VIEWS: readonly ServiceBrowseView[] = ['services', 'providers'] as const;

/** mirrors backend/app/Enums/OrderKind.php — a cash-on-delivery order ops fulfil. */
export type OrderKind = 'food' | 'courier' | 'laundry' | 'gas' | 'moving';

export const ORDER_KINDS: readonly OrderKind[] = ['food', 'courier', 'laundry', 'gas', 'moving'] as const;

/**
 * mirrors backend/app/Enums/OrderStatus.php — placed → confirmed → in_progress →
 * out_for_delivery → delivered, or cancelled from any open status.
 */
export type OrderStatus = 'placed' | 'confirmed' | 'in_progress' | 'out_for_delivery' | 'delivered' | 'cancelled';

export const ORDER_STATUSES: readonly OrderStatus[] = [
  'placed',
  'confirmed',
  'in_progress',
  'out_for_delivery',
  'delivered',
  'cancelled',
] as const;

/** mirrors backend/app/Enums/OrderPaymentStatus.php — cash is unpaid until ops record it. */
export type OrderPaymentStatus = 'unpaid' | 'collected';

/** mirrors backend/app/Enums/OrderIfUnavailable.php — what ops do when a dish is out. */
export type OrderIfUnavailable = 'call' | 'remove';

/** mirrors backend/app/Enums/CourierPackageKind.php */
export type CourierPackageKind = 'documents' | 'food_groceries' | 'electronics' | 'clothing_box';

export const COURIER_PACKAGE_KIND_LABELS: Record<CourierPackageKind, string> = {
  documents: 'Documents',
  food_groceries: 'Food & groceries',
  electronics: 'Electronics',
  clothing_box: 'Clothing & boxes',
};

/** mirrors backend/app/Enums/LaundryService.php */
export type LaundryService = 'wash_fold' | 'dry_cleaning' | 'bedding';

export const LAUNDRY_SERVICE_LABELS: Record<LaundryService, string> = {
  wash_fold: 'Wash & Fold',
  dry_cleaning: 'Dry Cleaning & Ironing',
  bedding: 'Bedding & Curtains',
};

// ---------------------------------------------------------------------------
// Riders and dispatch (Services app). `rider` accounts are made by admin only.
// ---------------------------------------------------------------------------

/** mirrors backend/app/Enums/VehicleType.php */
export type VehicleType = 'motorbike' | 'bicycle' | 'car' | 'tricycle';

export const VEHICLE_TYPES: readonly VehicleType[] = ['motorbike', 'bicycle', 'car', 'tricycle'] as const;

export const VEHICLE_TYPE_LABELS: Record<VehicleType, string> = {
  motorbike: 'Motorbike',
  bicycle: 'Bicycle',
  car: 'Car',
  tricycle: 'Tricycle (Aboboyaa)',
};

/** Order kinds a rider can be set up to take (mirrors OrderKind::riderKinds()). */
export const RIDER_ORDER_KINDS: readonly OrderKind[] = ['food', 'courier', 'gas', 'laundry'] as const;

/**
 * mirrors backend/app/Enums/DeliveryJobStatus.php — searching → offered (one
 * rider, 60s) → assigned → completed; `unassigned` = nobody nearby took it.
 */
export type DeliveryJobStatus = 'searching' | 'offered' | 'assigned' | 'unassigned' | 'completed' | 'cancelled';

export const DELIVERY_JOB_STATUSES: readonly DeliveryJobStatus[] = [
  'searching',
  'offered',
  'assigned',
  'unassigned',
  'completed',
  'cancelled',
] as const;

/** mirrors backend/app/Enums/DeliveryLeg.php — laundry has a pickup and a return trip. */
export type DeliveryLeg = 'single' | 'pickup' | 'return';

/** mirrors backend/app/Enums/DeliveryChatMessageKind.php — a rider ↔ customer chat line. */
export type DeliveryChatMessageKind = 'text' | 'photo' | 'system';

/** mirrors backend/app/Enums/DeliveryChatCloseReason.php */
export type DeliveryChatCloseReason = 'completed' | 'cancelled' | 'reassigned';

/** mirrors backend/app/Enums/DeliveryStopType.php */
export type DeliveryStopType = 'pickup' | 'station' | 'dropoff';

/** mirrors backend/app/Enums/OfferStatus.php */
export type OfferStatus = 'pending' | 'accepted' | 'declined' | 'expired' | 'cancelled';

/** mirrors backend/app/Enums/PinSource.php — how the customer set a pin. */
export type PinSource = 'gps' | 'dragged' | 'search' | 'saved';

export const PIN_SOURCES: readonly PinSource[] = ['gps', 'dragged', 'search', 'saved'] as const;

// ---------------------------------------------------------------------------
// App updates
// ---------------------------------------------------------------------------

/**
 * mirrors backend/app/Enums/AppUpdateMode.php — `partial` is a notice the user
 * can dismiss, `full` blocks the app until it is updated.
 */
export type AppUpdateMode = 'partial' | 'full';

export const APP_UPDATE_MODES: readonly AppUpdateMode[] = ['partial', 'full'] as const;
