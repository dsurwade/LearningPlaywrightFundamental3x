export function parseTransactionAmount(amountText: string): number {
    const isNegative = amountText.includes("-");
    const cleanedAmount = amountText
        .replace("+", "")
        .replace("-", "")
        .replace(",", "")
        .replace("USD", "")
        .trim();
    const amount = Number(cleanedAmount);

    if (Number.isNaN(amount)) {
        throw new Error(`Could not read transaction amount: ${amountText}`);
    }

    return isNegative ? -amount : amount;
}

export function calculateTransactionTotals(earnedAmounts: string[], spentAmounts: string[]) {
    let earned = 0;
    for (const amountText of earnedAmounts) {
        earned += parseTransactionAmount(amountText);
    }

    let spent = 0;
    for (const amountText of spentAmounts) {
        spent += Math.abs(parseTransactionAmount(amountText));
    }

    return {
        earned,
        spent,
        net: Number((earned - spent).toFixed(2)),
    };
}