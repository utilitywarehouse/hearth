/** `[major, minor, patch]`, ignoring any prerelease or build suffix. */
export const parse = version => version.split(/[-+]/)[0].split('.').map(Number);

export const compare = (a, b) => {
  const [x, y] = [a, b].map(parse);
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};
