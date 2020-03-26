import { helper } from "@ember/component/helper";

export function variancePercent(params, hash) {
  let benchmark = hash.benchmark;
  let newValue = hash.newValue;

  benchmark = Number(cleanString(benchmark));
  newValue = Number(cleanString(newValue));

  if (benchmark === 0) {
    return newValue;
  }

  return (newValue - benchmark) / Math.abs(benchmark);
}

function cleanString(value) {
  return String(value).replace(/,/g, "");
}

export default helper(variancePercent);
