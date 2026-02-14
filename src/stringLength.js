const stringLength = (string) => {
  if (string.length < 1) {
    throw new Error('String must not be empty');
  }

  if (string.length > 10) {
    throw new Error('String must not exceed 10 characters');
  }

  return string.length;
};

export default stringLength;

