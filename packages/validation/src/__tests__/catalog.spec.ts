import {
  contactInquirySchema,
  newsletterSchema,
  propertySearchParamsSchema,
  viewingInquirySchema,
} from '../catalog';

describe('Catalog & public inquiry validation schemas', () => {
  it('parses valid property search parameters and applies safe defaults', () => {
    const parsed = propertySearchParamsSchema.parse({
      intent: 'buy',
      location: 'Lake Como',
      category: 'luxury-villas',
      minPrice: '5000000',
      bedrooms: '4',
      sort: 'price-desc',
      page: '2',
      view: 'list',
    });

    expect(parsed).toEqual({
      intent: 'buy',
      location: 'Lake Como',
      category: 'luxury-villas',
      minPrice: 5000000,
      maxPrice: undefined,
      bedrooms: 4,
      q: undefined,
      sort: 'price-desc',
      page: 2,
      limit: 6,
      view: 'list',
    });
  });

  it('safely strips invalid or empty search query parameters without throwing', () => {
    const parsed = propertySearchParamsSchema.parse({
      intent: 'invalid-intent',
      category: '',
      minPrice: '-500',
      sort: 'unknown',
      page: '0',
      view: 'cards',
    });

    expect(parsed).toEqual({
      intent: undefined,
      location: undefined,
      category: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      bedrooms: undefined,
      q: undefined,
      sort: 'featured',
      page: 1,
      limit: 6,
      view: 'grid',
    });
  });

  it('validates viewing inquiry payloads', () => {
    const valid = viewingInquirySchema.safeParse({
      fullName: 'Alexander Sterling',
      email: 'a.sterling@example.com',
      phone: '+41 44 580 12 34',
      preferredDate: '2027-02-15',
      viewingType: 'private-in-person',
      notes: 'Morning arrival preferred.',
    });

    expect(valid.success).toBe(true);

    const invalid = viewingInquirySchema.safeParse({
      fullName: 'A',
      email: 'not-an-email',
      phone: '12',
      preferredDate: '',
      viewingType: 'private-in-person',
    });

    expect(invalid.success).toBe(false);
  });

  it('validates contact inquiries and newsletter email payloads', () => {
    expect(
      contactInquirySchema.safeParse({
        fullName: 'Camille Laurent',
        email: 'camille@example.com',
        topic: 'agency-partnership',
        organization: 'Maison Laurent',
        message: 'Interested in multi-tenant agency onboarding for our Geneva office.',
      }).success,
    ).toBe(true);

    expect(newsletterSchema.safeParse({ email: 'editorial@luxenlo.com' }).success).toBe(true);
    expect(newsletterSchema.safeParse({ email: 'bad-email' }).success).toBe(false);
  });
});
