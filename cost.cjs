function cost(first, renewal, years) {
  if (![first, renewal, years].every(Number.isSafeInteger) ||
      first < 0 || renewal < 0 || years < 1)
    throw new RangeError("Dùng số tiền nguyên không âm và số năm nguyên dương.");
  const total = first + (years - 1) * renewal;
  if (!Number.isSafeInteger(total)) throw new RangeError("Tổng vượt giới hạn số nguyên an toàn.");
  return total;
}
module.exports = cost;
if (require.main === module) {
  const input = process.argv.slice(2).map(Number);
  if (input.length !== 5) throw Error("node cost.cjs firstA renewalA firstB renewalB years");
  const [a,b,c,d,n] = input;
  const A = cost(a,b,n), B = cost(c,d,n);
  console.log({A,B,cheaper:A===B?'tie':A<B?'A':'B',difference:Math.abs(A-B)});
}
