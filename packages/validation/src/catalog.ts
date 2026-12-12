import {
  LISTING_INTENTS,
  PROPERTY_CATEGORIES,
  PROPERTY_SORT_OPTIONS,
  PROPERTY_VIEW_MODES,
} from '@luxenlo/types';
import { z } from 'zod';

function emptyToUndefined(value: unknown): unknown {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
  return value;
}

function optionalEnum<const T extends readonly [string, ...string[]]>(values: T) {
  return z.preprocess(emptyToUndefined, z.enum(values).optional().catch(undefined));
}

function optionalPositiveInt(minValue = 0) {
  return z.preprocess((value) => {
    const normalized = emptyToUndefined(value);
    if (normalized === undefined) {
      return undefined;
    }
    const parsed = Number(normalized);
    if (!Number.isFinite(parsed) || parsed < minValue) {
      return undefined;
    }
    return Math.floor(parsed);
  }, z.number().int().min(minValue).optional());
}

export const propertySearchParamsSchema = z.object({
  intent: optionalEnum(LISTING_INTENTS),
  q: z.preprocess(emptyToUndefined, z.string().max(120).optional().catch(undefined)),
  location: z.preprocess(emptyToUndefined, z.string().max(80).optional().catch(undefined)),
  category: optionalEnum(PROPERTY_CATEGORIES),
  minPrice: optionalPositiveInt(0),
  maxPrice: optionalPositiveInt(0),
  bedrooms: optionalPositiveInt(1),
  sort: z.preprocess(
    emptyToUndefined,
    z.enum(PROPERTY_SORT_OPTIONS).default('featured').catch('featured'),
  ),
  page: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).default(1).catch(1)),
  limit: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).max(24).default(6).catch(6)),
  view: z.preprocess(emptyToUndefined, z.enum(PROPERTY_VIEW_MODES).default('grid').catch('grid')),
});

export const viewingInquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.email('Please provide a valid email address'),
  phone: z.string().trim().min(6, 'Please enter a valid contact number').max(40),
  preferredDate: z.string().trim().min(4, 'Please select a preferred date').max(40),
  viewingType: z.enum(['private-in-person', 'live-virtual']),
  notes: z.string().trim().max(1000).optional(),
});

export const contactInquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.email('Please provide a valid email address'),
  topic: z.enum(['buying', 'listing', 'agency-partnership', 'press', 'general']),
  organization: z.string().trim().max(140).optional(),
  message: z.string().trim().min(15, 'Please share a brief overview (min 15 characters)').max(2000),
});

export const newsletterSchema = z.object({
  email: z.email('Please enter a valid email address'),
});

export type PropertySearchParamsInput = z.infer<typeof propertySearchParamsSchema>;
export type ViewingInquiryInput = z.infer<typeof viewingInquirySchema>;
export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
