import { CustomHelpers } from 'joi';

export const password = (value: string, helpers: CustomHelpers) => {
  if (value.length < 8) {
    return helpers.error('password.tooShort');
  }
  if (!/[a-zA-Z]/.test(value)) {
    return helpers.error('password.noLetter');
  }
  if (!/\d/.test(value)) {
    return helpers.error('password.noNumber');
  }

  return value;
};


