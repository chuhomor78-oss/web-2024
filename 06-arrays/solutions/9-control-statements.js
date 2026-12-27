export default function getTotalAmount(wallet, currency) {
  let amount = 0;
  for (const bill of wallet) {
    const [code, value] = bill.split(' ');
    if (code !== currency) continue;
    amount += Number(value);
  }
  return amount;
}
