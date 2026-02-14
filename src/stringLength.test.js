import stringLength from './stringlength';

test('returns correct length', () => {
  expect(stringLength('fabiola')).toBe(7);
});

test('throws error if string is empty', () => {
  expect(() => stringLength('')).toThrow('String must not be empty');
});

test('throws error if string is longer than 10 characters', () => {
  expect(() => stringLength('abcdefghijk')).toThrow(
    'String must not exceed 10 characters'
  );
});
