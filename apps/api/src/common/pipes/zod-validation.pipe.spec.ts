import { BadRequestException } from '@nestjs/common';
import { z } from 'zod';
import { ZodValidationPipe } from './zod-validation.pipe';

describe('ZodValidationPipe', () => {
  const sampleSchema = z.object({
    email: z.email(),
    page: z.coerce.number().int().min(1),
  });

  const pipe = new ZodValidationPipe(sampleSchema);

  it('returns parsed data for valid payloads', () => {
    const parsed = pipe.transform({ email: 'concierge@luxenlo.com', page: '2' });
    expect(parsed).toEqual({ email: 'concierge@luxenlo.com', page: 2 });
  });

  it('throws BadRequestException with structured details for invalid payloads', () => {
    expect(() => pipe.transform({ email: 'invalid', page: 0 })).toThrow(BadRequestException);

    try {
      pipe.transform({ email: 'invalid', page: 0 });
    } catch (error) {
      expect(error).toBeInstanceOf(BadRequestException);
      const response = (error as BadRequestException).getResponse() as {
        code: string;
        message: string;
        details: Array<{ field?: string; message: string }>;
      };
      expect(response.code).toBe('VALIDATION_ERROR');
      expect(response.details.length).toBeGreaterThanOrEqual(2);
    }
  });
});
